# RV Biblioteca PRO — V1.0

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
