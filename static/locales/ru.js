// UI strings in Russian, translated from the base dictionary (pt-BR).
// Keys: area.meaning. {name} is replaced at runtime and must appear unchanged in the translation.
// Key names (Ctrl, Shift, Alt, Tab, Esc, Del, Delete, Enter) are not translated.
export default {
  // ---- Common (same text in several places) ----
  'common.undo': 'Отменить (Ctrl+Z)',  // button tooltip
  'common.redo': 'Повторить (Ctrl+Shift+Z)',  // button tooltip
  'footer.rights': 'Kikuchi Software - лицензия MIT - 2026',  // foot of the list, the settings and the login page
  'common.close': 'Закрыть',  // tooltip of the × button
  'common.save': 'Сохранить',  // button
  'common.delete': 'Удалить',  // button (folder, document, topic, board element)
  'common.duplicate': 'Дублировать',  // button / menu item
  'common.move': 'Переместить',  // button: opens the "Move to" menu
  'common.rename': 'Переименовать',  // button
  'common.restore': 'Восстановить',  // button (trash and version history)
  'common.moreOptions': 'Другие действия',  // tooltip of the "…" button
  'common.link': 'Ссылка',  // web address attached to a topic or element
  'common.clickToRename': 'Нажмите, чтобы переименовать',  // tooltip on the document or folder title
  'common.imageTypeError': 'Выберите изображение в формате PNG, JPG, GIF или WEBP.',
  'key.space': 'Пробел',  // name of the Space bar key

  // ---- Language selector ----
  'lang.select': 'Язык',  // tooltip and accessible label of the selector

  // ---- Top bar ----
  'topbar.docOptions': 'Действия с документом',  // tooltip of the "…" button next to the title (also used for boards)
  'topbar.back': 'Назад',  // Back of an open document (button in the skill bar; tooltip of the arrow in the top bar): goes to the list of documents of the same type
  'topbar.present': 'Презентация',  // tooltip: presentation mode
  'topbar.logout': 'Выйти',  // tooltip: end the session
  'topbar.maps': 'Карты',
  'topbar.boards': 'Доски',

  // ---- Autosave status (text at the top) ----
  'status.saved': 'Сохранено',
  'status.saving': 'Сохранение…',
  'status.conflict': 'Документ изменён в другой вкладке — перезагрузите страницу',
  'status.trashed': 'Документ перемещён в корзину в другой вкладке',
  'status.saveError': 'Не удалось сохранить — пробуем ещё раз',

  // ---- Documents (mind map or board) ----
  'doc.centralTopic': 'Центральная тема',  // text of the central topic of a new map
  'doc.untitledBoard': 'Доска без названия',  // title of a new board
  'doc.untitled': '(без названия)',  // shown in the list for a document without a title
  'doc.copySuffix': ' (копия)',  // appended to the title when duplicating; keep the leading space
  'doc.moveToTrash': 'Переместить в корзину',  // menu item
  'doc.trashConfirmMap': 'Удалить карту «{title}»? Она попадёт в корзину, откуда её можно восстановить.',
  'doc.trashConfirmBoard': 'Удалить доску «{title}»? Она попадёт в корзину, откуда её можно восстановить.',
  'doc.unsavedLeaveConfirm': 'В документе есть несохранённые изменения (сохранить не удалось). Всё равно уйти и потерять их?',
  'doc.duplicateError': 'Не удалось создать копию документа.',  // also used for boards

  // ---- Document list (home page) ----
  'list.root': 'Мои документы',  // page title and name of the root folder (breadcrumb and "Move to" menu)
  'list.new': 'Создать',  // green button of a folder: opens the choice of what to create
  'list.newFolder': 'Новая папка',  // button
  'list.newBoard': 'Новая доска',  // button
  'list.newMap': 'Новая карта',  // button
  'list.searchPlaceholder': 'Поиск по названию',  // placeholder of the search field
  'list.filterType': 'Тип документа',  // tooltip of the selector that filters the list by type of document
  'list.allTypes': 'Все типы',  // first option of that selector: no filter
  'list.sortBy': 'Сортировка',  // tooltip of the sort selector
  'list.sortRecent': 'Недавно изменённые',
  'list.sortOldest': 'Давно изменённые',
  'list.sortAz': 'Название (А–Я)',
  'list.sortZa': 'Название (Я–А)',
  'list.empty': 'Карт пока нет. Создайте первую.',
  'list.noMaps': 'Карт пока нет.',
  'list.noBoards': 'Досок пока нет.',
  'list.emptyFolder': 'Эта папка пуста.',
  'list.searchNoResults': 'По запросу «{query}» ничего не найдено.',
  'list.createMapError': 'Не удалось создать карту.',
  'list.createBoardError': 'Не удалось создать доску.',

  // ---- Folders ----
  'folder.moveTo': 'Переместить в',  // title of the menu listing the destination folders
  'folder.newPrompt': 'Название новой папки',  // prompt when creating
  'folder.renamePrompt': 'Название папки',  // prompt when renaming
  'folder.deleteConfirm': 'Удалить папку «{name}»? Её содержимое (карты, доски и вложенные папки) переместится в родительскую папку.',
  'folder.saveError': 'Не удалось сохранить папки.',

  // ---- Trash ----
  'trash.title': 'Корзина ({n})',  // {n}: number of documents
  'trash.deletedAt': 'удалено {date}',  // {date}: date and time, already formatted
  'trash.purge': 'Удалить навсегда',  // button: permanent deletion
  'trash.purgeConfirm': 'Удалить навсегда? Это действие нельзя отменить.',

  // ---- Version history ----
  'history.title': 'История версий',  // button tooltip and panel title
  'history.hint': 'Копия каждые 2 мин редактирования · последние 50',
  'history.empty': 'Предыдущих версий пока нет.',
  'history.entryOne': '{title} · тем: 1',  // version with a single topic
  'history.entryMany': '{title} · тем: {n}',  // {n}: number of topics (0 or more than 1)
  'history.elementOne': '{title} · элементов: 1',  // version of a board with a single element
  'history.elementMany': '{title} · элементов: {n}',  // {n}: number of elements of the board (0 or more than 1)
  'history.restoreConfirm': 'Восстановить эту версию? (Ctrl+Z — отменить)',
  'history.loadError': 'Не удалось загрузить эту версию.',

  // ---- Export ----
  'export.title': 'Экспорт',  // button tooltip
  'export.png': 'Изображение (PNG)',
  'export.pdf': 'PDF (печать / сохранение)',
  'export.svg': 'Вектор (SVG)',
  'export.md': 'Текст (Markdown)',
  'export.error': 'Не удалось экспортировать: {error}',
  'export.fileFallback': 'карта',  // exported file name when the title has no letters or digits

  // ---- Technical errors (inserted into {error} of other messages) ----
  'error.fileTooLarge': 'файл больше 20 МБ',
  'error.invalidImage': 'некорректное изображение',

  // ---- Presentation ----
  'present.prev': 'Назад (←)',  // tooltip
  'present.next': 'Далее (→ или Пробел)',  // tooltip
  'present.exit': 'Выйти (Esc)',  // tooltip: leave the presentation

  // ---- Zoom (map and board) ----
  'zoom.out': 'Уменьшить',  // tooltip
  'zoom.in': 'Увеличить',  // tooltip
  'zoom.reset': 'Сбросить масштаб (100%)',  // tooltip of the button showing the current zoom
  'zoom.fit': 'Вписать в окно',  // tooltip

  // ---- Map: toolbar above the selected topic (button tooltips) ----
  'map.toolbar.style': 'Цвет и форма',
  'map.toolbar.text': 'Стиль текста',
  'map.toolbar.image': 'Изображение',
  'map.toolbar.icons': 'Значки',
  'map.toolbar.ai': 'Спросить LLM об этой теме',  // tooltip of the logo in the bar of a selected topic
  'map.toolbar.group': 'Объединить в группу (Ctrl+G)',  // tooltip: with several topics selected, puts one border around them
  'map.toolbar.attachments': 'Вложения',
  'map.toolbar.comments': 'Комментарии (Alt+Shift+C)',
  'map.toolbar.delete': 'Удалить (Del)',
  'map.connect': 'Связать с другой темой',  // tooltip and menu item: create a connection (arrow) to another topic
  'map.addChild': 'Добавить подтему (Tab)',  // tooltip of the "+" button
  'map.addSibling': 'Добавить соседнюю тему (Enter)',  // tooltip of the "+" button
  'map.hint.child': 'подтема',  // short hint next to the Tab key: creates a child topic
  'map.hint.sibling': 'соседняя тема',  // short hint next to the Enter key: creates a sibling topic
  'map.outline': 'Структура (Alt+Shift+O)',  // tooltip: view the map as an editable list
  'map.openError': 'Не удалось открыть карту: её файл повреждён.',

  // ---- Map: topic menu ----
  'map.menu.child': 'Добавить подтему',
  'map.menu.sibling': 'Добавить соседнюю тему',
  'map.menu.collapse': 'Свернуть / развернуть',  // menu item and tooltip of the bullet in the outline
  'map.menu.focus': 'Фокус на этой ветке',
  'map.menu.showBranchAs': 'Показать ветку как',  // followed by the layout options
  'map.menu.copyBranch': 'Копировать ветку',
  'map.menu.cutBranch': 'Вырезать ветку',
  'map.menu.pasteBranch': 'Вставить ветку',

  // ---- Map: layout ----
  'map.layout.title': 'Макет',  // selector tooltip
  'map.layout.map': 'Карта',  // mind map (branches on both sides)
  'map.layout.org': 'Оргсхема',
  'map.layout.list': 'Список',

  // ---- Map: focus mode ----
  'map.focus.label': 'Фокус:',  // followed by the name of the focused branch
  'map.focus.exit': 'Выйти из фокуса',  // button

  // ---- Map: topic image ----
  'map.image.drop': 'Перетащите изображение сюда или нажмите, чтобы выбрать',
  'map.image.formats': 'PNG, JPG, GIF или WEBP · до 20 МБ',
  'map.image.remove': 'Удалить изображение',
  'map.icons.left': 'Слева',
  'map.icons.right': 'Справа',
  'map.icons.remove': 'Удалить значки',
  'map.image.addError': 'Не удалось добавить изображение: {error}',

  // ---- Map: topic attachments ----
  'map.attach.title': 'Вложения',  // panel title
  'map.attach.add': 'Добавить файлы',
  'map.attach.hint': 'Перетащите сюда или нажмите · до 20 МБ каждый',
  'map.attach.remove': 'Удалить вложение',  // tooltip of the × button
  'map.attach.uploadError': 'Не удалось загрузить файл: {error}',

  // ---- Map: topic comments ----
  'map.comment.placeholder': 'Добавить комментарий',  // field placeholder
  'map.comment.send': 'Отправить (Enter)',  // tooltip
  'map.comment.delete': 'Удалить комментарий',  // tooltip of the × button

  // ---- Map: topic text style ----
  'map.text.bold': 'Полужирный (Ctrl+B)',  // tooltip
  'map.text.italic': 'Курсив (Ctrl+I)',  // tooltip
  'map.text.size': 'Размер',
  'map.text.small': 'Мелкий',
  'map.text.medium': 'Средний',
  'map.text.large': 'Крупный',
  'map.text.color': 'Цвет текста',

  // ---- Map: topic link ----
  'map.url.placeholder': 'URL (https://…)',  // field placeholder: web address
  'map.url.invalid': 'Адрес должен начинаться с http:// или https://',
  'map.url.remove': 'Удалить ссылку',

  // ---- Map: "Color and shape" panel ----
  'map.style.tabShape': 'Форма',  // tab
  'map.style.tabBorder': 'Граница',  // tab
  'map.style.tabLine': 'Линия',  // tab: the line connecting the topic to its parent
  'map.style.themeColors': 'Стандартные цвета',
  'map.style.customColors': 'Свои цвета',
  'map.style.pickColor': 'Выбрать цвет',  // tooltip of the "+" button
  'map.style.auto': 'Автоматически',  // swatch tooltip: automatic color (the branch's color)
  'map.style.noFill': 'Без заливки',  // swatch tooltip
  'map.style.boundary': 'Обвести ветку контуром',  // on/off switch: dashed area around the branch
  'map.style.borderColor': 'Цвет границы',
  'map.style.lineColor': 'Цвет линии (к родительской теме)',
  'map.style.width': 'Толщина',  // of the border or the line
  'map.style.thin': 'Тонкая',
  'map.style.medium': 'Средняя',
  'map.style.thick': 'Толстая',
  'map.style.style': 'Стиль',  // of the border or the line: solid, dashed, dotted
  'map.style.solid': 'Сплошная',
  'map.style.dashed': 'Пунктирная',
  'map.style.dotted': 'Точечная',

  // ---- Map: topic shape (tooltips) ----
  'map.shape.underline': 'Подчёркивание',  // just an underline, no box
  'map.shape.rect': 'Прямоугольник',
  'map.shape.rounded': 'Скруглённый прямоугольник',
  'map.shape.pill': 'Эллипс',
  'map.shape.cloud': 'Облако',

  // ---- Map: connections between topics (free arrows) ----
  'map.link.color': 'Цвет',  // tooltip
  'map.link.startMarker': 'Наконечник в начале',  // tooltip: marker at the start of the connection
  'map.link.endMarker': 'Наконечник в конце',  // tooltip: marker at the end of the connection
  'map.link.swap': 'Изменить направление',  // tooltip
  'map.link.addLabel': 'Добавить подпись',  // menu item
  'map.link.delete': 'Удалить связь',  // menu item
  'map.link.labelPrompt': 'Подпись связи',  // prompt
  'map.group.name': 'Название группы',  // tooltip: bar of the selected group
  'map.group.delete': 'Убрать рамку (темы останутся)',  // tooltip: bar of the selected group
  'map.group.namePrompt': 'Название группы',  // prompt
  'map.link.exitTop': 'Выход сверху',  // tooltip: side of the topic the connection leaves from
  'map.link.exitRight': 'Выход справа',
  'map.link.exitBottom': 'Выход снизу',
  'map.link.exitLeft': 'Выход слева',

  // ---- Board: tools (tooltips; shortcut keys in parentheses) ----
  'board.tool.hand': 'Рука (H или Пробел)',
  'board.tool.select': 'Выделение (V или 1)',
  'board.tool.rectangle': 'Прямоугольник (R или 2)',
  'board.tool.diamond': 'Ромб (D или 3)',
  'board.tool.ellipse': 'Эллипс (O или 4)',
  'board.tool.arrow': 'Стрелка (A или 5)',
  'board.tool.line': 'Линия (L или 6)',
  'board.tool.freedraw': 'Карандаш (P или 7)',
  'board.tool.text': 'Текст (T или 8)',
  'board.tool.note': 'Стикер (N)',
  'board.tool.eraser': 'Ластик (E или 0)',
  'board.tool.more': 'Другие инструменты',
  'board.tool.image': 'Вставить изображение',  // menu item
  'board.tool.bucket': 'Заливка цветом',  // menu item
  'board.tool.lasso': 'Лассо',  // menu item
  'board.tool.laser': 'Лазерная указка',  // menu item

  // ---- Board: style panel ----
  'board.props.stroke': 'Обводка',  // stroke color
  'board.props.background': 'Фон',  // background color
  'board.props.noBackground': 'Прозрачный',  // tooltip of the transparent swatch
  'board.props.fill': 'Заливка',
  'board.props.fillHachure': 'Штриховка',
  'board.props.fillSolid': 'Сплошная',
  'board.props.width': 'Толщина обводки',  // of the stroke
  'board.props.widthThin': 'Тонкая',
  'board.props.widthMedium': 'Средняя',
  'board.props.widthThick': 'Толстая',
  'board.props.strokeStyle': 'Стиль обводки',
  'board.props.strokeSolid': 'Сплошная',
  'board.props.strokeDashed': 'Пунктирная',
  'board.props.strokeDotted': 'Точечная',
  'board.props.roughness': 'Небрежность',  // how "hand-drawn" the stroke looks
  'board.props.roughArchitect': 'Архитектор',  // straight, precise stroke
  'board.props.roughArtist': 'Художник',  // slightly irregular
  'board.props.roughCartoonist': 'Карикатурист',  // very irregular
  'board.props.fontFamily': 'Шрифт',
  'board.props.fontHand': 'Рукописный',
  'board.props.fontNormal': 'Обычный',
  'board.props.fontCode': 'Моноширинный',  // monospaced font
  'board.props.fontSize': 'Размер шрифта',
  'board.props.sizeS': 'S',  // abbreviation of "small" (button label)
  'board.props.sizeM': 'M',  // abbreviation of "medium"
  'board.props.sizeL': 'L',  // abbreviation of "large"
  'board.props.sizeXL': 'XL',  // abbreviation of "extra large"
  'board.props.textAlign': 'Выравнивание текста',
  'board.props.alignLeft': 'По левому краю',
  'board.props.alignCenter': 'По центру',
  'board.props.alignRight': 'По правому краю',
  'board.props.opacity': 'Непрозрачность',
  'board.props.layers': 'Слои',  // stacking order
  'board.props.toBack': 'На задний план',
  'board.props.backward': 'Переместить назад',
  'board.props.forward': 'Переместить вперёд',
  'board.props.toFront': 'На передний план',
  'board.props.align': 'Выравнивание',  // with two or more elements selected
  'board.props.alignH': 'По центру по горизонтали',  // tooltip: the elements get the same vertical axis
  'board.props.alignV': 'По центру по вертикали',  // tooltip: the elements get the same horizontal axis
  'board.props.actions': 'Действия',
  'board.props.link': 'Ссылка (Ctrl+K)',  // tooltip

  // ---- Board: bottom bar and messages ----
  'board.zoomOut': 'Уменьшить (Ctrl −)',  // tooltip
  'board.zoomIn': 'Увеличить (Ctrl +)',  // tooltip
  'board.openError': 'Не удалось открыть доску: её файл повреждён.',
  'board.image.insertError': 'Не удалось вставить изображение: {error}',
  'board.link.prompt': 'Адрес ссылки (оставьте пустым, чтобы удалить)',  // prompt
  'board.link.invalid': 'Адрес должен начинаться с http:// или https://.',

  // ---- Board: shortcuts help (the …Keys keys are the key column) ----
  'board.help.button': 'Горячие клавиши (?)',  // button tooltip
  'board.help.title': 'Горячие клавиши доски',
  'board.help.panKeys': 'H / Пробел',
  'board.help.pan': 'Перемещение холста',
  'board.help.selectKeys': 'V или 1',
  'board.help.select': 'Выделение',
  'board.help.rectangleKeys': 'R или 2',
  'board.help.rectangle': 'Прямоугольник',
  'board.help.diamondKeys': 'D или 3',
  'board.help.diamond': 'Ромб',
  'board.help.ellipseKeys': 'O или 4',
  'board.help.ellipse': 'Эллипс',
  'board.help.arrowKeys': 'A или 5',
  'board.help.arrow': 'Стрелка',
  'board.help.lineKeys': 'L или 6',
  'board.help.line': 'Линия',
  'board.help.freedrawKeys': 'P или 7',
  'board.help.freedraw': 'Карандаш',
  'board.help.image': 'Вставить изображение (можно также вставить через Ctrl+V или перетащить файл на холст)',
  'board.help.laser': 'Лазерная указка: след, который исчезает сам (не сохраняется)',
  'board.help.lasso': 'Лассо: выделение произвольным контуром (Shift добавляет к выделению)',
  'board.help.bucket': 'Заливка цветом: закрашивает фон фигуры (или меняет цвет линии и текста)',
  'board.help.textKeys': 'T или 8',
  'board.help.text': 'Текст (или двойной щелчок); Enter — новая строка, Esc или щелчок за пределами текста — завершить',
  'board.help.note': 'Стикер: нажмите, чтобы создать его, и сразу печатайте; текст переносится внутри стикера',
  'board.help.eraserKeys': 'E или 0',
  'board.help.eraser': 'Ластик',
  'board.help.undoRedo': 'Отменить / повторить',
  'board.help.duplicate': 'Дублировать',
  'board.help.clipboard': 'Копировать / вырезать / вставить (в том числе между вкладками и с другими приложениями)',
  'board.help.selectAll': 'Выделить всё',
  'board.help.link': 'Ссылка на элементе (нажмите на значок, чтобы открыть её)',
  'board.help.delete': 'Удалить',
  'board.help.nudgeKeys': 'Стрелки',  // the keyboard arrow keys
  'board.help.nudge': 'Сдвинуть на 1 px (Shift — на 10)',
  'board.help.layerStep': 'Переместить вперёд / назад',
  'board.help.layerEnds': 'На передний / задний план',
  'board.help.zoomKeys': 'Ctrl+колёсико, Ctrl ±',  // wheel = the mouse wheel
  'board.help.zoom': 'Масштаб',

  // ---- Login page ----
  'login.title': 'Вход · Brainstorm',  // tab title; "Brainstorm" is the app name, not translated
  'login.user': 'Имя пользователя',  // field label
  'login.password': 'Пароль',  // field label
  'login.submit': 'Войти',  // button
  'login.wrongCredentials': 'Неверное имя пользователя или пароль.',
  'login.tooManyAttempts': 'Слишком много неудачных попыток. Подождите несколько минут и попробуйте снова.',
  'login.failed': 'Не удалось войти (HTTP {status}).',
  'login.noConnection': 'Нет связи с сервером.',
  'topbar.skills': 'Навыки',
  'list.newSkill': 'Новый навык',
  'list.noSkills': 'Навыков пока нет.',
  'doc.untitledSkill': 'Навык без названия',
  'doc.trashConfirmSkill': 'Переместить навык «{title}» в корзину?',
  'list.createSkillError': 'Не удалось создать навык.',
  'skill.template': '# {title}\n\n## Когда использовать\n\n## Инструкции\n',
  'skill.edit': 'Правка',
  'skill.split': 'Рядом',
  'skill.preview': 'Просмотр',
  'skill.saveVersion': 'Сохранить версию',
  'skill.versions': 'Версии',
  'skill.versionLabelPrompt': 'Название версии (необязательно):',
  'skill.versionSaved': 'Версия сохранена',
  'skill.versionError': 'Не удалось сохранить версию.',
  'skill.compare': 'Сравнить',
  'skill.closeCompare': 'Закрыть сравнение',
  'skill.restoreConfirm': 'Восстановить эту версию? Текущий текст останется в истории.',
  'skill.diffTooLarge': 'Текст слишком большой для сравнения.',
  'skill.chars': '{n} симв.',
  'skill.addTag': 'Добавить тег',
  'skill.removeTag': 'Удалить тег {tag}',
  'skill.noVersions': 'Версий пока нет.',
  'skill.copy': 'Копировать',  // button: copies the Markdown of the skill
  'skill.copied': 'Markdown скопирован',  // shown on the Copy button for a moment
  'skill.download': 'Скачать .md',  // link: downloads the skill as a .md file
  'topbar.notes': 'Заметки',  // top menu and title of the wall of notes
  'list.newNote': 'Новая заметка',
  'list.createNoteError': 'Не удалось создать заметку.',
  'doc.trashConfirmNote': 'Переместить заметку «{title}» в корзину?',
  'notes.search': 'Поиск по заметкам',
  'notes.pinned': 'Закреплённые',
  'notes.others': 'Остальные',
  'notes.empty': 'Заметок пока нет. Создайте первую.',
  'notes.noResults': 'Заметки не найдены.',
  'notes.allTags': 'Все',
  'notes.moreItems': '+ ещё {n}',  // on a card: items of the list that do not fit
  'note.title': 'Заголовок',
  'note.text': 'Напишите заметку…',
  'note.item': 'Пункт списка',
  'note.removeItem': 'Удалить пункт',
  'note.pin': 'Закрепить заметку',
  'note.unpin': 'Открепить заметку',
  'note.color': 'Цвет',
  'note.noColor': 'Без цвета',
  'note.remind': 'Напоминание',
  'note.remind.today': 'Сегодня позже',
  'note.remind.tomorrow': 'Завтра',
  'note.remind.nextWeek': 'На следующей неделе',
  'note.remind.pick': 'Выбрать дату и время',
  'note.remind.set': 'Установить',
  'note.remind.remove': 'Убрать напоминание',
  'note.remind.hint': 'Уведомление появляется, пока Brainstorm открыт в браузере.',  // under the reminder choices
  'note.remind.toast': 'Напоминание: {title}',  // notice shown when a reminder comes due
  'note.remind.open': 'Открыть',
  'note.image': 'Изображение',
  'note.removeImage': 'Убрать изображение',
  'note.imageError': 'Не удалось загрузить изображение: {error}',  // the image could not be uploaded
  'note.toList': 'Показать флажки',  // button: turns the text into a list of items to tick
  'note.toText': 'Скрыть флажки',  // button: turns the list back into text
  'ai.title': 'Спросить LLM',  // title of the request to the LLM and tooltip of the floating logo that opens it
  'ai.using': 'Используется {llm}',  // the default LLM and its model, shown in the request
  'ai.skillPlaceholder': 'Что вы хотите создать или изменить в этом навыке?',  // empty request box, on a skill
  'ai.skillHint': 'Вместе с запросом отправляется весь Markdown. Ответ заменяет текст; прежний остаётся в истории версий.',  // what is sent and what happens to the text, on a skill
  'ai.send': 'Отправить',  // button
  'ai.cancel': 'Отмена',  // button
  'ai.working': 'Обработка…',  // beside the spinner, while the LLM answers
  'ai.done': 'Текст обновлён LLM',  // status after the answer became the text
  'ai.usage': 'Ввод: {input} токенов · Вывод: {output} токенов',  // what the last request to the LLM cost, shown beside the floating logo
  'ai.cleaned': 'Из ответа удалено скрытых символов: {n}',  // beside the cost: control, bidirectional or invisible characters the server took out of the answer
  'ai.boardPlaceholder': 'Что вы хотите нарисовать или изменить на этой доске?',  // empty request box, on a board
  'ai.boardHint': 'Вместе с запросом отправляется сводка фигур (положение, размер и текст); изображения не отправляются. LLM может создавать, изменять и удалять фигуры. Ctrl+Z отменяет.',  // what is sent and what the LLM may do, on a board
  'ai.boardConfirm': 'Ответ изменяет существующих фигур: {changed}, удаляет: {deleted}. Применить?',  // asked before applying an answer that touches existing shapes
  'ai.declined': 'Ничего не применено.',  // the person refused the question asked before applying (board or map)
  'ai.boardDone': 'Фигуры: создано {added}, изменено {changed}, удалено {deleted}',  // beside the logo: what the answer did to the board
  'ai.boardNamed': 'Название доски: {title}',  // beside the logo: an untitled board took the title of the drawing
  'ai.mapPlaceholder': 'Что вы хотите создать или изменить в этой карте?',  // empty request box, on a map
  'ai.mapHint': 'Вместе с запросом отправляются тексты тем; изображения, вложения, комментарии и ссылки не отправляются. LLM может создавать, изменять, перемещать и удалять темы. Ctrl+Z отменяет.',  // what is sent and what the LLM may do, on a map
  'ai.mapConfirm': 'Ответ изменяет существующих тем: {changed}, удаляет: {deleted}. Применить?',  // asked before applying an answer that touches existing topics
  'ai.mapDone': 'Темы: создано {added}, изменено {changed}, удалено {deleted}',  // beside the logo: what the answer did to the map
  'ai.nodePlaceholder': 'Что вы хотите сделать с этой темой?',  // empty request box, asked about one topic
  'ai.nodeHint': 'Запрос относится только к теме «{topic}» и тому, что находится под ней. Вместе с ним отправляются тексты этой ветки и заголовки над ней; изображения, вложения, комментарии и ссылки не отправляются. Ctrl+Z отменяет.',  // what is sent and what may change when the request is about one topic; {topic}: its text
  'ai.rejected': 'Отброшено недопустимых операций: {n}',  // beside the logo: operations of the answer the server refused
  'ai.noDrawing': 'В ответе нет допустимого рисунка. Ничего не изменено.',  // error: the answer had no usable drawing operation
  'ai.busy': 'Запрос к LLM уже выполняется. Дождитесь его завершения.',  // error: the server handles one request to the LLM at a time
  'ai.notConfigured': 'LLM по умолчанию не настроена.',  // no LLM marked as default in the settings
  'ai.noModel': 'Укажите модель этой LLM в разделе «{settings}».',  // {settings}: label of the Configure LLM menu item
  'ai.refused': 'LLM отклонила запрос.',  // error
  'ai.truncated': 'Ответ пришёл обрезанным. Текст не изменён.',  // error: the answer hit the size limit
  'ai.network': 'Не удалось связаться с LLM.',  // error: no connection or timeout
  'ai.error': 'LLM вернула ошибку: {detail}',  // error reported by the provider
  'topbar.settings': 'Настройки',
  'topbar.settingsLlm': 'Настроить LLM',
  'topbar.settingsBackup': 'Настроить резервное копирование (Object Storage)',
  'settings.llm.title': 'Настроить LLM',
  'settings.llm.hint': 'API-ключи для помощников в картах, на досках и в навыках, которые обращаются к LLM, выбранной по умолчанию. Они хранятся только на сервере: после сохранения видны лишь последние символы, а в резервную копию ключи не попадают.',
  'settings.llm.custom': 'Свой сервер (совместимый с OpenAI)',
  'settings.llm.key': 'API-ключ',
  'settings.llm.keyPlaceholder': 'Вставьте ключ',
  'settings.llm.model': 'Модель по умолчанию',
  'settings.llm.modelPlaceholder': 'Необязательно',
  'settings.llm.baseUrl': 'Базовый URL (http:// или https://)',
  'settings.llm.configured': 'Ключ сохранён',
  'settings.llm.notConfigured': 'Ключа нет',
  'settings.llm.removeConfirm': 'Удалить ключ {name}?',
  'settings.llm.removed': 'Ключ удалён.',
  'settings.llm.default': 'По умолчанию',
  'settings.llm.defaultNeedsKey': 'Чтобы выбрать по умолчанию, сначала сохраните ключ',
  'settings.llm.defaultSaved': 'Теперь LLM по умолчанию — {name}.',
  'settings.secretSaved': 'Сохранён ({hint}) — оставьте пустым, чтобы не менять',
  'settings.saved': 'Сохранено.',
  'settings.remove': 'Удалить',
  'settings.error': 'Ошибка: {detail}',
  'settings.keyRequired': 'Введите ключ ещё раз: он был сохранён для прежнего адреса и не отправляется на новый.',  // a new address for a provider or for the backup, sent without its key
  'settings.busy': 'Резервное копирование или восстановление уже выполняется.',
  'settings.backup.title': 'Резервное копирование в Object Storage',
  'settings.backup.hint': 'Автоматическое резервное копирование в Wasabi (или другое S3-совместимое хранилище): карты, доски, навыки и вложения в одном файле .tar.gz. API-ключи и ключи хранилища в копию не входят.',
  'settings.backup.region': 'Регион Wasabi',
  'settings.backup.regionPlaceholder': 'например, eu-central-2',
  'settings.backup.endpoint': 'Эндпоинт (https://)',
  'settings.backup.bucket': 'Бакет',
  'settings.backup.prefix': 'Префикс (папка в бакете)',
  'settings.backup.accessKey': 'Ключ доступа',
  'settings.backup.secretKey': 'Секретный ключ',
  'settings.backup.secretPlaceholder': 'Вставьте секретный ключ',
  'settings.backup.interval': 'Периодичность',
  'settings.backup.every6h': 'Каждые 6 часов',
  'settings.backup.every12h': 'Каждые 12 часов',
  'settings.backup.every24h': 'Раз в день',
  'settings.backup.every7d': 'Раз в неделю',
  'settings.backup.keep': 'Сколько последних копий хранить',
  'settings.backup.enabled': 'Автоматическое резервное копирование включено (только при наличии изменений)',
  'settings.backup.saved': 'Настройки сохранены.',
  'settings.backup.invalid': 'Проверьте поля: эндпоинт должен начинаться с https://, а в имени бакета допустимы только строчные латинские буквы, цифры, точки и дефисы.',
  'settings.backup.status': 'Состояние',
  'settings.backup.run': 'Создать копию сейчас',
  'settings.backup.running': 'Создаётся резервная копия…',
  'settings.backup.notConfigured': 'Чтобы пользоваться резервным копированием, укажите эндпоинт, бакет и оба ключа и сохраните настройки.',
  'settings.backup.never': 'Резервное копирование ещё не выполнялось.',
  'settings.backup.lastSuccess': 'Последняя копия: {when}',
  'settings.backup.lastError': 'Последняя ошибка ({when}): {error}',
  'settings.backup.list': 'Резервные копии в бакете',
  'settings.backup.loading': 'Загрузка…',
  'settings.backup.empty': 'В бакете пока нет резервных копий.',
  'settings.backup.restoreConfirm': 'Восстановить резервную копию от {when}?\n\nВсе текущие карты, доски и навыки будут заменены. Перед этим будет создана резервная копия текущего состояния.',
  'settings.backup.restoring': 'Восстановление… (сначала создаётся копия текущего состояния)',
};
