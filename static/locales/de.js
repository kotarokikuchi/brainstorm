// UI strings in German, translated from the base dictionary (pt-BR).
// Keys: area.meaning. {name} is replaced at runtime and must appear unchanged in the translation.
// Key names (Ctrl, Shift, Alt, Tab, Esc, Del, Delete, Enter) are not translated.
export default {
  // ---- Common (same text in several places) ----
  'common.undo': 'Rückgängig (Ctrl+Z)',  // button tooltip
  'common.redo': 'Wiederholen (Ctrl+Shift+Z)',  // button tooltip
  'footer.rights': 'Kikuchi Software - MIT-Lizenz - 2026',  // foot of the list, the settings and the login page
  'common.close': 'Schließen',  // tooltip of the × button
  'common.save': 'Speichern',  // button
  'common.delete': 'Löschen',  // button (folder, document, topic, board element)
  'common.duplicate': 'Duplizieren',  // button / menu item
  'common.move': 'Verschieben',  // button: opens the "Move to" menu
  'common.rename': 'Umbenennen',  // button
  'common.restore': 'Wiederherstellen',  // button (trash and version history)
  'common.moreOptions': 'Weitere Optionen',  // tooltip of the "…" button
  'common.link': 'Link',  // web address attached to a topic or element
  'common.clickToRename': 'Zum Umbenennen klicken',  // tooltip on the document or folder title
  'common.imageTypeError': 'Verwende ein Bild im Format PNG, JPG, GIF oder WEBP.',
  'key.space': 'Leertaste',  // name of the Space bar key

  // ---- Language selector ----
  'lang.select': 'Sprache',  // tooltip and accessible label of the selector

  // ---- Top bar ----
  'topbar.docOptions': 'Mindmap-Optionen',  // tooltip of the "…" button next to the title (also used for boards)
  'topbar.back': 'Zurück',  // Back of an open document (button in the skill bar; tooltip of the arrow in the top bar): goes to the list of documents of the same type
  'topbar.present': 'Präsentieren',  // tooltip: presentation mode
  'topbar.logout': 'Abmelden',  // tooltip: end the session
  'topbar.maps': 'Mindmaps',
  'topbar.boards': 'Boards',

  // ---- Autosave status (text at the top) ----
  'status.saved': 'Gespeichert',
  'status.saving': 'Wird gespeichert…',
  'status.conflict': 'Dokument in einem anderen Tab geändert – neu laden',
  'status.trashed': 'Dokument in einem anderen Tab in den Papierkorb verschoben',
  'status.saveError': 'Speichern fehlgeschlagen – neuer Versuch läuft',

  // ---- Documents (mind map or board) ----
  'doc.centralTopic': 'Zentrales Thema',  // text of the central topic of a new map
  'doc.untitledBoard': 'Unbenanntes Board',  // title of a new board
  'doc.untitled': '(ohne Titel)',  // shown in the list for a document without a title
  'doc.copySuffix': ' (Kopie)',  // appended to the title when duplicating; keep the leading space
  'doc.moveToTrash': 'In den Papierkorb',  // menu item
  'doc.trashConfirmMap': 'Mindmap „{title}“ löschen? Sie landet im Papierkorb und lässt sich von dort wiederherstellen.',
  'doc.trashConfirmBoard': 'Board „{title}“ löschen? Es landet im Papierkorb und lässt sich von dort wiederherstellen.',
  'doc.unsavedLeaveConfirm': 'Dieses Dokument enthält ungespeicherte Änderungen (Speichern fehlgeschlagen). Trotzdem verlassen und die Änderungen verlieren?',
  'doc.duplicateError': 'Die Mindmap konnte nicht dupliziert werden.',  // also used for boards

  // ---- Document list (home page) ----
  'list.root': 'Meine Dokumente',  // page title and name of the root folder (breadcrumb and "Move to" menu)
  'list.new': 'Neu',  // green button of a folder: opens the choice of what to create
  'list.newFolder': 'Neuer Ordner',  // button
  'list.newBoard': 'Neues Board',  // button
  'list.newMap': 'Neue Mindmap',  // button
  'list.searchPlaceholder': 'Nach Namen suchen',  // placeholder of the search field
  'list.filterType': 'Dokumenttyp',  // tooltip of the selector that filters the list by type of document
  'list.allTypes': 'Alle Typen',  // first option of that selector: no filter
  'list.sortBy': 'Sortieren',  // tooltip of the sort selector
  'list.sortRecent': 'Zuletzt geändert',
  'list.sortOldest': 'Am längsten unverändert',
  'list.sortAz': 'Name (A–Z)',
  'list.sortZa': 'Name (Z–A)',
  'list.empty': 'Noch keine Mindmaps. Erstelle deine erste.',
  'list.noMaps': 'Noch keine Mindmaps.',
  'list.noBoards': 'Noch keine Boards.',
  'list.emptyFolder': 'Dieser Ordner ist leer.',
  'list.searchNoResults': 'Keine Ergebnisse für „{query}“.',
  'list.createMapError': 'Die Mindmap konnte nicht erstellt werden.',
  'list.createBoardError': 'Das Board konnte nicht erstellt werden.',

  // ---- Folders ----
  'folder.moveTo': 'Verschieben nach',  // title of the menu listing the destination folders
  'folder.newPrompt': 'Name des neuen Ordners',  // prompt when creating
  'folder.renamePrompt': 'Ordnername',  // prompt when renaming
  'folder.deleteConfirm': 'Ordner „{name}“ löschen? Sein Inhalt (Mindmaps, Boards und Unterordner) wird in den übergeordneten Ordner verschoben.',
  'folder.saveError': 'Die Ordner konnten nicht gespeichert werden.',

  // ---- Trash ----
  'trash.title': 'Papierkorb ({n})',  // {n}: number of documents
  'trash.deletedAt': 'gelöscht am {date}',  // {date}: date and time, already formatted
  'trash.purge': 'Endgültig löschen',  // button: permanent deletion
  'trash.purgeConfirm': 'Endgültig löschen? Das lässt sich nicht rückgängig machen.',

  // ---- Version history ----
  'history.title': 'Versionsverlauf',  // button tooltip and panel title
  'history.hint': 'Alle 2 Min. Bearbeitung eine Kopie · die letzten 50',
  'history.empty': 'Noch keine früheren Versionen.',
  'history.entryOne': '{title} · 1 Thema',  // version with a single topic
  'history.entryMany': '{title} · {n} Themen',  // {n}: number of topics (0 or more than 1)
  'history.elementOne': '{title} · 1 Element',  // version of a board with a single element
  'history.elementMany': '{title} · {n} Elemente',  // {n}: number of elements of the board (0 or more than 1)
  'history.restoreConfirm': 'Diese Version wiederherstellen? (Rückgängig mit Ctrl+Z)',
  'history.loadError': 'Diese Version konnte nicht geladen werden.',

  // ---- Export ----
  'export.title': 'Exportieren',  // button tooltip
  'export.png': 'Bild (PNG)',
  'export.pdf': 'PDF (drucken / speichern)',
  'export.svg': 'Vektorgrafik (SVG)',
  'export.md': 'Text (Markdown)',
  'export.error': 'Export fehlgeschlagen: {error}',
  'export.fileFallback': 'mindmap',  // exported file name when the title has no letters or digits

  // ---- Technical errors (inserted into {error} of other messages) ----
  'error.fileTooLarge': 'Datei größer als 20 MB',
  'error.invalidImage': 'ungültiges Bild',

  // ---- Presentation ----
  'present.prev': 'Zurück (←)',  // tooltip
  'present.next': 'Weiter (→ oder Leertaste)',  // tooltip
  'present.exit': 'Beenden (Esc)',  // tooltip: leave the presentation

  // ---- Zoom (map and board) ----
  'zoom.out': 'Verkleinern',  // tooltip
  'zoom.in': 'Vergrößern',  // tooltip
  'zoom.reset': 'Zoom zurücksetzen (100 %)',  // tooltip of the button showing the current zoom
  'zoom.fit': 'Alles einpassen',  // tooltip

  // ---- Map: toolbar above the selected topic (button tooltips) ----
  'map.toolbar.style': 'Farbe und Form',
  'map.toolbar.text': 'Textstil',
  'map.toolbar.image': 'Bild',
  'map.toolbar.icons': 'Symbole',
  'map.toolbar.ai': 'Das LLM zu diesem Thema fragen',  // tooltip of the logo in the bar of a selected topic
  'map.toolbar.group': 'In einem Rahmen gruppieren (Ctrl+G)',  // tooltip: with several topics selected, puts one border around them
  'map.toolbar.attachments': 'Anhänge',
  'map.toolbar.comments': 'Kommentare (Alt+Shift+C)',
  'map.toolbar.delete': 'Löschen (Del)',
  'map.connect': 'Mit anderem Thema verbinden',  // tooltip and menu item: create a connection (arrow) to another topic
  'map.addChild': 'Unterthema hinzufügen (Tab)',  // tooltip of the "+" button
  'map.addSibling': 'Geschwisterthema hinzufügen (Enter)',  // tooltip of the "+" button
  'map.hint.child': 'Unterthema',  // short hint next to the Tab key: creates a child topic
  'map.hint.sibling': 'Geschwisterthema',  // short hint next to the Enter key: creates a sibling topic
  'map.outline': 'Gliederung (Alt+Shift+O)',  // tooltip: view the map as an editable list
  'map.openError': 'Diese Mindmap lässt sich nicht öffnen: Die Datei ist beschädigt.',

  // ---- Map: topic menu ----
  'map.menu.child': 'Neues Unterthema',
  'map.menu.sibling': 'Neues Geschwisterthema',
  'map.menu.collapse': 'Ein- / ausklappen',  // menu item and tooltip of the bullet in the outline
  'map.menu.focus': 'Zweig fokussieren',
  'map.menu.showBranchAs': 'Zweig anzeigen als',  // followed by the layout options
  'map.menu.copyBranch': 'Zweig kopieren',
  'map.menu.cutBranch': 'Zweig ausschneiden',
  'map.menu.pasteBranch': 'Zweig einfügen',

  // ---- Map: layout ----
  'map.layout.title': 'Layout',  // selector tooltip
  'map.layout.map': 'Mindmap',  // mind map (branches on both sides)
  'map.layout.org': 'Organigramm',
  'map.layout.list': 'Liste',

  // ---- Map: focus mode ----
  'map.focus.label': 'Fokus:',  // followed by the name of the focused branch
  'map.focus.exit': 'Fokus beenden',  // button

  // ---- Map: topic image ----
  'map.image.drop': 'Bild hierher ziehen oder zum Auswählen klicken',
  'map.image.formats': 'PNG, JPG, GIF oder WEBP · bis 20 MB',
  'map.image.remove': 'Bild entfernen',
  'map.icons.left': 'Links',
  'map.icons.right': 'Rechts',
  'map.icons.remove': 'Symbole entfernen',
  'map.image.addError': 'Das Bild konnte nicht hinzugefügt werden: {error}',

  // ---- Map: topic attachments ----
  'map.attach.title': 'Anhänge',  // panel title
  'map.attach.add': 'Dateien hinzufügen',
  'map.attach.hint': 'Hierher ziehen oder klicken · je bis 20 MB',
  'map.attach.remove': 'Anhang entfernen',  // tooltip of the × button
  'map.attach.uploadError': 'Die Datei konnte nicht hochgeladen werden: {error}',

  // ---- Map: topic comments ----
  'map.comment.placeholder': 'Kommentar hinzufügen',  // field placeholder
  'map.comment.send': 'Senden (Enter)',  // tooltip
  'map.comment.delete': 'Kommentar löschen',  // tooltip of the × button

  // ---- Map: topic text style ----
  'map.text.bold': 'Fett (Ctrl+B)',  // tooltip
  'map.text.italic': 'Kursiv (Ctrl+I)',  // tooltip
  'map.text.size': 'Größe',
  'map.text.small': 'Klein',
  'map.text.medium': 'Mittel',
  'map.text.large': 'Groß',
  'map.text.color': 'Textfarbe',

  // ---- Map: topic link ----
  'map.url.placeholder': 'URL (https://…)',  // field placeholder: web address
  'map.url.invalid': 'Verwende eine URL mit http:// oder https://',
  'map.url.remove': 'Link entfernen',

  // ---- Map: "Color and shape" panel ----
  'map.style.tabShape': 'Form',  // tab
  'map.style.tabBorder': 'Rahmen',  // tab
  'map.style.tabLine': 'Linie',  // tab: the line connecting the topic to its parent
  'map.style.themeColors': 'Designfarben',
  'map.style.customColors': 'Eigene Farben',
  'map.style.pickColor': 'Farbe wählen',  // tooltip of the "+" button
  'map.style.auto': 'Automatisch',  // swatch tooltip: automatic color (the branch's color)
  'map.style.noFill': 'Keine Füllung',  // swatch tooltip
  'map.style.boundary': 'Als Umrandung anzeigen',  // on/off switch: dashed area around the branch
  'map.style.borderColor': 'Rahmenfarbe',
  'map.style.lineColor': 'Linienfarbe (zum übergeordneten Thema)',
  'map.style.width': 'Stärke',  // of the border or the line
  'map.style.thin': 'Dünn',
  'map.style.medium': 'Mittel',
  'map.style.thick': 'Dick',
  'map.style.style': 'Stil',  // of the border or the line: solid, dashed, dotted
  'map.style.solid': 'Durchgezogen',
  'map.style.dashed': 'Gestrichelt',
  'map.style.dotted': 'Gepunktet',

  // ---- Map: topic shape (tooltips) ----
  'map.shape.underline': 'Unterstrichen',  // just an underline, no box
  'map.shape.rect': 'Rechteck',
  'map.shape.rounded': 'Abgerundet',
  'map.shape.pill': 'Ellipse',
  'map.shape.cloud': 'Wolke',

  // ---- Map: connections between topics (free arrows) ----
  'map.link.color': 'Farbe',  // tooltip
  'map.link.startMarker': 'Pfeilspitze am Anfang',  // tooltip: marker at the start of the connection
  'map.link.endMarker': 'Pfeilspitze am Ende',  // tooltip: marker at the end of the connection
  'map.link.swap': 'Richtung umkehren',  // tooltip
  'map.link.addLabel': 'Beschriftung hinzufügen',  // menu item
  'map.link.delete': 'Verbindung löschen',  // menu item
  'map.link.labelPrompt': 'Beschriftung der Verbindung',  // prompt
  'map.group.name': 'Gruppenname',  // tooltip: bar of the selected group
  'map.group.delete': 'Rahmen entfernen (Themen bleiben)',  // tooltip: bar of the selected group
  'map.group.namePrompt': 'Gruppenname',  // prompt
  'map.link.exitTop': 'Ausgang oben',  // tooltip: side of the topic the connection leaves from
  'map.link.exitRight': 'Ausgang rechts',
  'map.link.exitBottom': 'Ausgang unten',
  'map.link.exitLeft': 'Ausgang links',

  // ---- Board: tools (tooltips; shortcut keys in parentheses) ----
  'board.tool.hand': 'Hand (H oder Leertaste)',
  'board.tool.select': 'Auswahl (V oder 1)',
  'board.tool.rectangle': 'Rechteck (R oder 2)',
  'board.tool.diamond': 'Raute (D oder 3)',
  'board.tool.ellipse': 'Ellipse (O oder 4)',
  'board.tool.arrow': 'Pfeil (A oder 5)',
  'board.tool.line': 'Linie (L oder 6)',
  'board.tool.freedraw': 'Stift (P oder 7)',
  'board.tool.text': 'Text (T oder 8)',
  'board.tool.note': 'Haftnotiz (N)',
  'board.tool.eraser': 'Radierer (E oder 0)',
  'board.tool.more': 'Weitere Werkzeuge',
  'board.tool.image': 'Bild einfügen',  // menu item
  'board.tool.bucket': 'Farbeimer',  // menu item
  'board.tool.lasso': 'Lasso-Auswahl',  // menu item
  'board.tool.laser': 'Laserpointer',  // menu item

  // ---- Board: style panel ----
  'board.props.stroke': 'Strich',  // stroke color
  'board.props.background': 'Hintergrund',  // background color
  'board.props.noBackground': 'Transparent',  // tooltip of the transparent swatch
  'board.props.fill': 'Füllung',
  'board.props.fillHachure': 'Schraffiert',
  'board.props.fillSolid': 'Deckend',
  'board.props.width': 'Strichstärke',  // of the stroke
  'board.props.widthThin': 'Dünn',
  'board.props.widthMedium': 'Mittel',
  'board.props.widthThick': 'Dick',
  'board.props.strokeStyle': 'Strichstil',
  'board.props.strokeSolid': 'Durchgezogen',
  'board.props.strokeDashed': 'Gestrichelt',
  'board.props.strokeDotted': 'Gepunktet',
  'board.props.roughness': 'Strichführung',  // how "hand-drawn" the stroke looks
  'board.props.roughArchitect': 'Architekt',  // straight, precise stroke
  'board.props.roughArtist': 'Künstler',  // slightly irregular
  'board.props.roughCartoonist': 'Karikaturist',  // very irregular
  'board.props.fontFamily': 'Schriftart',
  'board.props.fontHand': 'Handschrift',
  'board.props.fontNormal': 'Normal',
  'board.props.fontCode': 'Code',  // monospaced font
  'board.props.fontSize': 'Schriftgröße',
  'board.props.sizeS': 'S',  // abbreviation of "small" (button label)
  'board.props.sizeM': 'M',  // abbreviation of "medium"
  'board.props.sizeL': 'L',  // abbreviation of "large"
  'board.props.sizeXL': 'XL',  // abbreviation of "extra large"
  'board.props.textAlign': 'Textausrichtung',
  'board.props.alignLeft': 'Linksbündig',
  'board.props.alignCenter': 'Zentriert',
  'board.props.alignRight': 'Rechtsbündig',
  'board.props.opacity': 'Deckkraft',
  'board.props.layers': 'Ebenen',  // stacking order
  'board.props.toBack': 'In den Hintergrund',
  'board.props.backward': 'Ebene nach hinten',
  'board.props.forward': 'Ebene nach vorne',
  'board.props.toFront': 'In den Vordergrund',
  'board.props.align': 'Ausrichten',  // with two or more elements selected
  'board.props.alignH': 'Horizontal zentrieren',  // tooltip: the elements get the same vertical axis
  'board.props.alignV': 'Vertikal zentrieren',  // tooltip: the elements get the same horizontal axis
  'board.props.actions': 'Aktionen',
  'board.props.link': 'Link (Ctrl+K)',  // tooltip

  // ---- Board: bottom bar and messages ----
  'board.zoomOut': 'Verkleinern (Ctrl −)',  // tooltip
  'board.zoomIn': 'Vergrößern (Ctrl +)',  // tooltip
  'board.openError': 'Dieses Board lässt sich nicht öffnen: Die Datei ist beschädigt.',
  'board.image.insertError': 'Das Bild konnte nicht eingefügt werden: {error}',
  'board.link.prompt': 'Link-URL (zum Entfernen leer lassen)',  // prompt
  'board.link.invalid': 'Verwende eine URL mit http oder https.',

  // ---- Board: shortcuts help (the …Keys keys are the key column) ----
  'board.help.button': 'Tastenkürzel (?)',  // button tooltip
  'board.help.title': 'Tastenkürzel für Boards',
  'board.help.panKeys': 'H / Leertaste',
  'board.help.pan': 'Zeichenfläche verschieben',
  'board.help.selectKeys': 'V oder 1',
  'board.help.select': 'Auswahl',
  'board.help.rectangleKeys': 'R oder 2',
  'board.help.rectangle': 'Rechteck',
  'board.help.diamondKeys': 'D oder 3',
  'board.help.diamond': 'Raute',
  'board.help.ellipseKeys': 'O oder 4',
  'board.help.ellipse': 'Ellipse',
  'board.help.arrowKeys': 'A oder 5',
  'board.help.arrow': 'Pfeil',
  'board.help.lineKeys': 'L oder 6',
  'board.help.line': 'Linie',
  'board.help.freedrawKeys': 'P oder 7',
  'board.help.freedraw': 'Stift',
  'board.help.image': 'Bild einfügen (auch mit Ctrl+V oder durch Ziehen der Datei auf die Zeichenfläche)',
  'board.help.laser': 'Laserpointer: eine Spur, die von selbst verblasst (wird nicht gespeichert)',
  'board.help.lasso': 'Lasso-Auswahl: frei gezogener Umriss (Shift erweitert die Auswahl)',
  'board.help.bucket': 'Farbeimer: füllt den Hintergrund der Form (oder färbt Linie bzw. Text)',
  'board.help.textKeys': 'T oder 8',
  'board.help.text': 'Text (oder Doppelklick); Enter fügt einen Zeilenumbruch ein, Esc oder ein Klick daneben beendet die Eingabe',
  'board.help.note': 'Haftnotiz: klicken, um sie anzulegen, und lostippen; der Text bricht innerhalb der Notiz um',
  'board.help.eraserKeys': 'E oder 0',
  'board.help.eraser': 'Radierer',
  'board.help.undoRedo': 'Rückgängig / wiederholen',
  'board.help.duplicate': 'Duplizieren',
  'board.help.clipboard': 'Kopieren / ausschneiden / einfügen (auch zwischen Tabs und mit anderen Apps)',
  'board.help.selectAll': 'Alles auswählen',
  'board.help.link': 'Link am Element (zum Öffnen auf das Symbol klicken)',
  'board.help.delete': 'Löschen',
  'board.help.nudgeKeys': 'Pfeiltasten',  // the keyboard arrow keys
  'board.help.nudge': 'Um 1 px verschieben (Shift: 10)',
  'board.help.layerStep': 'Ebene nach vorne / nach hinten',
  'board.help.layerEnds': 'In den Vordergrund / Hintergrund',
  'board.help.zoomKeys': 'Ctrl+Mausrad, Ctrl ±',  // wheel = the mouse wheel
  'board.help.zoom': 'Zoom',

  // ---- Login page ----
  'login.title': 'Anmelden · Brainstorm',  // tab title; "Brainstorm" is the app name, not translated
  'login.user': 'Benutzername',  // field label
  'login.password': 'Passwort',  // field label
  'login.submit': 'Anmelden',  // button
  'login.wrongCredentials': 'Benutzername oder Passwort falsch.',
  'login.tooManyAttempts': 'Zu viele Fehlversuche. Warte ein paar Minuten und versuche es erneut.',
  'login.failed': 'Anmeldung fehlgeschlagen (HTTP {status}).',
  'login.noConnection': 'Der Server ist nicht erreichbar.',
  'topbar.skills': 'Skills',
  'list.newSkill': 'Neuer Skill',
  'list.noSkills': 'Noch keine Skills.',
  'doc.untitledSkill': 'Unbenannter Skill',
  'doc.trashConfirmSkill': 'Skill „{title}“ in den Papierkorb verschieben?',
  'list.createSkillError': 'Der Skill konnte nicht erstellt werden.',
  'skill.template': '# {title}\n\n## Wann verwenden\n\n## Anweisungen\n',
  'skill.edit': 'Bearbeiten',
  'skill.split': 'Geteilt',
  'skill.preview': 'Vorschau',
  'skill.saveVersion': 'Version speichern',
  'skill.versions': 'Versionen',
  'skill.versionLabelPrompt': 'Name der Version (optional):',
  'skill.versionSaved': 'Version gespeichert',
  'skill.versionError': 'Die Version konnte nicht gespeichert werden.',
  'skill.compare': 'Vergleichen',
  'skill.closeCompare': 'Vergleich schließen',
  'skill.restoreConfirm': 'Diese Version wiederherstellen? Der aktuelle Text bleibt im Verlauf gespeichert.',
  'skill.diffTooLarge': 'Der Text ist zu lang für einen Vergleich.',
  'skill.chars': '{n} Zeichen',
  'skill.addTag': 'Tag hinzufügen',
  'skill.removeTag': 'Tag {tag} entfernen',
  'skill.noVersions': 'Noch keine Versionen.',
  'skill.copy': 'Kopieren',  // button: copies the Markdown of the skill
  'skill.copied': 'Markdown kopiert',  // shown on the Copy button for a moment
  'skill.download': '.md herunterladen',  // link: downloads the skill as a .md file
  'topbar.notes': 'Notizen',  // top menu and title of the wall of notes
  'list.newNote': 'Neue Notiz',
  'list.createNoteError': 'Die Notiz konnte nicht erstellt werden.',
  'doc.trashConfirmNote': 'Die Notiz „{title}“ in den Papierkorb verschieben?',
  'notes.search': 'Notizen durchsuchen',
  'notes.pinned': 'Angepinnt',
  'notes.others': 'Weitere',
  'notes.empty': 'Noch keine Notizen. Erstelle die erste.',
  'notes.noResults': 'Keine Notizen gefunden.',
  'notes.allTags': 'Alle',
  'notes.moreItems': '+ {n} Einträge',  // on a card: items of the list that do not fit
  'note.title': 'Titel',
  'note.text': 'Notiz schreiben…',
  'note.item': 'Listeneintrag',
  'note.removeItem': 'Eintrag entfernen',
  'note.pin': 'Notiz anpinnen',
  'note.unpin': 'Notiz lösen',
  'note.color': 'Farbe',
  'note.noColor': 'Keine Farbe',
  'note.remind': 'Erinnerung',
  'note.remind.today': 'Später heute',
  'note.remind.tomorrow': 'Morgen',
  'note.remind.nextWeek': 'Nächste Woche',
  'note.remind.pick': 'Datum und Uhrzeit wählen',
  'note.remind.set': 'Festlegen',
  'note.remind.remove': 'Erinnerung entfernen',
  'note.remind.hint': 'Der Hinweis erscheint, solange Brainstorm im Browser geöffnet ist.',  // under the reminder choices
  'note.remind.toast': 'Erinnerung: {title}',  // notice shown when a reminder comes due
  'note.remind.open': 'Öffnen',
  'note.image': 'Bild',
  'note.removeImage': 'Bild entfernen',
  'note.imageError': 'Das Bild konnte nicht hochgeladen werden: {error}',  // the image could not be uploaded
  'note.toList': 'Kontrollkästchen anzeigen',  // button: turns the text into a list of items to tick
  'note.toText': 'Kontrollkästchen ausblenden',  // button: turns the list back into text
  'ai.title': 'Das LLM fragen',  // title of the request to the LLM and tooltip of the floating logo that opens it
  'ai.using': 'Mit {llm}',  // the default LLM and its model, shown in the request
  'ai.skillPlaceholder': 'Was möchtest du in diesem Skill erstellen oder ändern?',  // empty request box, on a skill
  'ai.skillHint': 'Das gesamte Markdown wird mit der Anfrage gesendet. Die Antwort ersetzt den Text; der bisherige bleibt im Versionsverlauf.',  // what is sent and what happens to the text, on a skill
  'ai.send': 'Senden',  // button
  'ai.cancel': 'Abbrechen',  // button
  'ai.working': 'Wird verarbeitet…',  // beside the spinner, while the LLM answers
  'ai.done': 'Text vom LLM aktualisiert',  // status after the answer became the text
  'ai.usage': 'Eingabe: {input} Tokens · Ausgabe: {output} Tokens',  // what the last request to the LLM cost, shown beside the floating logo
  'ai.cleaned': '{n} versteckte Zeichen aus der Antwort entfernt',  // beside the cost: control, bidirectional or invisible characters the server took out of the answer
  'ai.boardPlaceholder': 'Was möchtest du auf diesem Board zeichnen oder ändern?',  // empty request box, on a board
  'ai.boardHint': 'Eine Zusammenfassung der Formen (Position, Größe und Text) wird mit der Anfrage gesendet; Bilder nicht. Das LLM kann Formen erstellen, ändern und löschen. Strg+Z macht es rückgängig.',  // what is sent and what the LLM may do, on a board
  'ai.boardConfirm': 'Die Antwort ändert {changed} und löscht {deleted} vorhandene Formen. Anwenden?',  // asked before applying an answer that touches existing shapes
  'ai.declined': 'Es wurde nichts angewendet.',  // the person refused the question asked before applying (board or map)
  'ai.boardDone': 'Formen: {added} erstellt, {changed} geändert, {deleted} gelöscht',  // beside the logo: what the answer did to the board
  'ai.boardNamed': 'Name des Boards: {title}',  // beside the logo: an untitled board took the title of the drawing
  'ai.mapPlaceholder': 'Was möchtest du in dieser Mindmap erstellen oder ändern?',  // empty request box, on a map
  'ai.mapHint': 'Die Texte der Themen werden mit der Anfrage gesendet; Bilder, Anhänge, Kommentare und Links nicht. Das LLM kann Themen erstellen, ändern, verschieben und löschen. Strg+Z macht es rückgängig.',  // what is sent and what the LLM may do, on a map
  'ai.mapConfirm': 'Die Antwort ändert {changed} und löscht {deleted} vorhandene Themen. Anwenden?',  // asked before applying an answer that touches existing topics
  'ai.mapDone': 'Themen: {added} erstellt, {changed} geändert, {deleted} gelöscht',  // beside the logo: what the answer did to the map
  'ai.nodePlaceholder': 'Was möchtest du mit diesem Thema tun?',  // empty request box, asked about one topic
  'ai.nodeHint': 'Die Anfrage gilt nur für „{topic}“ und was darunter liegt. Die Texte dieses Zweigs und die Titel darüber werden mitgesendet; Bilder, Anhänge, Kommentare und Links nicht. Strg+Z macht es rückgängig.',  // what is sent and what may change when the request is about one topic; {topic}: its text
  'ai.rejected': '{n} ungültige Operationen verworfen',  // beside the logo: operations of the answer the server refused
  'ai.noDrawing': 'Die Antwort enthielt keine gültige Zeichnung. Es wurde nichts geändert.',  // error: the answer had no usable drawing operation
  'ai.busy': 'Es läuft bereits eine Anfrage an das LLM. Warte, bis sie fertig ist.',  // error: the server handles one request to the LLM at a time
  'ai.notConfigured': 'Es ist kein Standard-LLM eingerichtet.',  // no LLM marked as default in the settings
  'ai.noModel': 'Trage das Modell dieses LLM unter „{settings}“ ein.',  // {settings}: label of the Configure LLM menu item
  'ai.refused': 'Das LLM hat die Anfrage abgelehnt.',  // error
  'ai.truncated': 'Die Antwort kam abgeschnitten an. Der Text wurde nicht geändert.',  // error: the answer hit the size limit
  'ai.network': 'Das LLM ist nicht erreichbar.',  // error: no connection or timeout
  'ai.error': 'Das LLM hat einen Fehler gemeldet: {detail}',  // error reported by the provider
  'topbar.settings': 'Einstellungen',
  'topbar.settingsLlm': 'LLM einrichten',
  'topbar.settingsBackup': 'Backup einrichten (Object Storage)',
  'settings.llm.title': 'LLM einrichten',
  'settings.llm.hint': 'API-Schlüssel für die Assistenten der Mindmaps, der Boards und der Skills, die das als Standard markierte LLM aufrufen. Sie werden nur auf dem Server gespeichert: Nach dem Speichern sind nur noch die letzten Zeichen zu sehen, und ins Backup gelangen sie nie.',
  'settings.llm.custom': 'Benutzerdefiniert (OpenAI-kompatibel)',
  'settings.llm.key': 'API-Schlüssel',
  'settings.llm.keyPlaceholder': 'Schlüssel einfügen',
  'settings.llm.model': 'Standardmodell',
  'settings.llm.modelPlaceholder': 'Optional',
  'settings.llm.baseUrl': 'Basis-URL (http:// oder https://)',
  'settings.llm.configured': 'Schlüssel gespeichert',
  'settings.llm.notConfigured': 'Kein Schlüssel',
  'settings.llm.removeConfirm': 'Schlüssel für {name} entfernen?',
  'settings.llm.removed': 'Schlüssel entfernt.',
  'settings.llm.default': 'Standard',
  'settings.llm.defaultNeedsKey': 'Speichere erst einen Schlüssel, bevor du diesen Anbieter als Standard wählst',
  'settings.llm.defaultSaved': '{name} ist jetzt das Standard-LLM.',
  'settings.secretSaved': 'Gespeichert ({hint}) – zum Beibehalten leer lassen',
  'settings.saved': 'Gespeichert.',
  'settings.remove': 'Entfernen',
  'settings.error': 'Fehler: {detail}',
  'settings.keyRequired': 'Gib den Schlüssel erneut ein: Er wurde für die vorherige Adresse gespeichert und wird nicht an eine neue Adresse gesendet.',  // a new address for a provider or for the backup, sent without its key
  'settings.busy': 'Es läuft bereits ein Backup oder eine Wiederherstellung.',
  'settings.backup.title': 'Backup im Object Storage',
  'settings.backup.hint': 'Automatisches Backup zu Wasabi (oder einem anderen S3-kompatiblen Speicher): Mindmaps, Boards, Skills und Anhänge in einer einzigen .tar.gz-Datei. API- und Speicherschlüssel sind nicht enthalten.',
  'settings.backup.region': 'Wasabi-Region',
  'settings.backup.regionPlaceholder': 'z. B. eu-central-2',
  'settings.backup.endpoint': 'Endpunkt (https://)',
  'settings.backup.bucket': 'Bucket',
  'settings.backup.prefix': 'Präfix (Ordner im Bucket)',
  'settings.backup.accessKey': 'Zugriffsschlüssel',
  'settings.backup.secretKey': 'Geheimer Schlüssel',
  'settings.backup.secretPlaceholder': 'Geheimen Schlüssel einfügen',
  'settings.backup.interval': 'Häufigkeit',
  'settings.backup.every6h': 'Alle 6 Stunden',
  'settings.backup.every12h': 'Alle 12 Stunden',
  'settings.backup.every24h': 'Einmal täglich',
  'settings.backup.every7d': 'Einmal wöchentlich',
  'settings.backup.keep': 'Anzahl aufbewahrter Backups',
  'settings.backup.enabled': 'Automatisches Backup aktiv (nur bei Änderungen)',
  'settings.backup.saved': 'Einstellungen gespeichert.',
  'settings.backup.invalid': 'Prüfe die Felder: Der Endpunkt muss mit https:// beginnen, und der Bucket darf nur Kleinbuchstaben, Ziffern, Punkte und Bindestriche enthalten.',
  'settings.backup.status': 'Status',
  'settings.backup.run': 'Jetzt sichern',
  'settings.backup.running': 'Backup läuft…',
  'settings.backup.notConfigured': 'Trage Endpunkt, Bucket und beide Schlüssel ein und speichere, um Backups zu nutzen.',
  'settings.backup.never': 'Noch kein Backup.',
  'settings.backup.lastSuccess': 'Letztes Backup: {when}',
  'settings.backup.lastError': 'Letzter Fehler ({when}): {error}',
  'settings.backup.list': 'Backups im Bucket',
  'settings.backup.loading': 'Wird geladen…',
  'settings.backup.empty': 'Noch keine Backups im Bucket.',
  'settings.backup.restoreConfirm': 'Backup vom {when} wiederherstellen?\n\nDabei werden alle aktuellen Mindmaps, Boards und Skills ersetzt. Vorher wird ein Backup des aktuellen Stands angelegt.',
  'settings.backup.restoring': 'Wiederherstellung läuft… (zuerst ein Backup des aktuellen Stands)',
};
