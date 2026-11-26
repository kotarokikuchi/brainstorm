<p align="center">
  <img src="static/favicon.svg" alt="Logo do Brainstorm" width="180"><br>
  <img src="screenshots/wordmark.svg" alt="Brainstorm" height="72">
</p>

<div align="center">

[English](README.md) · **Português (Brasil)** · [Español](README.es.md) · [日本語](README.ja.md) · [Français](README.fr.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Avañe'ẽ](README.gn.md)

Mapas mentais, quadros de desenho, notas e skills (textos em Markdown para LLMs, com preview, tags e
versões nomeadas) para uso pessoal, rodando na sua própria máquina.

Sem dependências: o servidor é a biblioteca padrão do Python mais SQLite, e o frontend é JavaScript
puro. A interface está disponível em inglês, português (Brasil), espanhol, japonês, francês, chinês
(simplificado), russo, alemão e guarani.

</div>

## Funcionalidades

### Mapas mentais

![Mapa mental com ramos coloridos, ícones de emoji, grupos, um comentário e um link](screenshots/pt-BR/map.png)

Um editor de mapas mentais guiado pelo teclado: `Tab` cria um tópico filho, `Enter` um irmão, e as
setas navegam pelo mapa.

- **Tópicos:** texto, cor, forma, estilos de borda e de linha, ícones de emoji, imagens, anexos,
  comentários e um link por tópico; os ramos recolhem e expandem, e arrastar e soltar os reorganiza.
- **Ligações entre tópicos:** ligue dois tópicos quaisquer com uma ligação curva, que tem cor e
  pontas próprias.
- **Seleção múltipla e grupos:** `Ctrl`+clique seleciona vários tópicos para estilizar, mover,
  copiar ou apagar juntos; `Ctrl+G` coloca um contorno em volta deles, com nome e cor próprios.
- **Foco e apresentação:** foque em um ramo como se ele fosse o mapa inteiro, ou apresente o mapa
  tópico por tópico.
- **Histórico:** desfazer e refazer, além de um histórico de versões que guarda uma cópia a cada
  2 minutos de edição (as últimas 50) e restaura qualquer uma delas.
- **Copiar e colar:** `Ctrl+C` / `Ctrl+X` / `Ctrl+V` funcionam entre mapas e com outros programas
  (um ramo vira uma lista indentada, e uma lista indentada vira um ramo).
- **Exportar:** PNG, SVG, PDF e Markdown.
- **Pedir à LLM:** o logo flutuante abre um pedido no mapa. Os textos dos tópicos vão junto (nunca
  imagens, anexos, comentários ou links), e a resposta é uma lista de operações: a LLM pode criar,
  renomear, estilizar, mover e apagar tópicos, e ligar dois deles. Uma resposta que mexe em tópicos
  existentes pergunta antes, e um Ctrl+Z desfaz tudo. O mesmo pedido, aberto pela barra de um tópico
  selecionado, vale só para aquele tópico e o ramo dele.

Três layouts, que podem ser trocados a qualquer momento — mapa, organograma e lista:

![O mesmo editor no layout de organograma](screenshots/pt-BR/map-org.png)

O modo outline mostra o mesmo mapa como uma lista indentada editável:

![Modo outline](screenshots/pt-BR/outline.png)

O assistente monta e reorganiza o mapa a partir de um pedido:

![Pedido à LLM sobre um mapa mental: a LLM e o modelo selecionados, e o prompt](screenshots/pt-BR/map-assistant.png)

Pela barra de um tópico selecionado, o pedido vale só para aquele tópico:

![Um tópico selecionado e a barra dele, onde o logo do assistente pede à LLM só sobre aquele tópico](screenshots/pt-BR/map-topic-bar.png)

### Quadros

![Quadro com formas desenhadas à mão, setas, notas adesivas e o painel de estilo](screenshots/pt-BR/board.png)

Um quadro branco com aparência de desenho à mão, para diagramas e esboços.

- **Ferramentas:** retângulo, losango, elipse, seta, linha, lápis, texto, nota adesiva, imagem,
  borracha, balde de tinta, seleção de laço e ponteiro laser — cada uma com um atalho de uma tecla.
- **Painel de estilo:** cores do traço e do fundo, preenchimento, espessura e estilo do traço,
  desleixo, opacidade, alinhamento e fonte do texto, ordem das camadas e um link por elemento.
- **Tela:** infinita, com deslocamento e zoom; o quadro reabre exatamente onde você parou.
- **Copiar e colar:** entre quadros, além de imagens ou texto de outros programas.
- **Exportar:** PNG e SVG.
- **Desfazer, histórico e apresentação:** a barra superior traz desfazer e refazer, o histórico de
  versões (qualquer versão salva pode ser restaurada) e o ▶, que mostra o quadro em tela cheia,
  ajustado ao desenho, com o ponteiro laser na mão.
- **Pedir à LLM:** o mesmo logo flutuante abre um pedido no quadro. Um resumo das formas (posição,
  tamanho e texto, nunca imagens) vai junto, e a resposta é uma lista de operações de desenho: a LLM
  pode criar formas, notas, textos e setas, e alterar ou apagar o que existe. Uma resposta que mexe
  em formas existentes pergunta antes, e um Ctrl+Z desfaz tudo.

O assistente desenha a partir de um pedido, sobre o que já está no quadro:

![Pedido à LLM sobre um quadro: a LLM e o modelo selecionados, e o prompt](screenshots/pt-BR/board-assistant.png)

### Skills

![Editor de skill: Markdown à esquerda, preview ao vivo à direita](screenshots/pt-BR/skill.png)

Os skills são arquivos Markdown feitos para servir de instruções para LLMs — uma biblioteca pessoal
de prompts e procedimentos.

- **Editor:** modos Editar, Dividir e Preview. O painel de Markdown tem números de linha, destaque
  da linha atual e cores para títulos, listas, citações e código. O preview é uma folha que se
  atualiza enquanto você digita e nunca executa scripts nem carrega imagens remotas.
- **Lado a lado:** o editor e o preview rolam juntos; o bloco sob o cursor fica marcado no preview,
  e um clique no preview leva o cursor à linha de origem.
- **Copiar e baixar:** "Copiar" põe o Markdown na área de transferência e "Baixar .md" salva um
  arquivo com o nome do skill.
- **Pedir à LLM:** o logo flutuante no canto inferior direito abre um pedido à LLM padrão das
  configurações. O Markdown inteiro vai junto e a resposta substitui o texto; o texto anterior fica
  no histórico de versões. O pedido mostra qual LLM e modelo vão responder e, depois, quantos tokens
  entraram e saíram.
- **Tags:** adicione tags em forma de chips; elas aparecem na lista e são encontradas pela busca.
- **Versões:** além do histórico automático, "Salvar versão" guarda uma versão nomeada que nunca é
  descartada.

O assistente envia o skill e o seu pedido à LLM padrão, e a resposta vira o texto:

![Pedido à LLM sobre um skill: a LLM e o modelo selecionados, e o prompt](screenshots/pt-BR/skill-assistant.png)

Qualquer versão pode ser comparada com o texto atual, linha a linha, e restaurada (antes, o texto
atual vai para o histórico):

![Comparação de uma versão salva com o texto atual](screenshots/pt-BR/skill-versions.png)

Durante a comparação, o editor e a comparação também rolam juntos, e a linha sob o cursor fica
marcada na comparação.

### Notas

![Mural de notas: cartões coloridos com listas de tarefas, tags e um lembrete](screenshots/pt-BR/notes.png)

As notas são lembretes adesivos para o que não precisa de um mapa: uma ideia, uma lista de compras,
algo para lembrar.

- **Mural:** cada nota é um cartão colorido; as fixadas vêm primeiro. A busca olha títulos, textos,
  itens e tags, e uma tag filtra o mural. Arraste uma nota sobre outra para reorganizar o mural, que
  ocupa toda a largura da janela.
- **Texto ou lista:** a nota é texto livre ou uma lista de itens para marcar, e alterna entre os
  dois; um item pode ser marcado direto no cartão.
- **Cor, fixar, tags e imagem:** onze cores, um alfinete para manter a nota no topo, tags e uma
  imagem por nota. Uma imagem da área de transferência pode ser colada direto na nota.
- **Lembrete:** ainda hoje, amanhã, na próxima semana ou em data e hora escolhidas; o aviso aparece
  enquanto o Brainstorm está aberto no navegador.
- **Como qualquer documento:** as notas ficam em pastas, aparecem na lista e na busca, vão para a
  lixeira, têm histórico de versões, desfazer e refazer, e exportam em Markdown.

![Uma nota aberta: lista com itens marcados, um lembrete e uma tag](screenshots/pt-BR/note.png)

### Documentos e pastas

![Lista de documentos com pastas, tags, busca e ordenação](screenshots/pt-BR/list.png)

A página inicial lista tudo o que você tem: mapas mentais, quadros e skills, organizados em pastas
e subpastas.

- **Pastas:** crie, renomeie no próprio lugar, mova (pelo menu ou arrastando e soltando) e apague;
  os documentos de uma pasta apagada sobem um nível.
- **Busca e ordenação:** busque por nome (e por tag, no caso dos skills) em todas as pastas,
  incluindo a lixeira; ordene por data de modificação ou por nome. Um seletor filtra a pasta aberta
  por tipo de documento.
- **Mapas / Quadros / Skills / Notas:** cada link do topo lista todos os documentos daquele tipo,
  com a pasta em que estão. Em uma pasta, o botão verde **Novo** cria ali um mapa, um quadro, um
  skill ou uma nota.
- **Listas por tipo:** a lista de todos os mapas, quadros ou skills tem um botão verde que cria um
  documento daquele tipo, e um documento aberto tem uma seta de Voltar que retorna à lista do seu
  tipo.
- **Duplicar, lixeira e restaurar:** apagar pede confirmação e manda o documento para a lixeira, de
  onde ele pode ser restaurado ou apagado de vez.

### Backup automático

![Configurações de backup com a lista de backups no bucket](screenshots/pt-BR/settings-backup.png)

Faz backup do banco de dados e dos anexos no Wasabi ou em qualquer outro storage compatível com S3,
de forma agendada e só quando algo mudou. Restaurar leva dois cliques, faz antes um backup do
estado atual e é tudo ou nada. Detalhes em
[Backup automático para o Wasabi](#backup-automático-para-o-wasabi-ou-outro-s3).

### Chaves de API de LLM

![Configurações de LLM: um cartão por provedor, com o padrão em destaque](screenshots/pt-BR/settings-llm.png)

Guarda chaves de API da Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter ou de um servidor
compatível com OpenAI, com um modelo padrão por provedor e um provedor padrão. As chaves ficam no
servidor — a tela mostra só os últimos caracteres — e são usadas pelos assistentes dos mapas, dos
quadros e dos skills, que enviam os pedidos ao provedor padrão. A Anthropic tem um modelo padrão
embutido; nos outros provedores é preciso informar o modelo.

### Login e idiomas

![Página de login](screenshots/pt-BR/login.png)

Um login opcional protege o app (veja [Login](#login)). A interface está disponível em inglês,
português (Brasil), espanhol, japonês, francês, chinês (simplificado), russo, alemão e guarani, e o
idioma pode ser trocado na barra superior e na página de login.

## Executar com Docker

```bash
mkdir -p data                  # antes da primeira execução: senão o Docker cria a pasta como root
docker compose up -d --build
```

Abra http://127.0.0.1:8080. Seus dados ficam em `./data` (mapas, quadros, anexos, histórico,
lixeira e pastas). Para parar: `docker compose down`. Depois de alterar o código, rode
`docker compose up -d --build` de novo.

O contêiner usa a porta 8080 da sua máquina, então pode rodar ao lado do `python3 app.py` (porta
8000). Se o `docker ps` mostrar a coluna PORTS vazia, a porta 8080 estava ocupada quando o
contêiner subiu. Libere a porta e rode `docker compose up -d --force-recreate`.

Outra porta: troque o primeiro número de `127.0.0.1:8080:8000` no `docker-compose.yml` (o segundo,
8000, é a porta dentro do contêiner e não muda).

**Atenção:** o app usa HTTP puro (senha e dados trafegam sem criptografia) e só responde em
`127.0.0.1` e `localhost`. Para acessá-lo de outra máquina, use um túnel SSH
(`ssh -L 8080:127.0.0.1:8080 user@server`); nunca mude o mapeamento da porta para `0.0.0.0`. Ele
não funciona atrás de um proxy reverso em outro domínio: recusa o endereço.

## Login

Para proteger o acesso, crie um `.env` (modelo em `.env.example`):

```bash
cp .env.example .env    # depois troque o usuário e a senha
```

Com `BRAINSTORM_USER` e `BRAINSTORM_PASSWORD` definidos (no `.env` ou como variáveis de ambiente,
que têm precedência), o app pede login; sem eles, abre sem login para qualquer usuário ou programa
desta máquina. O app não inicia com a senha de exemplo do `.env.example`. A sessão dura 30 dias; o
botão "Sair" fica no canto superior direito. Depois de 10 senhas erradas em 10 minutos (no total,
venham de onde vierem), o login fica bloqueado por um tempo.

Com Docker, o `docker-compose.yml` repassa as duas variáveis para o contêiner. Elas vêm do ambiente
de quem executa o comando ou, se não estiverem definidas ali, do `.env`:

```bash
BRAINSTORM_USER=ana BRAINSTORM_PASSWORD='a long password' docker compose up -d
```

Depois de trocar o usuário ou a senha (por qualquer um dos dois caminhos), rode
`docker compose up -d` de novo.

## Onde ficam os dados

```
data/
├── brainstorm.db     ← mapas, quadros, skills, histórico, lixeira e pastas (SQLite)
└── attachments/      ← imagens e anexos, uma pasta por documento
```

Para arquivar em um armazenamento externo, basta guardar esses dois itens. Com o app rodando, copie
o banco de dados com segurança assim (o arquivo `.db` sozinho pode estar no meio de uma escrita):

```bash
python3 -c "import sqlite3, os; sqlite3.connect('data/brainstorm.db').backup(sqlite3.connect(os.path.expanduser('~/brainstorm-backup.db')))"
cp -r data/attachments ~/brainstorm-backup-attachments
```

A cópia do banco de dados também leva os hashes das sessões de login, uma impressão digital (scrypt
com salt) do usuário e da senha e, se configuradas, as chaves de API e do storage (em texto puro,
tabela `settings`): guarde-a em um lugar seguro e use uma senha forte. O backup automático abaixo
deixa tudo isso de fora.

Ou pare o app (`docker compose down`) e copie a pasta `data/` inteira.

### Backup automático para o Wasabi (ou outro S3)

Em **Configurações ▾ → Configurar backup (Object Storage)**: escolha a região do Wasabi (ela
preenche o endpoint `https://s3.<region>.wasabisys.com`) e informe o bucket, o prefixo (padrão
`brainstorm/`), a access key e a secret key, a frequência (6 h, 12 h, diária ou semanal) e quantos
backups manter (padrão 14). Quando ligado, o app cria sozinho um
`brainstorm-YYYY-MM-DD-HHMMSS.tar.gz` (UTC), só quando algo mudou, e apaga do prefixo os mais
antigos que passarem do limite; "Fazer backup agora" faz isso na hora. O endpoint precisa ser
`https://`.

O arquivo contém o banco de dados e os anexos, mas **não** as chaves de API, as credenciais do
storage, as sessões de login nem a impressão digital de usuário/senha. Para restaurar, escolha um
backup na lista e confirme: o app primeiro faz um backup do estado atual (para que dê para
desfazer); a troca é tudo ou nada, não desconecta ninguém e mantém as configurações; enquanto ela
roda, as escritas esperam (respondem 503), e as abas abertas recarregam no final. Um backup feito
por uma versão mais nova do app é recusado.

**Configurar LLM** guarda as chaves de API (Anthropic, OpenAI, Gemini, DeepSeek, OpenRouter ou um
servidor compatível com OpenAI) usadas pelos assistentes dos mapas, dos quadros e dos skills: elas
ficam guardadas só no servidor, e a tela mostra apenas o final mascarado. Um pedido envia ao
provedor padrão os textos dos tópicos do mapa, um resumo das formas do quadro ou o texto inteiro do
skill.

Para manter os anexos diretamente em um disco externo, use `BRAINSTORM_FILES=/path/to/disk` (com
Docker, veja o comentário no `docker-compose.yml`).

Na primeira vez que a versão com banco de dados inicia, os dados no formato antigo (um `.json` por
documento) são importados automaticamente; os arquivos antigos ficam guardados em
`data/legacy-<date>/`.

## Executar sem Docker

Basta ter Python 3.10 ou mais recente:

```bash
python3 app.py        # http://127.0.0.1:8000  (ou: python3 app.py 8080)
```

Nesse modo, o servidor reinicia sozinho quando o `app.py` muda, e a página recarrega quando algo em
`static/` muda.

Variáveis opcionais: `BRAINSTORM_HOST` (padrão `127.0.0.1`), `BRAINSTORM_DATA` (padrão `./data`),
`BRAINSTORM_FILES` (padrão `<BRAINSTORM_DATA>/attachments`) e `BRAINSTORM_USER` /
`BRAINSTORM_PASSWORD` (login; veja acima). Sem login, o app só inicia em um endereço local; para
escutar em outro endereço sem login (como dentro do contêiner, que só publica a porta em
`127.0.0.1`), defina `BRAINSTORM_ALLOW_NO_LOGIN=1`.

## Testes

```bash
python3 -m unittest test_app        # servidor
python3 -m unittest test_backup     # cliente S3 (SigV4), backup e restauração contra um S3 falso
python3 -m unittest test_llm        # pedidos à LLM, contra um provedor falso
python3 -m unittest test_llm_board  # o que o assistente dos quadros aceita da LLM
python3 -m unittest test_llm_map    # o que o assistente dos mapas aceita da LLM
node --test tests/*.test.mjs        # lógica de mapas, quadros, skills e pastas
node tests/e2e.mjs                  # ponta a ponta no Chrome headless (~1,5 min, seis partes em paralelo)
```

Os testes de Node exigem Node 22 ou mais recente; o `e2e` também precisa do `google-chrome` no
PATH.

As capturas de tela deste README são geradas com dados fictícios por
`node tools/screenshots.mjs pt-BR` (mesmos requisitos do `e2e`); cada README traduzido tem o seu
conjunto, gerado pelo mesmo comando com o código do idioma.

## Licença

Software proprietário: todos os direitos reservados, veja [LICENSE](LICENSE). Os ícones ([Tabler
Icons](static/LICENSE-tabler-icons.txt), MIT) e a fonte [Kalam](static/fonts/LICENSE-kalam.txt) (SIL
Open Font License) mantêm suas próprias licenças.
