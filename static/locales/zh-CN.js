// UI strings in Simplified Chinese, translated from the base dictionary (pt-BR).
// Keys: area.meaning. {name} is replaced at runtime and must appear unchanged in the translation.
// Key names (Ctrl, Shift, Alt, Tab, Esc, Del, Delete, Enter) are not translated.
export default {
  // ---- Common (same text in several places) ----
  'common.undo': '撤销 (Ctrl+Z)',  // button tooltip
  'common.redo': '重做 (Ctrl+Shift+Z)',  // button tooltip
  'footer.rights': 'Kikuchi Software - MIT 许可证 - 2026',  // foot of the list, the settings and the login page
  'common.close': '关闭',  // tooltip of the × button
  'common.save': '保存',  // button
  'common.delete': '删除',  // button (folder, document, topic, board element)
  'common.duplicate': '创建副本',  // button / menu item
  'common.move': '移动',  // button: opens the "Move to" menu
  'common.rename': '重命名',  // button
  'common.restore': '恢复',  // button (trash and version history)
  'common.moreOptions': '更多选项',  // tooltip of the "…" button
  'common.link': '链接',  // web address attached to a topic or element
  'common.clickToRename': '点击重命名',  // tooltip on the document or folder title
  'common.imageTypeError': '请使用 PNG、JPG、GIF 或 WEBP 格式的图片。',
  'key.space': '空格',  // name of the Space bar key

  // ---- Language selector ----
  'lang.select': '语言',  // tooltip and accessible label of the selector

  // ---- Top bar ----
  'topbar.docOptions': '导图选项',  // tooltip of the "…" button next to the title (also used for boards)
  'topbar.back': '返回',  // Back of an open document (button in the skill bar; tooltip of the arrow in the top bar): goes to the list of documents of the same type
  'topbar.present': '演示',  // tooltip: presentation mode
  'topbar.logout': '退出登录',  // tooltip: end the session
  'topbar.maps': '导图',
  'topbar.boards': '白板',

  // ---- Autosave status (text at the top) ----
  'status.saved': '已保存',
  'status.saving': '正在保存…',
  'status.conflict': '文档已在其他标签页中修改，请重新加载',
  'status.trashed': '文档已在其他标签页中移到回收站',
  'status.saveError': '保存失败，正在重试',

  // ---- Documents (mind map or board) ----
  'doc.centralTopic': '中心主题',  // text of the central topic of a new map
  'doc.untitledBoard': '未命名白板',  // title of a new board
  'doc.untitled': '（未命名）',  // shown in the list for a document without a title
  'doc.copySuffix': ' 副本',  // appended to the title when duplicating; keep the leading space
  'doc.moveToTrash': '移到回收站',  // menu item
  'doc.trashConfirmMap': '确定删除导图“{title}”吗？它会移到回收站，之后可以恢复。',
  'doc.trashConfirmBoard': '确定删除白板“{title}”吗？它会移到回收站，之后可以恢复。',
  'doc.unsavedLeaveConfirm': '此文档有未保存的更改（保存失败）。仍要离开并放弃这些更改吗？',
  'doc.duplicateError': '无法创建导图的副本。',  // also used for boards

  // ---- Document list (home page) ----
  'list.root': '我的文档',  // page title and name of the root folder (breadcrumb and "Move to" menu)
  'list.new': '新建',  // green button of a folder: opens the choice of what to create
  'list.newFolder': '新建文件夹',  // button
  'list.newBoard': '新建白板',  // button
  'list.newMap': '新建导图',  // button
  'list.searchPlaceholder': '按名称搜索',  // placeholder of the search field
  'list.filterType': '文档类型',  // tooltip of the selector that filters the list by type of document
  'list.allTypes': '全部类型',  // first option of that selector: no filter
  'list.sortBy': '排序',  // tooltip of the sort selector
  'list.sortRecent': '最近修改',
  'list.sortOldest': '最久未修改',
  'list.sortAz': '名称（A–Z）',
  'list.sortZa': '名称（Z–A）',
  'list.empty': '还没有导图，创建第一个吧。',
  'list.noMaps': '还没有导图。',
  'list.noBoards': '还没有白板。',
  'list.emptyFolder': '此文件夹为空。',
  'list.searchNoResults': '没有找到与“{query}”匹配的结果。',
  'list.createMapError': '无法创建导图。',
  'list.createBoardError': '无法创建白板。',

  // ---- Folders ----
  'folder.moveTo': '移动到',  // title of the menu listing the destination folders
  'folder.newPrompt': '新文件夹的名称',  // prompt when creating
  'folder.renamePrompt': '文件夹名称',  // prompt when renaming
  'folder.deleteConfirm': '确定删除文件夹“{name}”吗？其中的内容（导图、白板和子文件夹）会移到上一级文件夹。',
  'folder.saveError': '无法保存文件夹。',

  // ---- Trash ----
  'trash.title': '回收站（{n}）',  // {n}: number of documents
  'trash.deletedAt': '删除于 {date}',  // {date}: date and time, already formatted
  'trash.purge': '永久删除',  // button: permanent deletion
  'trash.purgeConfirm': '确定永久删除吗？此操作无法撤销。',

  // ---- Version history ----
  'history.title': '版本历史',  // button tooltip and panel title
  'history.hint': '编辑期间每 2 分钟保存一份 · 保留最近 50 份',
  'history.empty': '还没有历史版本。',
  'history.entryOne': '{title} · 1 个主题',  // version with a single topic
  'history.entryMany': '{title} · {n} 个主题',  // {n}: number of topics (0 or more than 1)
  'history.elementOne': '{title} · 1 个元素',  // version of a board with a single element
  'history.elementMany': '{title} · {n} 个元素',  // {n}: number of elements of the board (0 or more than 1)
  'history.restoreConfirm': '确定恢复此版本吗？（可按 Ctrl+Z 撤销）',
  'history.loadError': '无法加载此版本。',

  // ---- Export ----
  'export.title': '导出',  // button tooltip
  'export.png': '图片（PNG）',
  'export.pdf': 'PDF（打印 / 保存）',
  'export.svg': '矢量图（SVG）',
  'export.md': '文本（Markdown）',
  'export.error': '导出失败：{error}',
  'export.fileFallback': '导图',  // exported file name when the title has no letters or digits

  // ---- Technical errors (inserted into {error} of other messages) ----
  'error.fileTooLarge': '文件超过 20 MB',
  'error.invalidImage': '图片无效',

  // ---- Presentation ----
  'present.prev': '上一个 (←)',  // tooltip
  'present.next': '下一个 (→ 或空格)',  // tooltip
  'present.exit': '退出 (Esc)',  // tooltip: leave the presentation

  // ---- Zoom (map and board) ----
  'zoom.out': '缩小',  // tooltip
  'zoom.in': '放大',  // tooltip
  'zoom.reset': '重置缩放（100%）',  // tooltip of the button showing the current zoom
  'zoom.fit': '适应窗口',  // tooltip

  // ---- Map: toolbar above the selected topic (button tooltips) ----
  'map.toolbar.style': '颜色和形状',
  'map.toolbar.text': '文本样式',
  'map.toolbar.image': '图片',
  'map.toolbar.icons': '图标',
  'map.toolbar.ai': '就此主题向 LLM 提出请求',  // tooltip of the logo in the bar of a selected topic
  'map.toolbar.group': '用边框编组 (Ctrl+G)',  // tooltip: with several topics selected, puts one border around them
  'map.toolbar.attachments': '附件',
  'map.toolbar.comments': '评论 (Alt+Shift+C)',
  'map.toolbar.delete': '删除 (Del)',
  'map.connect': '连接到其他主题',  // tooltip and menu item: create a connection (arrow) to another topic
  'map.addChild': '添加子主题 (Tab)',  // tooltip of the "+" button
  'map.addSibling': '添加同级主题 (Enter)',  // tooltip of the "+" button
  'map.hint.child': '子主题',  // short hint next to the Tab key: creates a child topic
  'map.hint.sibling': '同级主题',  // short hint next to the Enter key: creates a sibling topic
  'map.outline': '大纲 (Alt+Shift+O)',  // tooltip: view the map as an editable list
  'map.openError': '无法打开此导图：文件已损坏。',

  // ---- Map: topic menu ----
  'map.menu.child': '添加子主题',
  'map.menu.sibling': '添加同级主题',
  'map.menu.collapse': '折叠 / 展开',  // menu item and tooltip of the bullet in the outline
  'map.menu.focus': '聚焦此分支',
  'map.menu.showBranchAs': '分支显示为',  // followed by the layout options
  'map.menu.copyBranch': '复制分支',
  'map.menu.cutBranch': '剪切分支',
  'map.menu.pasteBranch': '粘贴分支',

  // ---- Map: layout ----
  'map.layout.title': '布局',  // selector tooltip
  'map.layout.map': '思维导图',  // mind map (branches on both sides)
  'map.layout.org': '组织结构图',
  'map.layout.list': '列表',

  // ---- Map: focus mode ----
  'map.focus.label': '聚焦：',  // followed by the name of the focused branch
  'map.focus.exit': '退出聚焦',  // button

  // ---- Map: topic image ----
  'map.image.drop': '将图片拖到此处，或点击选择',
  'map.image.formats': 'PNG、JPG、GIF 或 WEBP · 最大 20 MB',
  'map.image.remove': '移除图片',
  'map.icons.left': '左侧',
  'map.icons.right': '右侧',
  'map.icons.remove': '移除图标',
  'map.image.addError': '无法添加图片：{error}',

  // ---- Map: topic attachments ----
  'map.attach.title': '附件',  // panel title
  'map.attach.add': '添加文件',
  'map.attach.hint': '拖到此处或点击选择 · 单个文件最大 20 MB',
  'map.attach.remove': '移除附件',  // tooltip of the × button
  'map.attach.uploadError': '无法上传文件：{error}',

  // ---- Map: topic comments ----
  'map.comment.placeholder': '添加评论',  // field placeholder
  'map.comment.send': '发送 (Enter)',  // tooltip
  'map.comment.delete': '删除评论',  // tooltip of the × button

  // ---- Map: topic text style ----
  'map.text.bold': '粗体 (Ctrl+B)',  // tooltip
  'map.text.italic': '斜体 (Ctrl+I)',  // tooltip
  'map.text.size': '字号',
  'map.text.small': '小',
  'map.text.medium': '中',
  'map.text.large': '大',
  'map.text.color': '文本颜色',

  // ---- Map: topic link ----
  'map.url.placeholder': 'URL（https://…）',  // field placeholder: web address
  'map.url.invalid': '请输入以 http:// 或 https:// 开头的 URL',
  'map.url.remove': '移除链接',

  // ---- Map: "Color and shape" panel ----
  'map.style.tabShape': '形状',  // tab
  'map.style.tabBorder': '边框',  // tab
  'map.style.tabLine': '线条',  // tab: the line connecting the topic to its parent
  'map.style.themeColors': '主题颜色',
  'map.style.customColors': '自定义颜色',
  'map.style.pickColor': '选择颜色',  // tooltip of the "+" button
  'map.style.auto': '自动',  // swatch tooltip: automatic color (the branch's color)
  'map.style.noFill': '无填充',  // swatch tooltip
  'map.style.boundary': '显示为外框',  // on/off switch: dashed area around the branch
  'map.style.borderColor': '边框颜色',
  'map.style.lineColor': '线条颜色（连接父主题）',
  'map.style.width': '粗细',  // of the border or the line
  'map.style.thin': '细',
  'map.style.medium': '中',
  'map.style.thick': '粗',
  'map.style.style': '样式',  // of the border or the line: solid, dashed, dotted
  'map.style.solid': '实线',
  'map.style.dashed': '虚线',
  'map.style.dotted': '点线',

  // ---- Map: topic shape (tooltips) ----
  'map.shape.underline': '下划线',  // just an underline, no box
  'map.shape.rect': '矩形',
  'map.shape.rounded': '圆角矩形',
  'map.shape.pill': '椭圆',
  'map.shape.cloud': '云朵',

  // ---- Map: connections between topics (free arrows) ----
  'map.link.color': '颜色',  // tooltip
  'map.link.startMarker': '起点箭头',  // tooltip: marker at the start of the connection
  'map.link.endMarker': '终点箭头',  // tooltip: marker at the end of the connection
  'map.link.swap': '反转方向',  // tooltip
  'map.link.addLabel': '添加标签',  // menu item
  'map.link.delete': '删除连线',  // menu item
  'map.link.labelPrompt': '连线标签',  // prompt
  'map.group.name': '分组名称',  // tooltip: bar of the selected group
  'map.group.delete': '移除边框（保留主题）',  // tooltip: bar of the selected group
  'map.group.namePrompt': '分组名称',  // prompt
  'map.link.exitTop': '从上方引出',  // tooltip: side of the topic the connection leaves from
  'map.link.exitRight': '从右侧引出',
  'map.link.exitBottom': '从下方引出',
  'map.link.exitLeft': '从左侧引出',

  // ---- Board: tools (tooltips; shortcut keys in parentheses) ----
  'board.tool.hand': '抓手 (H 或空格)',
  'board.tool.select': '选择 (V 或 1)',
  'board.tool.rectangle': '矩形 (R 或 2)',
  'board.tool.diamond': '菱形 (D 或 3)',
  'board.tool.ellipse': '椭圆 (O 或 4)',
  'board.tool.arrow': '箭头 (A 或 5)',
  'board.tool.line': '线条 (L 或 6)',
  'board.tool.freedraw': '画笔 (P 或 7)',
  'board.tool.text': '文本 (T 或 8)',
  'board.tool.note': '便签 (N)',
  'board.tool.eraser': '橡皮擦 (E 或 0)',
  'board.tool.more': '更多工具',
  'board.tool.image': '插入图片',  // menu item
  'board.tool.bucket': '油漆桶',  // menu item
  'board.tool.lasso': '套索选择',  // menu item
  'board.tool.laser': '激光笔',  // menu item

  // ---- Board: style panel ----
  'board.props.stroke': '描边',  // stroke color
  'board.props.background': '背景',  // background color
  'board.props.noBackground': '透明',  // tooltip of the transparent swatch
  'board.props.fill': '填充',
  'board.props.fillHachure': '斜线',
  'board.props.fillSolid': '实心',
  'board.props.width': '描边粗细',  // of the stroke
  'board.props.widthThin': '细',
  'board.props.widthMedium': '粗',
  'board.props.widthThick': '特粗',
  'board.props.strokeStyle': '描边样式',
  'board.props.strokeSolid': '实线',
  'board.props.strokeDashed': '虚线',
  'board.props.strokeDotted': '点线',
  'board.props.roughness': '手绘程度',  // how "hand-drawn" the stroke looks
  'board.props.roughArchitect': '建筑师',  // straight, precise stroke
  'board.props.roughArtist': '艺术家',  // slightly irregular
  'board.props.roughCartoonist': '漫画家',  // very irregular
  'board.props.fontFamily': '字体',
  'board.props.fontHand': '手写',
  'board.props.fontNormal': '普通',
  'board.props.fontCode': '代码',  // monospaced font
  'board.props.fontSize': '字号',
  'board.props.sizeS': 'S',  // abbreviation of "small" (button label)
  'board.props.sizeM': 'M',  // abbreviation of "medium"
  'board.props.sizeL': 'L',  // abbreviation of "large"
  'board.props.sizeXL': 'XL',  // abbreviation of "extra large"
  'board.props.textAlign': '文本对齐',
  'board.props.alignLeft': '左对齐',
  'board.props.alignCenter': '居中',
  'board.props.alignRight': '右对齐',
  'board.props.opacity': '不透明度',
  'board.props.layers': '图层',  // stacking order
  'board.props.toBack': '置于底层',
  'board.props.backward': '下移一层',
  'board.props.forward': '上移一层',
  'board.props.toFront': '置于顶层',
  'board.props.align': '对齐',  // with two or more elements selected
  'board.props.alignH': '水平居中',  // tooltip: the elements get the same vertical axis
  'board.props.alignV': '垂直居中',  // tooltip: the elements get the same horizontal axis
  'board.props.actions': '操作',
  'board.props.link': '链接 (Ctrl+K)',  // tooltip

  // ---- Board: bottom bar and messages ----
  'board.zoomOut': '缩小 (Ctrl −)',  // tooltip
  'board.zoomIn': '放大 (Ctrl +)',  // tooltip
  'board.openError': '无法打开此白板：文件已损坏。',
  'board.image.insertError': '无法插入图片：{error}',
  'board.link.prompt': '链接 URL（留空则移除链接）',  // prompt
  'board.link.invalid': '请输入 http 或 https 的 URL。',

  // ---- Board: shortcuts help (the …Keys keys are the key column) ----
  'board.help.button': '快捷键 (?)',  // button tooltip
  'board.help.title': '白板快捷键',
  'board.help.panKeys': 'H / 空格',
  'board.help.pan': '平移画布',
  'board.help.selectKeys': 'V 或 1',
  'board.help.select': '选择',
  'board.help.rectangleKeys': 'R 或 2',
  'board.help.rectangle': '矩形',
  'board.help.diamondKeys': 'D 或 3',
  'board.help.diamond': '菱形',
  'board.help.ellipseKeys': 'O 或 4',
  'board.help.ellipse': '椭圆',
  'board.help.arrowKeys': 'A 或 5',
  'board.help.arrow': '箭头',
  'board.help.lineKeys': 'L 或 6',
  'board.help.line': '线条',
  'board.help.freedrawKeys': 'P 或 7',
  'board.help.freedraw': '画笔',
  'board.help.image': '插入图片（也可按 Ctrl+V 粘贴，或将文件拖到画布上）',
  'board.help.laser': '激光笔：轨迹会自动消失（不会保存）',
  'board.help.lasso': '套索选择：自由圈选（按住 Shift 可追加到选区）',
  'board.help.bucket': '油漆桶：填充形状的背景（或更改线条、文本的颜色）',
  'board.help.textKeys': 'T 或 8',
  'board.help.text': '文本（也可双击）；按 Enter 换行，按 Esc 或点击外部完成',
  'board.help.note': '便签：点击创建后直接输入，文本在便签内自动换行',
  'board.help.eraserKeys': 'E 或 0',
  'board.help.eraser': '橡皮擦',
  'board.help.undoRedo': '撤销 / 重做',
  'board.help.duplicate': '创建副本',
  'board.help.clipboard': '复制 / 剪切 / 粘贴（也可跨标签页或与其他应用互通）',
  'board.help.selectAll': '全选',
  'board.help.link': '为元素添加链接（点击图标即可打开）',
  'board.help.delete': '删除',
  'board.help.nudgeKeys': '方向键',  // the keyboard arrow keys
  'board.help.nudge': '移动 1 px（按住 Shift：10 px）',
  'board.help.layerStep': '上移一层 / 下移一层',
  'board.help.layerEnds': '置于顶层 / 置于底层',
  'board.help.zoomKeys': 'Ctrl+滚轮、Ctrl ±',  // wheel = the mouse wheel
  'board.help.zoom': '缩放',

  // ---- Login page ----
  'login.title': '登录 · Brainstorm',  // tab title; "Brainstorm" is the app name, not translated
  'login.user': '用户名',  // field label
  'login.password': '密码',  // field label
  'login.submit': '登录',  // button
  'login.wrongCredentials': '用户名或密码错误。',
  'login.tooManyAttempts': '失败次数过多，请过几分钟再试。',
  'login.failed': '登录失败（HTTP {status}）。',
  'login.noConnection': '无法连接到服务器。',
  'topbar.skills': '技能',
  'list.newSkill': '新建技能',
  'list.noSkills': '还没有技能。',
  'doc.untitledSkill': '未命名技能',
  'doc.trashConfirmSkill': '确定将技能“{title}”移到回收站吗？',
  'list.createSkillError': '无法创建技能。',
  'skill.template': '# {title}\n\n## 何时使用\n\n## 操作说明\n',
  'skill.edit': '编辑',
  'skill.split': '分栏',
  'skill.preview': '预览',
  'skill.saveVersion': '保存版本',
  'skill.versions': '版本',
  'skill.versionLabelPrompt': '版本名称（可选）：',
  'skill.versionSaved': '版本已保存',
  'skill.versionError': '无法保存版本。',
  'skill.compare': '对比',
  'skill.closeCompare': '关闭对比',
  'skill.restoreConfirm': '确定恢复此版本吗？当前文本会保留在历史记录中。',
  'skill.diffTooLarge': '文本过长，无法对比。',
  'skill.chars': '{n} 个字符',
  'skill.addTag': '添加标签',
  'skill.removeTag': '移除标签 {tag}',
  'skill.noVersions': '还没有版本。',
  'skill.copy': '复制',  // button: copies the Markdown of the skill
  'skill.copied': '已复制 Markdown',  // shown on the Copy button for a moment
  'skill.download': '下载 .md',  // link: downloads the skill as a .md file
  'topbar.notes': '便签',  // top menu and title of the wall of notes
  'list.newNote': '新建便签',
  'list.createNoteError': '无法创建便签。',
  'doc.trashConfirmNote': '将便签“{title}”移到回收站？',
  'notes.search': '搜索便签',
  'notes.pinned': '已置顶',
  'notes.others': '其他',
  'notes.empty': '还没有便签。创建第一个吧。',
  'notes.noResults': '没有找到便签。',
  'notes.allTags': '全部',
  'notes.moreItems': '+ {n} 项',  // on a card: items of the list that do not fit
  'note.title': '标题',
  'note.text': '写点什么…',
  'note.item': '清单项',
  'note.removeItem': '删除此项',
  'note.pin': '置顶便签',
  'note.unpin': '取消置顶',
  'note.color': '颜色',
  'note.noColor': '无颜色',
  'note.remind': '提醒',
  'note.remind.today': '今天晚些时候',
  'note.remind.tomorrow': '明天',
  'note.remind.nextWeek': '下周',
  'note.remind.pick': '选择日期和时间',
  'note.remind.set': '设定',
  'note.remind.remove': '删除提醒',
  'note.remind.hint': '在浏览器中打开 Brainstorm 时才会显示提醒。',  // under the reminder choices
  'note.remind.toast': '提醒：{title}',  // notice shown when a reminder comes due
  'note.remind.open': '打开',
  'note.image': '图片',
  'note.removeImage': '删除图片',
  'note.imageError': '无法上传图片：{error}',  // the image could not be uploaded
  'note.toList': '显示复选框',  // button: turns the text into a list of items to tick
  'note.toText': '隐藏复选框',  // button: turns the list back into text
  'ai.title': '向 LLM 提出请求',  // title of the request to the LLM and tooltip of the floating logo that opens it
  'ai.using': '使用 {llm}',  // the default LLM and its model, shown in the request
  'ai.skillPlaceholder': '你想在这个技能中创建或修改什么？',  // empty request box, on a skill
  'ai.skillHint': '整个 Markdown 会随请求一起发送。回答将替换文本；原来的文本保留在版本历史中。',  // what is sent and what happens to the text, on a skill
  'ai.send': '发送',  // button
  'ai.cancel': '取消',  // button
  'ai.working': '处理中…',  // beside the spinner, while the LLM answers
  'ai.done': 'LLM 已更新文本',  // status after the answer became the text
  'ai.usage': '输入：{input} 个 token · 输出：{output} 个 token',  // what the last request to the LLM cost, shown beside the floating logo
  'ai.cleaned': '已从回答中移除 {n} 个隐藏字符',  // beside the cost: control, bidirectional or invisible characters the server took out of the answer
  'ai.boardPlaceholder': '你想在这个白板上画什么或修改什么？',  // empty request box, on a board
  'ai.boardHint': '形状的摘要（位置、大小和文字）会随请求一起发送；图片不会发送。LLM 可以创建、修改和删除形状。Ctrl+Z 可撤销。',  // what is sent and what the LLM may do, on a board
  'ai.boardConfirm': '回答将修改 {changed} 个、删除 {deleted} 个已有的形状。要应用吗？',  // asked before applying an answer that touches existing shapes
  'ai.declined': '未应用任何更改。',  // the person refused the question asked before applying (board or map)
  'ai.boardDone': '形状：新建 {added} 个，修改 {changed} 个，删除 {deleted} 个',  // beside the logo: what the answer did to the board
  'ai.boardNamed': '白板名称：{title}',  // beside the logo: an untitled board took the title of the drawing
  'ai.mapPlaceholder': '你想在这张导图中创建或修改什么？',  // empty request box, on a map
  'ai.mapHint': '主题的文字会随请求一起发送；图片、附件、评论和链接不会发送。LLM 可以创建、修改、移动和删除主题。Ctrl+Z 可撤销。',  // what is sent and what the LLM may do, on a map
  'ai.mapConfirm': '回答将修改 {changed} 个、删除 {deleted} 个已有的主题。要应用吗？',  // asked before applying an answer that touches existing topics
  'ai.mapDone': '主题：新建 {added} 个，修改 {changed} 个，删除 {deleted} 个',  // beside the logo: what the answer did to the map
  'ai.nodePlaceholder': '你想对这个主题做什么？',  // empty request box, asked about one topic
  'ai.nodeHint': '请求只作用于“{topic}”及其下方的内容。该分支的文字和上方各级标题会一并发送；图片、附件、评论和链接不会发送。Ctrl+Z 可撤销。',  // what is sent and what may change when the request is about one topic; {topic}: its text
  'ai.rejected': '已丢弃 {n} 个无效操作',  // beside the logo: operations of the answer the server refused
  'ai.noDrawing': '回答中没有有效的绘图，未做任何更改。',  // error: the answer had no usable drawing operation
  'ai.busy': '已有一个发给 LLM 的请求正在进行，请等待它完成。',  // error: the server handles one request to the LLM at a time
  'ai.notConfigured': '尚未配置默认 LLM。',  // no LLM marked as default in the settings
  'ai.noModel': '请在“{settings}”中填写此 LLM 的模型。',  // {settings}: label of the Configure LLM menu item
  'ai.refused': 'LLM 拒绝了请求。',  // error
  'ai.truncated': '回答被截断，文本未更改。',  // error: the answer hit the size limit
  'ai.network': '无法连接到 LLM。',  // error: no connection or timeout
  'ai.error': 'LLM 返回了错误：{detail}',  // error reported by the provider
  'topbar.settings': '设置',
  'topbar.settingsLlm': '配置 LLM',
  'topbar.settingsBackup': '配置备份（Object Storage）',
  'settings.llm.title': '配置 LLM',
  'settings.llm.hint': 'API 密钥由导图、白板和技能的助手使用，助手会调用设为默认的 LLM。密钥只保存在服务器上：保存后仅显示末尾几位字符，也不会进入备份。',
  'settings.llm.custom': '自定义（兼容 OpenAI）',
  'settings.llm.key': 'API 密钥',
  'settings.llm.keyPlaceholder': '粘贴密钥',
  'settings.llm.model': '默认模型',
  'settings.llm.modelPlaceholder': '可选',
  'settings.llm.baseUrl': 'Base URL（http:// 或 https://）',
  'settings.llm.configured': '密钥已保存',
  'settings.llm.notConfigured': '未设置密钥',
  'settings.llm.removeConfirm': '确定移除 {name} 的密钥吗？',
  'settings.llm.removed': '密钥已移除。',
  'settings.llm.default': '默认',
  'settings.llm.defaultNeedsKey': '请先保存密钥，再将其设为默认',
  'settings.llm.defaultSaved': '已将 {name} 设为默认 LLM。',
  'settings.secretSaved': '已保存（{hint}），留空则保持不变',
  'settings.saved': '已保存。',
  'settings.remove': '移除',
  'settings.error': '错误：{detail}',
  'settings.keyRequired': '请重新输入密钥：它是为之前的地址保存的，不会发送到新地址。',  // a new address for a provider or for the backup, sent without its key
  'settings.busy': '已有备份或恢复正在进行。',
  'settings.backup.title': 'Object Storage 备份',
  'settings.backup.hint': '自动备份到 Wasabi（或其他兼容 S3 的存储）：导图、白板、技能和附件打包为一个 .tar.gz 文件。API 密钥和存储密钥不包含在内。',
  'settings.backup.region': 'Wasabi 区域',
  'settings.backup.regionPlaceholder': '例如 eu-central-2',
  'settings.backup.endpoint': '端点（https://）',
  'settings.backup.bucket': '存储桶',
  'settings.backup.prefix': '前缀（存储桶内的文件夹）',
  'settings.backup.accessKey': '访问密钥（Access Key）',
  'settings.backup.secretKey': '秘密密钥（Secret Key）',
  'settings.backup.secretPlaceholder': '粘贴秘密密钥',
  'settings.backup.interval': '备份频率',
  'settings.backup.every6h': '每 6 小时',
  'settings.backup.every12h': '每 12 小时',
  'settings.backup.every24h': '每天一次',
  'settings.backup.every7d': '每周一次',
  'settings.backup.keep': '保留最近的备份（份数）',
  'settings.backup.enabled': '开启自动备份（仅在有更改时执行）',
  'settings.backup.saved': '设置已保存。',
  'settings.backup.invalid': '请检查填写内容：端点必须以 https:// 开头，存储桶名称只能包含小写字母、数字、点和连字符。',
  'settings.backup.status': '状态',
  'settings.backup.run': '立即备份',
  'settings.backup.running': '正在备份…',
  'settings.backup.notConfigured': '填写端点、存储桶和两个密钥并保存后，即可使用备份。',
  'settings.backup.never': '还没有备份。',
  'settings.backup.lastSuccess': '上次备份：{when}',
  'settings.backup.lastError': '最近一次错误（{when}）：{error}',
  'settings.backup.list': '存储桶中的备份',
  'settings.backup.loading': '正在加载…',
  'settings.backup.empty': '存储桶中还没有备份。',
  'settings.backup.restoreConfirm': '确定恢复 {when} 的备份吗？\n\n这会替换当前所有的导图、白板和技能。恢复前会先备份当前状态。',
  'settings.backup.restoring': '正在恢复…（先备份当前状态）',
};
