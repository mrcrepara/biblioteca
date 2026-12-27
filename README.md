# RV Biblioteca PRO — V2.5

Aplicação web pessoal em português de Portugal. Não necessita de instalação de dependências nem de um servidor de base de dados.

## PC
Extrai estes ficheiros e abre index.html no navegador. A pesquisa ISBN precisa de Internet e pode não funcionar em alguns ambientes locais; o formulário manual permanece disponível.

## GitHub Pages
1. Cria um repositório, por exemplo rv-biblioteca.
2. Envia os ficheiros desta pasta para a raiz do repositório (index.html deve ficar na raiz).
3. Em Settings > Pages, escolhe Deploy from a branch, main e / (root); guarda.
4. Abre o URL que o GitHub disponibilizar.

## iPhone
Acede ao site publicado no Safari. No menu Partilhar, escolhe Adicionar ao ecrã principal. A aplicação possui manifesto PWA e um service worker para a utilização offline após a primeira visita; pesquisas ISBN e imagens externas continuam a necessitar de Internet.

## Dados pessoais
A aplicação usa localStorage. Os dados ficam no navegador e origem (endereço) usados; não são sincronizados automaticamente entre dispositivos.
Em Definições, exporta um backup JSON e importa-o no outro dispositivo. A restauração substitui os dados atuais após confirmação. Não publiques os teus backups num repositório.
A pesquisa ISBN consulta o serviço externo Open Library. Não encontra necessariamente todas as edições portuguesas; usa o preenchimento manual nesses casos.
Podes adicionar URL de capa ou uma fotografia. O armazenamento de fotografias está sujeito ao limite do navegador.
Os valores iniciais editáveis são 50 € de orçamento mensal e 20 livros de objetivo anual.

## V2.0 — Biblioteca digital
Substitui os ficheiros antigos pelos desta versão, no mesmo repositório e URL. Mantém a pasta vendor/ com os ficheiros PDF.js. Não elimines os dados do navegador.
- Abre Biblioteca digital e importa PDF/EPUB. Os originais ficam em IndexedDB, não são enviados a um servidor.
- O PDF usa a primeira página como capa quando consegue renderizá-la. O EPUB usa a imagem de capa incorporada, quando existente. Sem capa ou metadados válidos, podes editar manualmente.
- Leitor PDF página a página; leitor EPUB por capítulos, com formatação simplificada e imagens incorporadas compatíveis. Não abre DRM, ficheiros protegidos por palavra-passe ou formatos não suportados.
- A posição, os marcadores e os favoritos são guardados no mesmo navegador.
- Em Definições, a opção Backup completo cria um ZIP com catálogo e ficheiros digitais. O backup JSON normal inclui apenas o catálogo. Guarda a cópia num disco pessoal, não no GitHub. Para transferir entre PC e iPhone, usa o backup completo ou associa os ficheiros novamente.
- Recomendado: GitHub Pages ou outro servidor HTTPS. O leitor PDF depende de módulos e workers, portanto abrir index.html através de file:// pode não funcionar. Safari e Chrome atuais recomendados.
- PDF.js 5.6.205, licença Apache-2.0, disponível em vendor/LICENSE-PDFJS.txt.

## V2.1 — Painel de leitura e apontamentos
- No painel principal, o progresso geral exclui a lista de desejos; o total de registos inclui também desejos. Há uma lista com percentagem por livro e um botão para continuar.
- A percentagem de PDF e livros físicos é calculada pelas páginas registadas; para EPUB, pela posição mais avançada em capítulos (estimativa, pois os capítulos têm comprimentos diferentes). A última posição mantém-se separada do progresso.
- No leitor digital, usa Notas para criar apontamentos e frases favoritas associados à página/capítulo. Podes editar, eliminar, clicar no apontamento para voltar à posição e exportar por livro. Para livros físicos, usa Apontamentos e introduz a página manualmente.
- A secção Notas e avaliações pesquisa os apontamentos, as notas gerais, o título e o autor.
- O tempo de leitura é uma estimativa do tempo que o leitor digital fica ativo e visível; não mede a atenção real.
- Objetivos mostra o histórico de livros concluídos e o tempo aproximado por mês. Usa Concluir no leitor para registar a data de conclusão.
- Não se alterou a chave dos dados nem a base IndexedDB; atualizar no mesmo URL e navegador mantém os ficheiros e os registos, desde que não se limpe o armazenamento. Faz um backup completo antes de atualizar.
- Atualiza os ficheiros todos no GitHub (incluindo vendor/). Se ainda vires a versão antiga depois da publicação, atualiza a página ou fecha e reabre a aplicação. A sincronização de dispositivos continua a ser manual, através de backup.

