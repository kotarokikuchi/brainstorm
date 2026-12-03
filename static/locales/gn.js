// UI strings in Paraguayan Guarani (avañe'ẽ), translated from the base dictionary (pt-BR).
// Machine translation, not yet reviewed by a native speaker: corrections are welcome.
// Keys: area.meaning. {name} is replaced at runtime and must appear unchanged in the translation.
// Key names (Ctrl, Shift, Alt, Tab, Esc, Del, Delete, Enter) are not translated.
export default {
  // ---- Common (same text in several places) ----
  'common.undo': 'Mboguevi (Ctrl+Z)',  // button tooltip
  'common.redo': 'Japojey (Ctrl+Shift+Z)',  // button tooltip
  'footer.rights': 'Kikuchi Software - licencia MIT - 2026',  // foot of the list, the settings and the login page
  'common.close': 'Mboty',  // tooltip of the × button
  'common.save': 'Ñongatu',  // button
  'common.delete': 'Mboguete',  // button (folder, document, topic, board element)
  'common.duplicate': 'Mbojoyvy',  // button / menu item
  'common.move': 'Mongu\'e',  // button: opens the "Move to" menu
  'common.rename': 'Mboherajey',  // button
  'common.restore': 'Mbojevy',  // button (trash and version history)
  'common.moreOptions': 'Jeporavorãve',  // tooltip of the "…" button
  'common.link': 'Juajuha',  // web address attached to a topic or element
  'common.clickToRename': 'Eikutu emboherajey hag̃ua',  // tooltip on the document or folder title
  'common.imageTypeError': 'Eiporu ta\'ãnga PNG, JPG, GIF térã WEBP.',
  'key.space': 'Espacio',  // name of the Space bar key

  // ---- Language selector ----
  'lang.select': 'Ñe\'ẽ',  // tooltip and accessible label of the selector

  // ---- Top bar ----
  'topbar.docOptions': 'Mapa jeporavorã',  // tooltip of the "…" button next to the title (also used for boards)
  'topbar.back': 'Tapykue',  // Back of an open document (button in the skill bar; tooltip of the arrow in the top bar): goes to the list of documents of the same type
  'topbar.present': 'Hechauka',  // tooltip: presentation mode
  'topbar.logout': 'Ñesẽ',  // tooltip: end the session
  'topbar.maps': 'Mapa',
  'topbar.boards': 'Pizarra',

  // ---- Autosave status (text at the top) ----
  'status.saved': 'Ñongatupyre',
  'status.saving': 'Oñeñongatuhína…',
  'status.conflict': 'Kuatia oñemoambue ambue tendayképe — emyanyhẽjey',
  'status.trashed': 'Kuatia oho yty ryrúpe ambue tendayképe',
  'status.saveError': 'Ndaikatúi oñeñongatu — oñeha\'ã jey hína',

  // ---- Documents (mind map or board) ----
  'doc.centralTopic': 'Téma mbytegua',  // text of the central topic of a new map
  'doc.untitledBoard': 'Pizarra hera\'ỹva',  // title of a new board
  'doc.untitled': '(hera\'ỹva)',  // shown in the list for a document without a title
  'doc.copySuffix': ' (copia)',  // appended to the title when duplicating; keep the leading space
  'doc.moveToTrash': 'Emondo yty ryrúpe',  // menu item
  'doc.trashConfirmMap': '¿Emboguete mapa "{title}"? Ohóta yty ryrúpe, ha upégui ikatu embojevy.',
  'doc.trashConfirmBoard': '¿Emboguete pizarra "{title}"? Ohóta yty ryrúpe, ha upégui ikatu embojevy.',
  'doc.unsavedLeaveConfirm': 'Ko kuatia oguereko ñemoambue oñeñongatu\'ỹva (ndaikatúi oñeñongatu). ¿Resẽse jepe? Umi ñemoambue oguepáta.',
  'doc.duplicateError': 'Ndaikatúi oñembojoyvy mapa.',  // also used for boards

  // ---- Document list (home page) ----
  'list.root': 'Che kuatiakuéra',  // page title and name of the root folder (breadcrumb and "Move to" menu)
  'list.new': 'Pyahu',  // green button of a folder: opens the choice of what to create
  'list.newFolder': 'Ñongatuha pyahu',  // button
  'list.newBoard': 'Pizarra pyahu',  // button
  'list.newMap': 'Mapa pyahu',  // button
  'list.searchPlaceholder': 'Eheka téra rupive',  // placeholder of the search field
  'list.filterType': 'Kuatia lája',  // tooltip of the selector that filters the list by type of document
  'list.allTypes': 'Opaite lája',  // first option of that selector: no filter
  'list.sortBy': 'Mohenda',  // tooltip of the sort selector
  'list.sortRecent': 'Ñemoambue ipyahuvéva',
  'list.sortOldest': 'Ñemoambue itujavéva',
  'list.sortAz': 'Téra (A–Z)',
  'list.sortZa': 'Téra (Z–A)',
  'list.empty': 'Ndaipóri gueteri mapa. Emoheñói peteĩha.',
  'list.noMaps': 'Ndaipóri gueteri mapa.',
  'list.noBoards': 'Ndaipóri gueteri pizarra.',
  'list.emptyFolder': 'Ko ñongatuha inandi.',
  'list.searchNoResults': 'Ndaipóri “{query}” rapykuere.',
  'list.createMapError': 'Ndaikatúi oñemoheñói mapa.',
  'list.createBoardError': 'Ndaikatúi oñemoheñói pizarra.',

  // ---- Folders ----
  'folder.moveTo': 'Emongu\'e ñongatuhápe',  // title of the menu listing the destination folders
  'folder.newPrompt': 'Ñongatuha pyahu réra',  // prompt when creating
  'folder.renamePrompt': 'Ñongatuha réra',  // prompt when renaming
  'folder.deleteConfirm': '¿Emboguete ñongatuha "{name}"? Ipype oĩva (mapa, pizarra ha ñongatuha\'i) ohóta ñongatuha yvateguápe.',
  'folder.saveError': 'Ndaikatúi oñeñongatu ñongatuhakuéra.',

  // ---- Trash ----
  'trash.title': 'Yty ryru ({n})',  // {n}: number of documents
  'trash.deletedAt': 'oñembogue {date}',  // {date}: date and time, already formatted
  'trash.purge': 'Mboguete tapiarã',  // button: permanent deletion
  'trash.purgeConfirm': '¿Emboguete tapiarã? Ndaikatúi embojevy ko mba\'e.',

  // ---- Version history ----
  'history.title': 'Versión rembiasakue',  // button tooltip and panel title
  'history.hint': 'Peteĩ copia 2 min ñavo embosako\'i aja · 50 pahagua',
  'history.empty': 'Ndaipóri gueteri versión mboyvegua.',
  'history.entryOne': '{title} · 1 téma',  // version with a single topic
  'history.entryMany': '{title} · {n} téma',  // {n}: number of topics (0 or more than 1)
  'history.elementOne': '{title} · 1 elemento',  // version of a board with a single element
  'history.elementMany': '{title} · {n} elemento',  // {n}: number of elements of the board (0 or more than 1)
  'history.restoreConfirm': '¿Embojevy ko versión? (Ctrl+Z omboguevi)',
  'history.loadError': 'Ndaikatúi oñemyanyhẽ ko versión.',

  // ---- Export ----
  'export.title': 'Guerahauka',  // button tooltip
  'export.png': 'Ta\'ãnga (PNG)',
  'export.pdf': 'PDF (monguatia / ñongatu)',
  'export.svg': 'Vector (SVG)',
  'export.md': 'Moñe\'ẽrã (Markdown)',
  'export.error': 'Ndaikatúi ojeguerahauka: {error}',
  'export.fileFallback': 'mapa',  // exported file name when the title has no letters or digits

  // ---- Technical errors (inserted into {error} of other messages) ----
  'error.fileTooLarge': 'marandurenda tuichave 20 MB-gui',
  'error.invalidImage': 'ta\'ãnga ndoikóiva',

  // ---- Presentation ----
  'present.prev': 'Mboyvegua (←)',  // tooltip
  'present.next': 'Upeigua (→ térã Espacio)',  // tooltip
  'present.exit': 'Ñesẽ (Esc)',  // tooltip: leave the presentation

  // ---- Zoom (map and board) ----
  'zoom.out': 'Momichĩ',  // tooltip
  'zoom.in': 'Mbotuicha',  // tooltip
  'zoom.reset': 'Tuichakuete (100%)',  // tooltip of the button showing the current zoom
  'zoom.fit': 'Emoĩporã mba\'erechahápe',  // tooltip

  // ---- Map: toolbar above the selected topic (button tooltips) ----
  'map.toolbar.style': 'Sa\'y ha ysaja',
  'map.toolbar.text': 'Moñe\'ẽrã mbohekoha',
  'map.toolbar.image': 'Ta\'ãnga',
  'map.toolbar.icons': 'Ta\'ãngachu\'i',
  'map.toolbar.ai': 'Ejerure LLM-pe ko téma rehe',  // tooltip of the logo in the bar of a selected topic
  'map.toolbar.group': 'Emoheñói aty (Ctrl+G)',  // tooltip: with several topics selected, puts one border around them
  'map.toolbar.attachments': 'Moirũha',
  'map.toolbar.comments': 'Je\'erei (Alt+Shift+C)',
  'map.toolbar.delete': 'Mboguete (Del)',
  'map.connect': 'Embojoaju ambue téma ndive',  // tooltip and menu item: create a connection (arrow) to another topic
  'map.addChild': 'Embojuaju subtéma (Tab)',  // tooltip of the "+" button
  'map.addSibling': 'Embojuaju téma ykegua (Enter)',  // tooltip of the "+" button
  'map.hint.child': 'subtéma',  // short hint next to the Tab key: creates a child topic
  'map.hint.sibling': 'ykegua',  // short hint next to the Enter key: creates a sibling topic
  'map.outline': 'Esquema (Alt+Shift+O)',  // tooltip: view the map as an editable list
  'map.openError': 'Ndaikatúi oñembojuruja ko mapa: marandurenda ivaipyréva.',

  // ---- Map: topic menu ----
  'map.menu.child': 'Embojuaju subtéma',
  'map.menu.sibling': 'Embojuaju téma ykegua',
  'map.menu.collapse': 'Mokañy / hechauka',  // menu item and tooltip of the bullet in the outline
  'map.menu.focus': 'Ejesareko ko takãre',
  'map.menu.showBranchAs': 'Ehechauka takã kóicha',  // followed by the layout options
  'map.menu.copyBranch': 'Mbohasarã takã',
  'map.menu.cutBranch': 'Kytĩ takã',
  'map.menu.pasteBranch': 'Mboja takã',

  // ---- Map: layout ----
  'map.layout.title': 'Diseño',  // selector tooltip
  'map.layout.map': 'Mapa mental',  // mind map (branches on both sides)
  'map.layout.org': 'Organigrama',
  'map.layout.list': 'Tysýi',

  // ---- Map: focus mode ----
  'map.focus.label': 'Jesareko:',  // followed by the name of the focused branch
  'map.focus.exit': 'Jesarekógui ñesẽ',  // button

  // ---- Map: topic image ----
  'map.image.drop': 'Epoi ta\'ãnga ápe térã eikutu eiporavo hag̃ua',
  'map.image.formats': 'PNG, JPG, GIF térã WEBP · 20 MB peve',
  'map.image.remove': 'Eipe\'a ta\'ãnga',
  'map.icons.left': 'Asu',
  'map.icons.right': 'Akatúa',
  'map.icons.remove': 'Eipe\'a ta\'ãngachu\'i',
  'map.image.addError': 'Ndaikatúi oñembojuaju ta\'ãnga: {error}',

  // ---- Map: topic attachments ----
  'map.attach.title': 'Moirũha',  // panel title
  'map.attach.add': 'Embojuaju marandurenda',
  'map.attach.hint': 'Epoi ápe térã eikutu · 20 MB peve peteĩteĩ',
  'map.attach.remove': 'Eipe\'a moirũha',  // tooltip of the × button
  'map.attach.uploadError': 'Ndaikatúi ojehupi marandurenda: {error}',

  // ---- Map: topic comments ----
  'map.comment.placeholder': 'Embojuaju je\'erei',  // field placeholder
  'map.comment.send': 'Mondo (Enter)',  // tooltip
  'map.comment.delete': 'Emboguete je\'erei',  // tooltip of the × button

  // ---- Map: topic text style ----
  'map.text.bold': 'Negrita (Ctrl+B)',  // tooltip
  'map.text.italic': 'Cursiva (Ctrl+I)',  // tooltip
  'map.text.size': 'Tuichakue',
  'map.text.small': 'Michĩ',
  'map.text.medium': 'Mbytegua',
  'map.text.large': 'Tuicha',
  'map.text.color': 'Moñe\'ẽrã sa\'y',

  // ---- Map: topic link ----
  'map.url.placeholder': 'URL (https://…)',  // field placeholder: web address
  'map.url.invalid': 'Eiporu URL http:// térã https://',
  'map.url.remove': 'Eipe\'a juajuha',

  // ---- Map: "Color and shape" panel ----
  'map.style.tabShape': 'Ysaja',  // tab
  'map.style.tabBorder': 'Tembe\'y',  // tab
  'map.style.tabLine': 'Línea',  // tab: the line connecting the topic to its parent
  'map.style.themeColors': 'Téma sa\'y',
  'map.style.customColors': 'Sa\'y mboavapyre',
  'map.style.pickColor': 'Eiporavo sa\'y',  // tooltip of the "+" button
  'map.style.auto': 'Ijeheguíva',  // swatch tooltip: automatic color (the branch's color)
  'map.style.noFill': 'Myenyhẽ\'ỹre',  // swatch tooltip
  'map.style.boundary': 'Ehechauka contorno-ramo',  // on/off switch: dashed area around the branch
  'map.style.borderColor': 'Tembe\'y sa\'y',
  'map.style.lineColor': 'Línea sa\'y (téma yvategua peve)',
  'map.style.width': 'Anambusukue',  // of the border or the line
  'map.style.thin': 'Po\'i',
  'map.style.medium': 'Mbytegua',
  'map.style.thick': 'Anambusu',
  'map.style.style': 'Mbohekoha',  // of the border or the line: solid, dashed, dotted
  'map.style.solid': 'Sólido',
  'map.style.dashed': 'Discontinuo',
  'map.style.dotted': 'Punteado',

  // ---- Map: topic shape (tooltips) ----
  'map.shape.underline': 'Haiguy',  // just an underline, no box
  'map.shape.rect': 'Rectángulo',
  'map.shape.rounded': 'Redondeado',
  'map.shape.pill': 'Elipse',
  'map.shape.cloud': 'Arai',

  // ---- Map: connections between topics (free arrows) ----
  'map.link.color': 'Sa\'y',  // tooltip
  'map.link.startMarker': 'Hu\'y ñepyrũme',  // tooltip: marker at the start of the connection
  'map.link.endMarker': 'Hu\'y pahápe',  // tooltip: marker at the end of the connection
  'map.link.swap': 'Embojere hu\'y',  // tooltip
  'map.link.addLabel': 'Embojuaju teramoĩ',  // menu item
  'map.link.delete': 'Emboguete joaju',  // menu item
  'map.link.labelPrompt': 'Joaju teramoĩ',  // prompt
  'map.group.name': 'Aty réra',  // tooltip: bar of the selected group
  'map.group.delete': 'Mboguete contorno (témakuéra opyta)',  // tooltip: bar of the selected group
  'map.group.namePrompt': 'Aty réra',  // prompt
  'map.link.exitTop': 'Osẽ yvate rupi',  // tooltip: side of the topic the connection leaves from
  'map.link.exitRight': 'Osẽ akatúa rupi',
  'map.link.exitBottom': 'Osẽ iguy rupi',
  'map.link.exitLeft': 'Osẽ asu rupi',

  // ---- Board: tools (tooltips; shortcut keys in parentheses) ----
  'board.tool.hand': 'Po (H térã Espacio)',
  'board.tool.select': 'Jeporavo (V térã 1)',
  'board.tool.rectangle': 'Rectángulo (R térã 2)',
  'board.tool.diamond': 'Rombo (D térã 3)',
  'board.tool.ellipse': 'Elipse (O térã 4)',
  'board.tool.arrow': 'Hu\'y (A térã 5)',
  'board.tool.line': 'Línea (L térã 6)',
  'board.tool.freedraw': 'Moha\'ãnga (P térã 7)',
  'board.tool.text': 'Moñe\'ẽrã (T térã 8)',
  'board.tool.note': 'Nota adhesiva (N)',
  'board.tool.eraser': 'Mbogueha (E térã 0)',
  'board.tool.more': 'Tembiporuve',
  'board.tool.image': 'Embojuaju ta\'ãnga',  // menu item
  'board.tool.bucket': 'Mbosa\'yha',  // menu item
  'board.tool.lasso': 'Jeporavo lazo rupive',  // menu item
  'board.tool.laser': 'Puntero láser',  // menu item

  // ---- Board: style panel ----
  'board.props.stroke': 'Trazo',  // stroke color
  'board.props.background': 'Tugua',  // background color
  'board.props.noBackground': 'Tugua\'ỹre',  // tooltip of the transparent swatch
  'board.props.fill': 'Myenyhẽ',
  'board.props.fillHachure': 'Tramado',
  'board.props.fillSolid': 'Sólido',
  'board.props.width': 'Trazo anambusukue',  // of the stroke
  'board.props.widthThin': 'Po\'i',
  'board.props.widthMedium': 'Anambusu',
  'board.props.widthThick': 'Anambusuve',
  'board.props.strokeStyle': 'Trazo mbohekoha',
  'board.props.strokeSolid': 'Sólido',
  'board.props.strokeDashed': 'Discontinuo',
  'board.props.strokeDotted': 'Punteado',
  'board.props.roughness': 'Irregularidad',  // how "hand-drawn" the stroke looks
  'board.props.roughArchitect': 'Arquitecto',  // straight, precise stroke
  'board.props.roughArtist': 'Artista',  // slightly irregular
  'board.props.roughCartoonist': 'Caricaturista',  // very irregular
  'board.props.fontFamily': 'Taity',
  'board.props.fontHand': 'Pópe haipyre',
  'board.props.fontNormal': 'Normal',
  'board.props.fontCode': 'Código',  // monospaced font
  'board.props.fontSize': 'Taity tuichakue',
  'board.props.sizeS': 'S',  // abbreviation of "small" (button label)
  'board.props.sizeM': 'M',  // abbreviation of "medium"
  'board.props.sizeL': 'L',  // abbreviation of "large"
  'board.props.sizeXL': 'XL',  // abbreviation of "extra large"
  'board.props.textAlign': 'Moñe\'ẽrã alineación',
  'board.props.alignLeft': 'Asu',
  'board.props.alignCenter': 'Mbyte',
  'board.props.alignRight': 'Akatúa',
  'board.props.opacity': 'Pytũngy',
  'board.props.layers': 'Ñuãha',  // stacking order
  'board.props.toBack': 'Emondo tapykuépe',
  'board.props.backward': 'Emondo tapykue gotyo',
  'board.props.forward': 'Eru tenonde gotyo',
  'board.props.toFront': 'Eru tenondépe',
  'board.props.align': 'Alineación',  // with two or more elements selected
  'board.props.alignH': 'Mbytépe horizontal',  // tooltip: the elements get the same vertical axis
  'board.props.alignV': 'Mbytépe vertical',  // tooltip: the elements get the same horizontal axis
  'board.props.actions': 'Tembiapo',
  'board.props.link': 'Juajuha (Ctrl+K)',  // tooltip

  // ---- Board: bottom bar and messages ----
  'board.zoomOut': 'Momichĩ (Ctrl −)',  // tooltip
  'board.zoomIn': 'Mbotuicha (Ctrl +)',  // tooltip
  'board.openError': 'Ndaikatúi oñembojuruja ko pizarra: marandurenda ivaipyréva.',
  'board.image.insertError': 'Ndaikatúi oñembojuaju ta\'ãnga: {error}',
  'board.link.prompt': 'Juajuha URL (eheja nandi eipe\'a hag̃ua)',  // prompt
  'board.link.invalid': 'Eiporu URL http térã https.',

  // ---- Board: shortcuts help (the …Keys keys are the key column) ----
  'board.help.button': 'Mbopya\'eha (?)',  // button tooltip
  'board.help.title': 'Pizarra mbopya\'eha',
  'board.help.panKeys': 'H / Espacio',
  'board.help.pan': 'Emongu\'e pizarra',
  'board.help.selectKeys': 'V térã 1',
  'board.help.select': 'Jeporavo',
  'board.help.rectangleKeys': 'R térã 2',
  'board.help.rectangle': 'Rectángulo',
  'board.help.diamondKeys': 'D térã 3',
  'board.help.diamond': 'Rombo',
  'board.help.ellipseKeys': 'O térã 4',
  'board.help.ellipse': 'Elipse',
  'board.help.arrowKeys': 'A térã 5',
  'board.help.arrow': 'Hu\'y',
  'board.help.lineKeys': 'L térã 6',
  'board.help.line': 'Línea',
  'board.help.freedrawKeys': 'P térã 7',
  'board.help.freedraw': 'Moha\'ãnga',
  'board.help.image': 'Embojuaju ta\'ãnga (térã emboja Ctrl+V rupive, térã embosyryry marandurenda pizarrápe)',
  'board.help.laser': 'Puntero láser: hapykuere okañy ha\'eñorei (noñeñongatúi)',
  'board.help.lasso': 'Jeporavo lazo rupive: contorno libre (Shift ombojuaju jeporavópe)',
  'board.help.bucket': 'Mbosa\'yha: ombosa\'y ysaja rugua (térã línea/moñe\'ẽrã sa\'y)',
  'board.help.textKeys': 'T térã 8',
  'board.help.text': 'Moñe\'ẽrã (térã eikutu mokõi jey); Enter omoĩ línea pyahu, Esc térã eikutu okápe omohu\'ã',
  'board.help.note': 'Nota adhesiva: eikutu emoheñói hag̃ua ha eñepyrũ ehai; moñe\'ẽrã opyta ipype',
  'board.help.eraserKeys': 'E térã 0',
  'board.help.eraser': 'Mbogueha',
  'board.help.undoRedo': 'Mboguevi / japojey',
  'board.help.duplicate': 'Mbojoyvy',
  'board.help.clipboard': 'Mbohasarã / kytĩ / mboja (avei tendayke pa\'ũme ha ambue tembiporu\'i ndive)',
  'board.help.selectAll': 'Poravopa',
  'board.help.link': 'Juajuha mba\'eporúpe (eikutu ta\'ãngachu\'i embojuruja hag̃ua)',
  'board.help.delete': 'Mboguete',
  'board.help.nudgeKeys': 'Tairenda hu\'ykuéra',  // the keyboard arrow keys
  'board.help.nudge': 'Mongu\'e 1 px (Shift: 10)',
  'board.help.layerStep': 'Eru tenonde gotyo / emondo tapykue gotyo',
  'board.help.layerEnds': 'Eru tenondépe / emondo tapykuépe',
  'board.help.zoomKeys': 'Ctrl+rueda, Ctrl ±',  // wheel = the mouse wheel
  'board.help.zoom': 'Zoom',

  // ---- Login page ----
  'login.title': 'Jeike · Brainstorm',  // tab title; "Brainstorm" is the app name, not translated
  'login.user': 'Poruhára réra',  // field label
  'login.password': 'Ñe\'ẽñemi',  // field label
  'login.submit': 'Eike',  // button
  'login.wrongCredentials': 'Poruhára réra térã ñe\'ẽñemi hendape\'ỹva.',
  'login.tooManyAttempts': 'Hetaiterei ñeha\'ã ndoikóiva. Eha\'ã jey ndahetái aravo\'i rire.',
  'login.failed': 'Ndaikatúi ojeike (HTTP {status}).',
  'login.noConnection': 'Ndaikatúi ojeike mohendahavusúpe.',
  'topbar.skills': 'Skills',
  'list.newSkill': 'Skill pyahu',
  'list.noSkills': 'Ndaipóri gueteri skill.',
  'doc.untitledSkill': 'Skill hera\'ỹva',
  'doc.trashConfirmSkill': '¿Emondo skill "{title}" yty ryrúpe?',
  'list.createSkillError': 'Ndaikatúi oñemoheñói skill.',
  'skill.template': '# {title}\n\n## Araka\'épa ojeporu\n\n## Instrucciones\n',
  'skill.edit': 'Mbosako\'i',
  'skill.split': 'Mboja\'o',
  'skill.preview': 'Jehecha ypy',
  'skill.saveVersion': 'Ñongatu versión',
  'skill.versions': 'Versionkuéra',
  'skill.versionLabelPrompt': 'Versión réra (eipotárõ):',
  'skill.versionSaved': 'Versión oñeñongatúma',
  'skill.versionError': 'Ndaikatúi oñeñongatu versión.',
  'skill.compare': 'Mbojoja',
  'skill.closeCompare': 'Emboty ñembojoja',
  'skill.restoreConfirm': '¿Embojevy ko versión? Moñe\'ẽrã ag̃agua opyta ñongatupyre tembiasakuépe.',
  'skill.diffTooLarge': 'Moñe\'ẽrã tuichaiterei oñembojoja hag̃ua.',
  'skill.chars': '{n} tai',
  'skill.addTag': 'Embojuaju teramoĩ',
  'skill.removeTag': 'Eipe\'a teramoĩ {tag}',
  'skill.noVersions': 'Ndaipóri gueteri versión.',
  'skill.copy': 'Mbohasarã',  // button: copies the Markdown of the skill
  'skill.copied': 'Markdown oñembohasáma',  // shown on the Copy button for a moment
  'skill.download': 'Mboguejy .md',  // link: downloads the skill as a .md file
  'topbar.notes': 'Nota',  // top menu and title of the wall of notes
  'list.newNote': 'Nota pyahu',
  'list.createNoteError': 'Ndaikatúi oñemoheñói nota.',
  'doc.trashConfirmNote': 'Emongu\'e nota "{title}" yty rendápe?',
  'notes.search': 'Eheka notakuérape',
  'notes.pinned': 'Oñemohendáva',
  'notes.others': 'Ambuéva',
  'notes.empty': 'Ndaipóri gueteri nota. Emoheñói peteĩha.',
  'notes.noResults': 'Ndojejuhúi nota.',
  'notes.allTags': 'Opavave',
  'notes.moreItems': '+ {n} mba\'e',  // on a card: items of the list that do not fit
  'note.title': 'Téra',
  'note.text': 'Ehai peteĩ nota…',
  'note.item': 'Tysýi mba\'e',
  'note.removeItem': 'Eipe\'a mba\'e',
  'note.pin': 'Emohenda nota',
  'note.unpin': 'Eipe\'a nota ñemohenda',
  'note.color': 'Sa\'y',
  'note.noColor': 'Sa\'y\'ỹre',
  'note.remind': 'Mandu\'arã',
  'note.remind.today': 'Ko árape, ka\'aruve',
  'note.remind.tomorrow': 'Ko\'ẽrõ',
  'note.remind.nextWeek': 'Arapokõindy oúvape',
  'note.remind.pick': 'Eiporavo ára ha aravo',
  'note.remind.set': 'Emoĩ',
  'note.remind.remove': 'Eipe\'a mandu\'arã',
  'note.remind.hint': 'Marandu ojehechauka Brainstorm ojepe\'a aja kundahárape.',  // under the reminder choices
  'note.remind.toast': 'Mandu\'arã: {title}',  // notice shown when a reminder comes due
  'note.remind.open': 'Eipe\'a',
  'note.image': 'Ta\'ãnga',
  'note.removeImage': 'Eipe\'a ta\'ãnga',
  'note.imageError': 'Ndaikatúi oñemondo ta\'ãnga: {error}',  // the image could not be uploaded
  'note.toList': 'Ehechauka kuatiarogue jeporavorã',  // button: turns the text into a list of items to tick
  'note.toText': 'Emokañy kuatiarogue jeporavorã',  // button: turns the list back into text
  'ai.title': 'Ejerure LLM-pe',  // title of the request to the LLM and tooltip of the floating logo that opens it
  'ai.using': 'Ojeporu {llm}',  // the default LLM and its model, shown in the request
  'ai.skillPlaceholder': 'Mba\'épa remoheñóise térã remoambuese ko skill-pe?',  // empty request box, on a skill
  'ai.skillHint': 'Markdown tuichakue oho jerure ndive. Ñembohovái omyengovia moñe\'ẽrã; upe mboyvegua opyta versión rembiasakuépe.',  // what is sent and what happens to the text, on a skill
  'ai.send': 'Mondo',  // button
  'ai.cancel': 'Heja',  // button
  'ai.working': 'Oñemba\'apo hína…',  // beside the spinner, while the LLM answers
  'ai.done': 'LLM ombopyahu moñe\'ẽrã',  // status after the answer became the text
  'ai.usage': 'Jeike: {input} token · Ñesẽ: {output} token',  // what the last request to the LLM cost, shown beside the floating logo
  'ai.cleaned': '{n} tai kañymby oñeguenohẽ ñembohováigui',  // beside the cost: control, bidirectional or invisible characters the server took out of the answer
  'ai.boardPlaceholder': 'Mba\'épa rembosako\'ise térã remoambuese ko pizarra-pe?',  // empty request box, on a board
  'ai.boardHint': 'Peteĩ ñemombyky umi ysaja rehegua (tenda, tuichakue ha moñe\'ẽrã) oho jerure ndive; ta\'ãnga ndohói. LLM ikatu omoheñói, omoambue ha ombogue ysaja. Ctrl+Z ombojevy.',  // what is sent and what the LLM may do, on a board
  'ai.boardConfirm': 'Ñembohovái omoambue {changed} ha ombogue {deleted} ysaja oĩmava. Ejapóta?',  // asked before applying an answer that touches existing shapes
  'ai.declined': 'Ndojejapói mba\'eve.',  // the person refused the question asked before applying (board or map)
  'ai.boardDone': 'Ysaja: {added} oñemoheñói, {changed} oñemoambue, {deleted} oñembogue',  // beside the logo: what the answer did to the board
  'ai.boardNamed': 'Pizarra réra: {title}',  // beside the logo: an untitled board took the title of the drawing
  'ai.mapPlaceholder': 'Mba\'épa remoheñóise térã remoambuese ko mapa-pe?',  // empty request box, on a map
  'ai.mapHint': 'Umi téma moñe\'ẽrã oho jerure ndive; ta\'ãnga, marandurenda, comentario ha enlace ndohói. LLM ikatu omoheñói, omoambue, omongu\'e ha ombogue téma. Ctrl+Z ombojevy.',  // what is sent and what the LLM may do, on a map
  'ai.mapConfirm': 'Ñembohovái omoambue {changed} ha ombogue {deleted} téma oĩmava. Ejapóta?',  // asked before applying an answer that touches existing topics
  'ai.mapDone': 'Téma: {added} oñemoheñói, {changed} oñemoambue, {deleted} oñembogue',  // beside the logo: what the answer did to the map
  'ai.nodePlaceholder': 'Mba\'épa rejapose ko téma rehe?',  // empty request box, asked about one topic
  'ai.nodeHint': 'Jerure ovale "{topic}" ha iguýpe oĩvape g̃uarã añoite. Oho hendive ko takã moñe\'ẽrã ha umi título yvategua; ta\'ãnga, marandurenda, comentario ha enlace ndohói. Ctrl+Z ombojevy.',  // what is sent and what may change when the request is about one topic; {topic}: its text
  'ai.rejected': '{n} tembiapo ndoikóiva oñemombo',  // beside the logo: operations of the answer the server refused
  'ai.noDrawing': 'Ñembohovái ndoguerúi ta\'ãnga oikóva. Noñemoambuéi mba\'eve.',  // error: the answer had no usable drawing operation
  'ai.busy': 'Oĩma peteĩ jerure LLM-pe oikóva. Eha\'arõ opa peve.',  // error: the server handles one request to the LLM at a time
  'ai.notConfigured': 'Ndaipóri LLM ypygua oñemboheko\'akue.',  // no LLM marked as default in the settings
  'ai.noModel': 'Emoĩ ko LLM modelo "{settings}"-pe.',  // {settings}: label of the Configure LLM menu item
  'ai.refused': 'LLM ombotove jerure.',  // error
  'ai.truncated': 'Ñembohovái oguahẽ oñekytĩ. Moñe\'ẽrã noñemoambuéi.',  // error: the answer hit the size limit
  'ai.network': 'Ndaikatúi oñeñe\'ẽ LLM ndive.',  // error: no connection or timeout
  'ai.error': 'LLM ome\'ẽ peteĩ jejavy: {detail}',  // error reported by the provider
  'topbar.settings': 'Ñemboheko',
  'topbar.settingsLlm': 'LLM ñemboheko',
  'topbar.settingsBackup': 'Ñongatujey ñemboheko (Object Storage)',
  'settings.llm.title': 'LLM ñemboheko',
  'settings.llm.hint': 'API clave oiporúva umi pytyvõhára mapa, pizarra ha skill pegua, ohenóiva LLM ypygua. Oñeñongatu mohendahavusúpe añoite: oñeñongatu rire, ojehechauka tai pahagua añoite, ha araka\'eve ndoikéi ñongatujeýpe.',
  'settings.llm.custom': 'Mboavapyre (ojokupytýva OpenAI ndive)',
  'settings.llm.key': 'API clave',
  'settings.llm.keyPlaceholder': 'Emboja clave',
  'settings.llm.model': 'Modelo ypygua',
  'settings.llm.modelPlaceholder': 'Eipotárõ',
  'settings.llm.baseUrl': 'URL base (http:// térã https://)',
  'settings.llm.configured': 'Clave ñongatupyre',
  'settings.llm.notConfigured': 'Ndaipóri clave',
  'settings.llm.removeConfirm': '¿Eipe\'a {name} clave?',
  'settings.llm.removed': 'Clave oñembogue.',
  'settings.llm.default': 'Ypygua',
  'settings.llm.defaultNeedsKey': 'Eñongatu peteĩ clave eiporavo mboyve ijypykuévaramo',
  'settings.llm.defaultSaved': '{name} ha\'e ko\'ág̃a LLM ypygua.',
  'settings.secretSaved': 'Ñongatupyre ({hint}) — eheja nandi ani hag̃ua emoambue',
  'settings.saved': 'Ñongatupyre.',
  'settings.remove': 'Mboguete',
  'settings.error': 'Jejavy: {detail}',
  'settings.keyRequired': 'Ehai jey pe clave: oñeñongatu dirección tuja peg̃uarã ha noñemondói dirección pyahúpe.',  // a new address for a provider or for the backup, sent without its key
  'settings.busy': 'Oikóma hína peteĩ ñongatujey térã ñembojevy.',
  'settings.backup.title': 'Ñongatujey (backup) Object Storage-pe',
  'settings.backup.hint': 'Ñongatujey (backup) ijeheguíva Wasabi-pe (térã ambue servicio ojokupytýva S3 ndive): mapa, pizarra, skill ha moirũha peteĩ marandurenda .tar.gz-pe añoite. API clave ha Object Storage clave ndoikéi.',
  'settings.backup.region': 'Wasabi región',
  'settings.backup.regionPlaceholder': 'techapyrã: eu-central-2',
  'settings.backup.endpoint': 'Endpoint (https://)',
  'settings.backup.bucket': 'Bucket',
  'settings.backup.prefix': 'Prefijo (ñongatuha bucket-pe)',
  'settings.backup.accessKey': 'Access key',
  'settings.backup.secretKey': 'Secret key',
  'settings.backup.secretPlaceholder': 'Emboja secret key',
  'settings.backup.interval': 'Frecuencia',
  'settings.backup.every6h': '6 aravo ñavo',
  'settings.backup.every12h': '12 aravo ñavo',
  'settings.backup.every24h': 'Ára ñavo',
  'settings.backup.every7d': 'Arapokõindy ñavo',
  'settings.backup.keep': 'Mboy ñongatujey opytáta',
  'settings.backup.enabled': 'Ñongatujey ijeheguíva hendýva (oĩrõ ñemoambue añoite)',
  'settings.backup.saved': 'Ñemboheko ñongatupyre.',
  'settings.backup.invalid': 'Ehechajey umi kora: endpoint oñepyrũva\'erã https:// reheve ha bucket oiporukuaa taimichĩ, papapy, kyta ha guion añoite.',
  'settings.backup.status': 'Tekotee',
  'settings.backup.run': 'Eñongatujey ko\'ág̃a',
  'settings.backup.running': 'Ñeñongatujey oikóva…',
  'settings.backup.notConfigured': 'Emyenyhẽ endpoint, bucket ha mokõive clave, ha upéi eñongatu, eiporu hag̃ua ñongatujey.',
  'settings.backup.never': 'Ndaipóri gueteri ñongatujey.',
  'settings.backup.lastSuccess': 'Ñongatujey ramovéva: {when}',
  'settings.backup.lastError': 'Jejavy ramovéva ({when}): {error}',
  'settings.backup.list': 'Ñongatujey bucket-pe',
  'settings.backup.loading': 'Henyhẽhína…',
  'settings.backup.empty': 'Ndaipóri gueteri ñongatujey bucket-pe.',
  'settings.backup.restoreConfirm': '¿Embojevy ñongatujey {when} pegua?\n\nKóva omyengoviáta opaite mapa, pizarra ha skill ag̃agua. Ñepyrũrã oñeñongatujey opa mba\'e ag̃agua.',
  'settings.backup.restoring': 'Oñembojevyhína… (ñepyrũrã oñeñongatujey opa mba\'e ag̃agua)',
};
