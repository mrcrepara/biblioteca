'use strict';
// V2.5: count stored documents without rendering cover images or changing reading position.
let countBusy=false,countCancel=false;
const countDialog=document.createElement('dialog');countDialog.className='cover-dialog';document.body.append(countDialog);
function pdfRootPageCount(bytes){
 // Fallback for ordinary PDFs whose Catalog and root Pages dictionary are stored as plain objects.
 // Do not guess from the largest /Count or count '/Page' text in compressed streams.
 const raw=new TextDecoder('latin1').decode(bytes);let trailer=[...raw.matchAll(/\btrailer\s*<<([\s\S]*?)>>/g)].pop()?.[1]||'';
 let root=trailer.match(/\/Root\s+(\d+)\s+(\d+)\s+R\b/);if(!root)return 0;
 function object(num,gen){let re=new RegExp('(?:^|[\\r\\n])\\s*'+num+'\\s+'+gen+'\\s+obj\\s*([\\s\\S]*?)\\bendobj\\b');return raw.match(re)?.[1]||''}
 let cat=object(root[1],root[2]);if(!/\/Type\s*\/Catalog\b/.test(cat))return 0;let ref=cat.match(/\/Pages\s+(\d+)\s+(\d+)\s+R\b/);if(!ref)return 0;
 let tree=object(ref[1],ref[2]);if(!/\/Type\s*\/Pages\b/.test(tree)||!/\/Kids\s*\[/.test(tree))return 0;let count=Number(tree.match(/\/Count\s+(\d+)\b/)?.[1]||0);
 return Number.isSafeInteger(count)&&count>0&&count<=100000?count:0
}
async function inspectReadingTotal(file,format){
 if(format==='EPUB'){let e=await epubOpen(file);if(!e.chapters.length)throw Error('EPUB sem secções legíveis');return{readerTotal:e.chapters.length,countMethod:'EPUB · secções do índice',title:e.title,author:realAuthor(e.author),isbn:e.isbn}}
 if(format==='PDF'){
  let pdf=null,err;try{pdf=await pdfOpen(file);let meta=await pdf.getMetadata().catch(()=>({info:{}}));return{pages:pdf.numPages,readerTotal:pdf.numPages,countMethod:'PDF · leitor',title:meta.info?.Title||'',author:realAuthor(meta.info?.Author),isbn:''}}catch(e){err=e}finally{if(pdf)await pdf.destroy().catch(()=>{})}
  if(file.size<=128*1024*1024){let n=pdfRootPageCount(new Uint8Array(await file.arrayBuffer()));if(n)return{pages:n,readerTotal:n,countMethod:'PDF · contagem estrutural',title:'',author:'',isbn:''}}
  throw Error('Não foi possível contar as páginas do PDF. '+(err?.message||'O leitor não reconheceu o ficheiro.'))
 }
 throw Error('Formato não suportado')
}
function countPatch(b,meta){
 let patch={countMethod:meta.countMethod||''};if(meta.pages)patch.pages=meta.pages;if(meta.readerTotal)patch.readerTotal=meta.readerTotal;
 if(meta.title&&bookFilenameMatches(b))patch.title=meta.title;if(!b.author&&meta.author)patch.author=meta.author;if(!b.isbn&&meta.isbn)patch.isbn=meta.isbn;
 return patch
}
async function countExistingBook(b){let record=await getDigitalFile(b.id);if(!record?.file)throw Error('Ficheiro não está guardado neste dispositivo. Usa “Associar ficheiro novamente”.');let meta=await inspectReadingTotal(record.file,b.format);if(!updateBook(b,countPatch(b,meta)))throw Error('Sem espaço para guardar os dados');return meta}
async function startCountBatch(singleId=null){
 if(countBusy)return;
 let books=state.books.filter(b=>b.digital&&(singleId?b.id===singleId:!readingUnits(b).total));
 if(!books.length){toast('Não há livros com total por identificar.');return}
 countBusy=true;countCancel=false;
 countDialog.innerHTML='<div class="panel-top"><h2>Identificar páginas e secções</h2><button class="iconbtn" data-close-count aria-label="Fechar">×</button></div><p class="muted">A analisar os ficheiros locais. Não altera a posição de leitura, os marcadores nem as notas.</p><div id="countStatus" class="notice">A preparar '+books.length+' livros…</div><div class="bar"><span id="countProgress" style="width:0%"></span></div><div id="countResults" class="count-results" role="status"></div><div class="form-actions"><button class="secondary" data-close-count id="countClose">Parar</button></div>';
 countDialog.showModal();let done=0,fail=0;try{for(let [i,b] of books.entries()){if(countCancel)break;countDialog.querySelector('#countStatus').textContent='Livro '+(i+1)+' de '+books.length+': '+b.title;let row=document.createElement('div');row.className='count-row';try{let m=await countExistingBook(b),n=b.format==='EPUB'?m.readerTotal:m.pages;done++;row.textContent='✓ '+b.title+' — '+n+' '+(b.format==='EPUB'?'secções':'páginas')}catch(err){fail++;row.textContent='⚠ '+b.title+' — '+err.message}countDialog.querySelector('#countResults').append(row);countDialog.querySelector('#countProgress').style.width=((i+1)/books.length*100)+'%';await new Promise(r=>setTimeout(r,0))}}finally{countBusy=false;render();countDialog.querySelector('#countStatus').textContent=done+' atualizados · '+fail+' com falhas · '+(books.length-done-fail)+' por analisar.';countDialog.querySelector('#countClose').textContent='Fechar';toast(done+' totais identificados.');}
}
document.addEventListener('click',e=>{let btn=e.target.closest('button');if(!btn)return;if(btn.id==='updateReadingTotals')startCountBatch();else if(btn.dataset.countBook)startCountBatch(btn.dataset.countBook);else if(Object.hasOwn(btn.dataset,'closeCount')){if(countBusy){countCancel=true;countDialog.querySelector('#countStatus').textContent='A terminar o livro atual…'}else countDialog.close()}});
countDialog.addEventListener('cancel',e=>{if(countBusy){e.preventDefault();countCancel=true}});
