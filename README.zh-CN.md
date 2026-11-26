<p align="center">
  <img src="static/favicon.svg" alt="Brainstorm 标志" width="180"><br>
  <img src="screenshots/wordmark.svg" alt="Brainstorm" height="72">
</p>

<div align="center">

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [日本語](README.ja.md) · [Français](README.fr.md) · **简体中文** · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Avañe'ẽ](README.gn.md)

思维导图、绘图白板、便签和技能（供 LLM 使用的 Markdown 文本，支持预览、标签和命名版本），供个人使用，运行在你自己的机器上。

没有任何依赖：服务器只用到 Python 标准库和 SQLite，前端是原生 JavaScript。界面提供英语、葡萄牙语（巴西）、西班牙语、日语、法语、简体中文、俄语、德语和瓜拉尼语。

</div>

## 功能

### 思维导图

![带有彩色分支、表情图标、分组、评论和链接的思维导图](screenshots/zh-CN/map.png)

以键盘操作为主的思维导图编辑器：按 `Tab` 添加子主题，按 `Enter` 添加同级主题，用方向键在主题之间移动。

- **主题**：每个主题都可以设置文本、颜色、形状、边框和线条样式、表情图标、图片、附件、评论和一个网页链接；分支可以折叠和展开，也可以通过拖放重新组织。
- **主题间的连线**：用一条曲线连接任意两个主题，连线有自己的颜色和两端箭头。
- **多选与分组**：按住 `Ctrl` 点击可选中多个主题，一起设置样式、移动、复制或删除；`Ctrl+G` 用边框把它们围起来，并可设置名称和颜色。
- **聚焦和演示**：聚焦某个分支，把它当作整张导图来查看；或者逐个主题地演示导图。
- **历史记录**：支持撤销和重做，另有版本历史，编辑期间每 2 分钟保存一份副本（保留最近 50 份），任何一份都可以恢复。
- **复制和粘贴**：`Ctrl+C` / `Ctrl+X` / `Ctrl+V` 可在导图之间使用，也可与其他程序互通（分支会变成缩进列表，缩进列表会变成分支）。
- **导出**：PNG、SVG、PDF 和 Markdown。
- **向 LLM 提出请求**：导图上也有悬浮的标志，可以打开请求。主题的文字会一并发送（不含图片、附件、评论和链接），回答是一组操作：LLM 可以创建、重命名、设置样式、移动和删除主题，还可以把两个主题连接起来。涉及已有主题的回答会先询问确认，按一次 Ctrl+Z 即可全部撤销。从所选主题的工具条打开同样的请求时，它只作用于该主题及其分支。

三种布局可随时切换：思维导图、组织结构图和列表。

![组织结构图布局下的同一个编辑器](screenshots/zh-CN/map-org.png)

大纲模式把同一张导图显示为可编辑的缩进列表：

![大纲模式](screenshots/zh-CN/outline.png)

助手会根据请求搭建和调整导图：

![针对思维导图向 LLM 提出的请求：所选的 LLM 和模型，以及提示词](screenshots/zh-CN/map-assistant.png)

从所选主题的工具条打开时，请求只作用于该主题：

![选中的主题及其工具条，助手的标志可只针对该主题向 LLM 提出请求](screenshots/zh-CN/map-topic-bar.png)

### 白板

![带有手绘风格形状、箭头、便签和样式面板的白板](screenshots/zh-CN/board.png)

一块手绘风格的白板，用来画图表和草图。

- **工具**：矩形、菱形、椭圆、箭头、线条、画笔、文本、便签、图片、橡皮擦、油漆桶、套索选择和激光笔，每个工具都有单键快捷键。
- **样式面板**：描边和背景颜色、填充、描边粗细和样式、手绘程度、不透明度、文本对齐和字体、图层顺序，以及每个元素的网页链接。
- **画布**：无限大，支持平移和缩放；再次打开白板时，会回到你上次离开的位置。
- **复制和粘贴**：可在白板之间复制粘贴，也可粘贴其他程序中的图片或文本。
- **导出**：PNG 和 SVG。
- **撤销、历史和演示**：顶部栏提供撤销和重做、版本历史（任何已保存的版本都可以恢复）以及 ▶，它会全屏显示白板，按绘图自动适配，并可使用激光笔。
- **向 LLM 提出请求**：白板上同样有悬浮的标志，可以打开请求。形状的摘要（位置、大小和文字，不含图片）会一并发送，回答是一组绘图操作：LLM 可以创建形状、便签、文字和箭头，也可以修改或删除已有的内容。涉及已有形状的回答会先询问确认，按一次 Ctrl+Z 即可全部撤销。