## V2.2 — Correção de capas e do menu
- O menu lateral tem deslocamento vertical próprio, incluindo quando o navegador está ampliado.
- Em Biblioteca digital, Recuperar capas procura imagens dentro dos ficheiros já importados. O botão Alterar / recuperar capa de cada livro permite repetir a extração, pesquisar uma edição online (Open Library e Google Books), escolher uma imagem do PC ou indicar o URL de uma capa.
- A recuperação local melhora também os títulos e autores em falta, quando disponíveis. A pesquisa online só é efetuada ao carregar em Pesquisar capas online e envia apenas título e autor aos serviços indicados.
- O botão Backup completo está também no topo da Biblioteca digital.
- Não é necessário reimportar livros. Atualiza os ficheiros no mesmo repositório, mantendo o mesmo URL e o armazenamento do navegador. Os mecanismos de recuperação não alteram a posição de leitura, os marcadores nem as notas.
- Algumas edições não têm imagem incorporada; nesses casos usa a pesquisa online ou uma imagem manual. Os PDFs são apresentados pela imagem da primeira página, que nem sempre corresponde à capa editorial.

## V2.3 — Recuperação de capas reforçada
- A recuperação de PDF tenta renderizar a primeira página e, se isso falhar, procura diretamente imagens JPEG incorporadas no ficheiro. É uma alternativa independente do leitor PDF. A primeira imagem vertical encontrada pode não ser a capa editorial; confirma a edição.
- Para EPUB há uma tentativa adicional de localizar imagens de capa no arquivo, mesmo quando os metadados não podem ser lidos.
- Recuperar capas apresenta detalhes por livro quando a recuperação falha, distinguindo ficheiro ausente, falha do leitor e falta de espaço.
- Pesquisar em lote consulta a Open Library (título e autor; os ficheiros não são enviados). Revê e seleciona as propostas corretas antes de guardar. Os resultados dependem do catálogo externo e da ligação à Internet.
- Mantém o mesmo URL, a chave de armazenamento e a base de dados IndexedDB; não altera notas, progresso nem marcadores durante a recuperação. Não limpes os dados do navegador.

## V2.4 — Importação do Calibre
1. No PC, abre a RV Biblioteca PRO no mesmo endereço de sempre.
2. Em Biblioteca digital (ou Definições), seleciona Importar do Calibre.
3. Seleciona a pasta da biblioteca Calibre (habitualmente Calibre Library), ou uma pasta exportada que inclua os ficheiros OPF e as capas.
4. Confirma os destinos e os livros selecionados. O catálogo novo é adicionado como comprado. Se desmarcares a opção de importar ficheiros digitais, só o catálogo e as capas são importados.
5. Se o livro já existe, escolhe-o no campo Destino. As correspondências por identificador/ISBN/título e autor são propostas; também se verifica o hash dos ficheiros digitais para evitar duplicados. Revê correspondências ambíguas.
6. Os livros existentes mantêm o estado, posição, notas, marcadores, datas e o ficheiro digital original. A atualização usa título, autor, ISBN e capa provenientes do Calibre. As etiquetas podem criar categorias se a opção for selecionada.
7. A pasta Calibre é apenas lida, nunca modificada. Não se copia metadata.db nem se alteram os livros do Calibre. O formato PDF ou EPUB é guardado localmente no navegador quando selecionado; se existirem os dois, é preferido EPUB para novos livros. Outros formatos são tratados apenas como catálogo se existir OPF.
8. Usa Chrome/Edge no PC para selecionar pastas. A importação não é uma sincronização automática: podes repetir a operação para atualizar metadados. O iPhone recebe os dados por backup/restauro completo.

## V2.5 — Correção de páginas e posições de leitura
- Na Biblioteca digital, usa Atualizar páginas / secções para analisar livros cujo total está por identificar. Não é necessário reimportar.
- O processo lê os ficheiros locais e identifica o número de páginas PDF ou o número de secções EPUB (ficheiros da sequência de leitura, não páginas impressas). Mostra o resultado e a causa das falhas. Caso o ficheiro não exista no dispositivo, usa Associar ficheiro novamente.
- Se o leitor PDF falhar, tenta obter a contagem estrutural da árvore de páginas de PDFs não comprimidos. Não inventa números quando não existe uma contagem verificável.
- Os novos livros importados do Calibre tentam identificar automaticamente os totais.
- A percentagem de livros digitais utiliza a última posição de leitura, não a posição mais avançada visitada. Livros marcados Concluídos mostram 100%. Livros não iniciados mostram 0%; quando falta o total, mostra “por identificar” e “sem total”.
- A atualização não altera ficheiros originais, notas, marcadores, última posição ou estado de leitura. O filtro Total por identificar ajuda a localizar os livros que ainda precisam de análise.