助手会根据请求，在白板已有内容的基础上绘图：

![针对白板向 LLM 提出的请求：所选的 LLM 和模型，以及提示词](screenshots/zh-CN/board-assistant.png)

### 技能

![技能编辑器：左侧是 Markdown，右侧是实时预览](screenshots/zh-CN/skill.png)

技能是用作 LLM 指令的 Markdown 文件，相当于一个属于你自己的提示词和操作流程库。

- **编辑器**：提供“编辑”“分栏”和“预览”三种模式。Markdown 窗格显示行号，高亮当前行，并为标题、列表、引用和代码着色。预览像一张纸，随输入实时更新，绝不运行脚本，也不加载远程图片。
- **同步**：编辑器和预览一起滚动；光标所在的块会在预览中标出，点击预览则会把光标移到对应的源码行。
- **复制和下载**：“复制”把 Markdown 放到剪贴板，“下载 .md”把它保存为以技能名称命名的文件。
- **向 LLM 提出请求**：右下角悬浮的标志可打开向设置中默认 LLM 发出的请求。整个 Markdown 会一并发送，回答将替换文本；原来的文本保留在版本历史中。请求中会显示由哪个 LLM 和模型来回答，回答后还会显示输入和输出的 token 数量。
- **标签**：标签以小标签块的形式添加；它们会显示在列表中，也能通过搜索找到。
- **版本**：除了自动保存的历史记录，“保存版本”还会保存一个带名称的版本，这个版本永远不会被自动清理。

助手会把技能和你的请求发送给默认 LLM，回答会成为新的文本：

![针对技能向 LLM 提出的请求：所选的 LLM 和模型，以及提示词](screenshots/zh-CN/skill-assistant.png)

任何版本都可以与当前文本逐行对比，也可以恢复（恢复前，当前文本会先存入历史记录）：

![将已保存的版本与当前文本进行对比](screenshots/zh-CN/skill-versions.png)

对比时，编辑器和对比视图同样一起滚动，光标所在的行会在对比视图中标出。

### 便签

![便签墙：带清单、标签和提醒的彩色便签](screenshots/zh-CN/notes.png)

便签适合记录不需要画成导图的内容：一个想法、一张购物清单、一件要记住的事。

- **便签墙**：每条便签都是一张彩色卡片，置顶的排在最前。搜索会查找标题、正文、清单项和标签，点击标签可筛选便签墙。
- **文本或清单**：便签可以是自由文本，也可以是可勾选的清单，并能在两者之间切换；清单项可以直接在卡片上勾选。
- **颜色、置顶、标签和图片**：十一种颜色，置顶可让便签保持在最上方，还有标签和每条便签一张图片。
- **提醒**：今天晚些时候、明天、下周，或指定日期和时间；在浏览器中打开 Brainstorm 时才会显示提醒。
- **与其他文档一样**：便签可以放进文件夹，出现在列表和搜索中，可移到回收站，有版本历史、撤销和重做，并可导出为 Markdown。

![打开的便签：带已勾选项目的清单、提醒和标签](screenshots/zh-CN/note.png)

### 文档和文件夹

![带有文件夹、标签、搜索和排序的文档列表](screenshots/zh-CN/list.png)

首页列出你的全部内容：思维导图、白板和技能，按文件夹和子文件夹整理。

- **文件夹**：可以创建、就地重命名、移动（通过菜单或拖放）和删除；被删除文件夹中的文档会上移一级。
- **搜索和排序**：按名称（技能还可以按标签）在所有文件夹中搜索，回收站也包括在内；可按最后修改时间或名称排序。
- **导图 / 白板 / 技能 / 便签**：顶部的每个链接都会列出该类型的全部文档及其所在的文件夹。在文件夹中，绿色的 **新建** 按钮可在其中新建导图、白板、技能或便签。
- **按类型的列表**：全部导图、白板或技能的列表中有一个绿色按钮，用来新建该类型的文档；打开的文档有一个“返回”箭头，可回到该类型的列表。
- **创建副本、回收站和恢复**：删除前会先询问，然后把文档移到回收站；在回收站中可以恢复文档，也可以永久删除。

### 自动备份

![备份设置和存储桶中的备份列表](screenshots/zh-CN/settings-backup.png)

按计划将数据库和附件备份到 Wasabi 或其他兼容 S3 的存储，并且只在有更改时才执行。恢复只需点击两次，会先备份当前状态，并且要么全部成功，要么什么都不改。详见[自动备份到 Wasabi](#自动备份到-wasabi-或其他-s3)。

### LLM API 密钥

![LLM 设置：每个提供商一张卡片，默认提供商高亮显示](screenshots/zh-CN/settings-llm.png)

可以保存 Anthropic、OpenAI、Google Gemini、DeepSeek、OpenRouter 或兼容 OpenAI 的服务器的 API 密钥，每个提供商可设置一个默认模型，并可指定一个默认提供商。密钥保存在服务器上（界面只显示末尾几位字符），由导图、白板和技能的助手使用：助手把请求发送给默认提供商。Anthropic 内置了默认模型；其他提供商需要填写模型。

### 登录和语言

![登录页面](screenshots/zh-CN/login.png)

可选的登录功能可以保护应用（见[登录](#登录)）。界面提供英语、葡萄牙语（巴西）、西班牙语、日语、法语、简体中文、俄语、德语和瓜拉尼语，可在顶部栏和登录页面切换。

## 使用 Docker 运行

```bash
mkdir -p data                  # 首次运行前执行：否则 Docker 会以 root 身份创建该文件夹
docker compose up -d --build
```

打开 http://127.0.0.1:8080 即可使用。你的数据保存在 `./data` 中（导图、白板、附件、历史记录、回收站和文件夹）。停止运行：`docker compose down`。修改代码后，请再次运行 `docker compose up -d --build`。

容器使用你机器上的 8080 端口，因此可以与 `python3 app.py`（8000 端口）同时运行。如果 `docker ps` 的 PORTS 列为空，说明容器启动时 8080 端口已被占用。请释放该端口，然后运行 `docker compose up -d --force-recreate`。

换用其他端口：修改 `docker-compose.yml` 中 `127.0.0.1:8080:8000` 的第一个数字（第二个数字 8000 是容器内的端口，保持不变）。

**警告**：本应用使用明文 HTTP（密码和数据都不加密传输），并且只响应 `127.0.0.1` 和 `localhost`。要从另一台机器访问，请使用 SSH 隧道（`ssh -L 8080:127.0.0.1:8080 user@server`）；切勿把端口映射改成 `0.0.0.0`。它无法在其他域名的反向代理之后工作：应用会拒绝该地址。

## 登录

要保护访问，请创建 `.env` 文件（模板见 `.env.example`）：

```bash
cp .env.example .env    # 然后修改用户名和密码
```

设置了 `BRAINSTORM_USER` 和 `BRAINSTORM_PASSWORD` 后（写在 `.env` 中，或设为环境变量，后者优先），应用会要求登录；不设置时，本机上的任何用户或程序都可以免登录打开应用。如果仍在使用 `.env.example` 中的示例密码，应用不会启动。会话有效期为 30 天；“退出登录”按钮位于右上角。10 分钟内输错 10 次密码后（不论来自哪里，合并计算），登录会被暂时锁定。

使用 Docker 时，`docker-compose.yml` 会把这两个变量传给容器。它们取自执行命令者的环境；如果环境中没有设置，则取自 `.env`：

```bash
BRAINSTORM_USER=ana BRAINSTORM_PASSWORD='a long password' docker compose up -d
```

修改用户名或密码后（无论用哪种方式），请再次运行 `docker compose up -d`。

## 数据存放位置

```
data/
├── brainstorm.db     ← 导图、白板、技能、历史记录、回收站和文件夹（SQLite）
└── attachments/      ← 图片和附件，每个文档一个文件夹
```

要归档到外部存储，保留这两项就够了。应用运行期间，请用下面的方式安全地复制数据库（单独的 `.db` 文件可能正处于写入过程中）：

```bash
python3 -c "import sqlite3, os; sqlite3.connect('data/brainstorm.db').backup(sqlite3.connect(os.path.expanduser('~/brainstorm-backup.db')))"
cp -r data/attachments ~/brainstorm-backup-attachments
```

数据库副本中还包含登录会话的哈希值、用户名和密码的指纹（加盐的 scrypt），以及（如已配置）API 密钥和存储密钥（明文，位于 `settings` 表）：请把它保存在安全的地方，并使用强密码。下文的自动备份不包含以上任何内容。

或者停止应用（`docker compose down`），然后复制整个 `data/` 文件夹。

### 自动备份到 Wasabi 或其他 S3

在 **设置 ▾ → 配置备份（Object Storage）** 中：选择 Wasabi 区域（会自动填入端点 `https://s3.<region>.wasabisys.com`），然后填写存储桶、前缀（默认为 `brainstorm/`）、访问密钥和秘密密钥、备份频率（每 6 小时、每 12 小时、每天或每周）以及保留的备份份数（默认为 14）。开启后，应用会自行创建 `brainstorm-YYYY-MM-DD-HHMMSS.tar.gz`（UTC），仅在有更改时才执行，并从该前缀下删除超出上限的最旧备份；点击“立即备份”可马上执行一次。端点必须是 `https://` 地址。

归档文件包含数据库和附件，但**不包含** API 密钥、存储凭据、登录会话以及用户名/密码指纹。要恢复，请从列表中选择一个备份并确认：应用会先备份当前状态（因此可以撤销）；替换过程要么全部完成，要么什么都不改，不会让任何人退出登录，设置也会保留；恢复期间，写入操作会等待（返回 503），结束后已打开的标签页会重新加载。由更新版本的应用创建的备份会被拒绝。

**配置 LLM** 用于保存导图、白板和技能的助手使用的 API 密钥（Anthropic、OpenAI、Gemini、DeepSeek、OpenRouter 或兼容 OpenAI 的服务器）：密钥只保存在服务器上，界面只显示经过遮盖的末尾部分。发出请求时，导图各主题的文字、白板形状的摘要或技能的全部文本会发送给默认提供商。

要把附件直接存放到外部磁盘，请使用 `BRAINSTORM_FILES=/path/to/disk`（使用 Docker 时，请参阅 `docker-compose.yml` 中的注释）。

数据库版本首次启动时，旧格式的数据（每个文档一个 `.json` 文件）会被自动导入；旧文件保留在 `data/legacy-<date>/` 中。

## 不使用 Docker 运行

只需要 Python 3.10 或更高版本：

```bash
python3 app.py        # http://127.0.0.1:8000  （或者：python3 app.py 8080）
```

在这种模式下，`app.py` 有改动时服务器会自动重启，`static/` 有改动时页面会自动刷新。

可选变量：`BRAINSTORM_HOST`（默认为 `127.0.0.1`）、`BRAINSTORM_DATA`（默认为 `./data`）、`BRAINSTORM_FILES`（默认为 `<BRAINSTORM_DATA>/attachments`）以及 `BRAINSTORM_USER` / `BRAINSTORM_PASSWORD`（登录，见上文）。未设置登录时，应用只能在本地地址上启动；如果要在不登录的情况下监听其他地址（例如在容器内，容器只把端口发布到 `127.0.0.1`），请设置 `BRAINSTORM_ALLOW_NO_LOGIN=1`。

## 测试

```bash
python3 -m unittest test_app        # 服务器
python3 -m unittest test_backup     # S3 客户端（SigV4），以及针对模拟 S3 的备份和恢复
python3 -m unittest test_llm        # 向 LLM 发出的请求（针对模拟提供商）
python3 -m unittest test_llm_board  # 白板助手从 LLM 接受的内容
python3 -m unittest test_llm_map    # 导图助手从 LLM 接受的内容
node --test tests/*.test.mjs        # 导图、白板、技能和文件夹的逻辑
node tests/e2e.mjs                  # 在无头 Chrome 中进行端到端测试（约 1.5 分钟，六个部分并行）
```

Node 测试需要 Node 22 或更高版本；`e2e` 还要求 `google-chrome` 在 PATH 中。

本 README 中的截图由 `node tools/screenshots.mjs zh-CN` 使用虚构数据生成（要求与 `e2e` 相同）；每个翻译版 README 都有自己的一套截图，由同一条命令加上相应的语言代码生成。

## 许可证

专有软件：保留所有权利，详见 [LICENSE](LICENSE)。图标（[Tabler Icons](static/LICENSE-tabler-icons.txt)，MIT）和 [Kalam](static/fonts/LICENSE-kalam.txt) 字体（SIL Open Font License）保留各自的许可证。
