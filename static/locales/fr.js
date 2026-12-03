// UI strings in French, translated from the base dictionary (pt-BR).
// Keys: area.meaning. {name} is replaced at runtime and must appear unchanged in the translation.
// Key names (Ctrl, Shift, Alt, Tab, Esc, Del, Delete, Enter) are not translated.
export default {
  // ---- Common (same text in several places) ----
  'common.undo': 'Annuler (Ctrl+Z)',  // button tooltip
  'common.redo': 'Rétablir (Ctrl+Shift+Z)',  // button tooltip
  'footer.rights': 'Kikuchi Software - licence MIT - 2026',  // foot of the list, the settings and the login page
  'common.close': 'Fermer',  // tooltip of the × button
  'common.save': 'Enregistrer',  // button
  'common.delete': 'Supprimer',  // button (folder, document, topic, board element)
  'common.duplicate': 'Dupliquer',  // button / menu item
  'common.move': 'Déplacer',  // button: opens the "Move to" menu
  'common.rename': 'Renommer',  // button
  'common.restore': 'Restaurer',  // button (trash and version history)
  'common.moreOptions': 'Plus d’options',  // tooltip of the "…" button
  'common.link': 'Lien',  // web address attached to a topic or element
  'common.clickToRename': 'Cliquer pour renommer',  // tooltip on the document or folder title
  'common.imageTypeError': 'Utilisez une image PNG, JPG, GIF ou WEBP.',
  'key.space': 'Espace',  // name of the Space bar key

  // ---- Language selector ----
  'lang.select': 'Langue',  // tooltip and accessible label of the selector

  // ---- Top bar ----
  'topbar.docOptions': 'Options de la carte',  // tooltip of the "…" button next to the title (also used for boards)
  'topbar.back': 'Retour',  // Back of an open document (button in the skill bar; tooltip of the arrow in the top bar): goes to the list of documents of the same type
  'topbar.present': 'Présenter',  // tooltip: presentation mode
  'topbar.logout': 'Se déconnecter',  // tooltip: end the session
  'topbar.maps': 'Cartes',
  'topbar.boards': 'Tableaux',

  // ---- Autosave status (text at the top) ----
  'status.saved': 'Enregistré',
  'status.saving': 'Enregistrement…',
  'status.conflict': 'Document modifié dans un autre onglet — rechargez la page',
  'status.trashed': 'Document mis à la corbeille dans un autre onglet',
  'status.saveError': 'Échec de l’enregistrement — nouvelle tentative',

  // ---- Documents (mind map or board) ----
  'doc.centralTopic': 'Sujet central',  // text of the central topic of a new map
  'doc.untitledBoard': 'Tableau sans titre',  // title of a new board
  'doc.untitled': '(sans titre)',  // shown in the list for a document without a title
  'doc.copySuffix': ' (copie)',  // appended to the title when duplicating; keep the leading space
  'doc.moveToTrash': 'Mettre à la corbeille',  // menu item
  'doc.trashConfirmMap': 'Supprimer la carte « {title} » ? Elle sera placée dans la corbeille, d’où vous pourrez la restaurer.',
  'doc.trashConfirmBoard': 'Supprimer le tableau « {title} » ? Il sera placé dans la corbeille, d’où vous pourrez le restaurer.',
  'doc.unsavedLeaveConfirm': 'Ce document contient des modifications non enregistrées (l’enregistrement a échoué). Quitter quand même et les perdre ?',
  'doc.duplicateError': 'Impossible de dupliquer la carte.',  // also used for boards

  // ---- Document list (home page) ----
  'list.root': 'Mes documents',  // page title and name of the root folder (breadcrumb and "Move to" menu)
  'list.new': 'Nouveau',  // green button of a folder: opens the choice of what to create
  'list.newFolder': 'Nouveau dossier',  // button
  'list.newBoard': 'Nouveau tableau',  // button
  'list.newMap': 'Nouvelle carte',  // button
  'list.searchPlaceholder': 'Rechercher par nom',  // placeholder of the search field
  'list.filterType': 'Type de document',  // tooltip of the selector that filters the list by type of document
  'list.allTypes': 'Tous les types',  // first option of that selector: no filter
  'list.sortBy': 'Trier',  // tooltip of the sort selector
  'list.sortRecent': 'Modification la plus récente',
  'list.sortOldest': 'Modification la plus ancienne',
  'list.sortAz': 'Nom (A–Z)',
  'list.sortZa': 'Nom (Z–A)',
  'list.empty': 'Aucune carte pour l’instant. Créez la première.',
  'list.noMaps': 'Aucune carte pour l’instant.',
  'list.noBoards': 'Aucun tableau pour l’instant.',
  'list.emptyFolder': 'Ce dossier est vide.',
  'list.searchNoResults': 'Aucun résultat pour « {query} ».',
  'list.createMapError': 'Impossible de créer la carte.',
  'list.createBoardError': 'Impossible de créer le tableau.',

  // ---- Folders ----
  'folder.moveTo': 'Déplacer vers',  // title of the menu listing the destination folders
  'folder.newPrompt': 'Nom du nouveau dossier',  // prompt when creating
  'folder.renamePrompt': 'Nom du dossier',  // prompt when renaming
  'folder.deleteConfirm': 'Supprimer le dossier « {name} » ? Son contenu (cartes, tableaux et sous-dossiers) sera déplacé dans le dossier parent.',
  'folder.saveError': 'Impossible d’enregistrer les dossiers.',

  // ---- Trash ----
  'trash.title': 'Corbeille ({n})',  // {n}: number of documents
  'trash.deletedAt': 'supprimé le {date}',  // {date}: date and time, already formatted
  'trash.purge': 'Supprimer définitivement',  // button: permanent deletion
  'trash.purgeConfirm': 'Supprimer définitivement ? Cette action est irréversible.',

  // ---- Version history ----
  'history.title': 'Historique des versions',  // button tooltip and panel title
  'history.hint': 'Une copie toutes les 2 min d’édition · 50 dernières',
  'history.empty': 'Aucune version antérieure pour l’instant.',
  'history.entryOne': '{title} · 1 sujet',  // version with a single topic
  'history.entryMany': '{title} · {n} sujets',  // {n}: number of topics (0 or more than 1)
  'history.elementOne': '{title} · 1 élément',  // version of a board with a single element
  'history.elementMany': '{title} · {n} éléments',  // {n}: number of elements of the board (0 or more than 1)
  'history.restoreConfirm': 'Restaurer cette version ? (Ctrl+Z pour annuler)',
  'history.loadError': 'Impossible de charger cette version.',

  // ---- Export ----
  'export.title': 'Exporter',  // button tooltip
  'export.png': 'Image (PNG)',
  'export.pdf': 'PDF (imprimer / enregistrer)',
  'export.svg': 'Vectoriel (SVG)',
  'export.md': 'Texte (Markdown)',
  'export.error': 'Impossible d’exporter : {error}',
  'export.fileFallback': 'carte',  // exported file name when the title has no letters or digits

  // ---- Technical errors (inserted into {error} of other messages) ----
  'error.fileTooLarge': 'fichier de plus de 20 Mo',
  'error.invalidImage': 'image non valide',

  // ---- Presentation ----
  'present.prev': 'Précédent (←)',  // tooltip
  'present.next': 'Suivant (→ ou Espace)',  // tooltip
  'present.exit': 'Quitter (Esc)',  // tooltip: leave the presentation

  // ---- Zoom (map and board) ----
  'zoom.out': 'Zoom arrière',  // tooltip
  'zoom.in': 'Zoom avant',  // tooltip
  'zoom.reset': 'Réinitialiser le zoom (100 %)',  // tooltip of the button showing the current zoom
  'zoom.fit': 'Ajuster à l’écran',  // tooltip

  // ---- Map: toolbar above the selected topic (button tooltips) ----
  'map.toolbar.style': 'Couleur et forme',
  'map.toolbar.text': 'Style du texte',
  'map.toolbar.image': 'Image',
  'map.toolbar.icons': 'Icônes',
  'map.toolbar.ai': 'Demander au LLM à propos de ce sujet',  // tooltip of the logo in the bar of a selected topic
  'map.toolbar.group': 'Regrouper dans un cadre (Ctrl+G)',  // tooltip: with several topics selected, puts one border around them
  'map.toolbar.attachments': 'Pièces jointes',
  'map.toolbar.comments': 'Commentaires (Alt+Shift+C)',
  'map.toolbar.delete': 'Supprimer (Del)',
  'map.connect': 'Relier à un autre sujet',  // tooltip and menu item: create a connection (arrow) to another topic
  'map.addChild': 'Ajouter un sous-sujet (Tab)',  // tooltip of the "+" button
  'map.addSibling': 'Ajouter un sujet frère (Enter)',  // tooltip of the "+" button
  'map.hint.child': 'sous-sujet',  // short hint next to the Tab key: creates a child topic
  'map.hint.sibling': 'sujet frère',  // short hint next to the Enter key: creates a sibling topic
  'map.outline': 'Plan (Alt+Shift+O)',  // tooltip: view the map as an editable list
  'map.openError': 'Impossible d’ouvrir cette carte : son fichier est corrompu.',

  // ---- Map: topic menu ----
  'map.menu.child': 'Ajouter un sous-sujet',
  'map.menu.sibling': 'Ajouter un sujet frère',
  'map.menu.collapse': 'Replier / déplier',  // menu item and tooltip of the bullet in the outline
  'map.menu.focus': 'Focus sur cette branche',
  'map.menu.showBranchAs': 'Afficher la branche en',  // followed by the layout options
  'map.menu.copyBranch': 'Copier la branche',
  'map.menu.cutBranch': 'Couper la branche',
  'map.menu.pasteBranch': 'Coller la branche',

  // ---- Map: layout ----
  'map.layout.title': 'Disposition',  // selector tooltip
  'map.layout.map': 'Carte mentale',  // mind map (branches on both sides)
  'map.layout.org': 'Organigramme',
  'map.layout.list': 'Liste',

  // ---- Map: focus mode ----
  'map.focus.label': 'Focus :',  // followed by the name of the focused branch
  'map.focus.exit': 'Quitter le focus',  // button

  // ---- Map: topic image ----
  'map.image.drop': 'Déposez une image ici ou cliquez pour en choisir une',
  'map.image.formats': 'PNG, JPG, GIF ou WEBP · jusqu’à 20 Mo',
  'map.image.remove': 'Retirer l’image',
  'map.icons.left': 'Gauche',
  'map.icons.right': 'Droite',
  'map.icons.remove': 'Retirer les icônes',
  'map.image.addError': 'Impossible d’ajouter l’image : {error}',

  // ---- Map: topic attachments ----
  'map.attach.title': 'Pièces jointes',  // panel title
  'map.attach.add': 'Ajouter des fichiers',
  'map.attach.hint': 'Déposez ici ou cliquez · jusqu’à 20 Mo par fichier',
  'map.attach.remove': 'Retirer la pièce jointe',  // tooltip of the × button
  'map.attach.uploadError': 'Impossible d’envoyer le fichier : {error}',

  // ---- Map: topic comments ----
  'map.comment.placeholder': 'Ajouter un commentaire',  // field placeholder
  'map.comment.send': 'Envoyer (Enter)',  // tooltip
  'map.comment.delete': 'Supprimer le commentaire',  // tooltip of the × button

  // ---- Map: topic text style ----
  'map.text.bold': 'Gras (Ctrl+B)',  // tooltip
  'map.text.italic': 'Italique (Ctrl+I)',  // tooltip
  'map.text.size': 'Taille',
  'map.text.small': 'Petite',
  'map.text.medium': 'Moyenne',
  'map.text.large': 'Grande',
  'map.text.color': 'Couleur du texte',

  // ---- Map: topic link ----
  'map.url.placeholder': 'URL (https://…)',  // field placeholder: web address
  'map.url.invalid': 'Utilisez une URL en http:// ou https://',
  'map.url.remove': 'Retirer le lien',

  // ---- Map: "Color and shape" panel ----
  'map.style.tabShape': 'Forme',  // tab
  'map.style.tabBorder': 'Bordure',  // tab
  'map.style.tabLine': 'Ligne',  // tab: the line connecting the topic to its parent
  'map.style.themeColors': 'Couleurs du thème',
  'map.style.customColors': 'Couleurs personnalisées',
  'map.style.pickColor': 'Choisir une couleur',  // tooltip of the "+" button
  'map.style.auto': 'Automatique',  // swatch tooltip: automatic color (the branch's color)
  'map.style.noFill': 'Aucun remplissage',  // swatch tooltip
  'map.style.boundary': 'Entourer d’un contour',  // on/off switch: dashed area around the branch
  'map.style.borderColor': 'Couleur de la bordure',
  'map.style.lineColor': 'Couleur de la ligne (vers le parent)',
  'map.style.width': 'Épaisseur',  // of the border or the line
  'map.style.thin': 'Fine',
  'map.style.medium': 'Moyenne',
  'map.style.thick': 'Épaisse',
  'map.style.style': 'Style',  // of the border or the line: solid, dashed, dotted
  'map.style.solid': 'Continu',
  'map.style.dashed': 'Tirets',
  'map.style.dotted': 'Pointillés',

  // ---- Map: topic shape (tooltips) ----
  'map.shape.underline': 'Souligné',  // just an underline, no box
  'map.shape.rect': 'Rectangle',
  'map.shape.rounded': 'Arrondi',
  'map.shape.pill': 'Ellipse',
  'map.shape.cloud': 'Nuage',

  // ---- Map: connections between topics (free arrows) ----
  'map.link.color': 'Couleur',  // tooltip
  'map.link.startMarker': 'Extrémité de départ',  // tooltip: marker at the start of the connection
  'map.link.endMarker': 'Extrémité d’arrivée',  // tooltip: marker at the end of the connection
  'map.link.swap': 'Inverser le sens',  // tooltip
  'map.link.addLabel': 'Ajouter un libellé',  // menu item
  'map.link.delete': 'Supprimer la liaison',  // menu item
  'map.link.labelPrompt': 'Libellé de la liaison',  // prompt
  'map.group.name': 'Nom du groupe',  // tooltip: bar of the selected group
  'map.group.delete': 'Supprimer le cadre (les sujets restent)',  // tooltip: bar of the selected group
  'map.group.namePrompt': 'Nom du groupe',  // prompt
  'map.link.exitTop': 'Sortie par le haut',  // tooltip: side of the topic the connection leaves from
  'map.link.exitRight': 'Sortie par la droite',
  'map.link.exitBottom': 'Sortie par le bas',
  'map.link.exitLeft': 'Sortie par la gauche',

  // ---- Board: tools (tooltips; shortcut keys in parentheses) ----
  'board.tool.hand': 'Main (H ou Espace)',
  'board.tool.select': 'Sélection (V ou 1)',
  'board.tool.rectangle': 'Rectangle (R ou 2)',
  'board.tool.diamond': 'Losange (D ou 3)',
  'board.tool.ellipse': 'Ellipse (O ou 4)',
  'board.tool.arrow': 'Flèche (A ou 5)',
  'board.tool.line': 'Ligne (L ou 6)',
  'board.tool.freedraw': 'Crayon (P ou 7)',
  'board.tool.text': 'Texte (T ou 8)',
  'board.tool.note': 'Note adhésive (N)',
  'board.tool.eraser': 'Gomme (E ou 0)',
  'board.tool.more': 'Plus d’outils',
  'board.tool.image': 'Insérer une image',  // menu item
  'board.tool.bucket': 'Pot de peinture',  // menu item
  'board.tool.lasso': 'Sélection au lasso',  // menu item
  'board.tool.laser': 'Pointeur laser',  // menu item

  // ---- Board: style panel ----
  'board.props.stroke': 'Trait',  // stroke color
  'board.props.background': 'Fond',  // background color
  'board.props.noBackground': 'Transparent',  // tooltip of the transparent swatch
  'board.props.fill': 'Remplissage',
  'board.props.fillHachure': 'Hachures',
  'board.props.fillSolid': 'Uni',
  'board.props.width': 'Épaisseur du trait',  // of the stroke
  'board.props.widthThin': 'Fin',
  'board.props.widthMedium': 'Épais',
  'board.props.widthThick': 'Très épais',
  'board.props.strokeStyle': 'Style du trait',
  'board.props.strokeSolid': 'Continu',
  'board.props.strokeDashed': 'Tirets',
  'board.props.strokeDotted': 'Pointillés',
  'board.props.roughness': 'Irrégularité',  // how "hand-drawn" the stroke looks
  'board.props.roughArchitect': 'Architecte',  // straight, precise stroke
  'board.props.roughArtist': 'Artiste',  // slightly irregular
  'board.props.roughCartoonist': 'Caricaturiste',  // very irregular
  'board.props.fontFamily': 'Police',
  'board.props.fontHand': 'Manuscrite',
  'board.props.fontNormal': 'Normale',
  'board.props.fontCode': 'Code',  // monospaced font
  'board.props.fontSize': 'Taille de police',
  'board.props.sizeS': 'S',  // abbreviation of "small" (button label)
  'board.props.sizeM': 'M',  // abbreviation of "medium"
  'board.props.sizeL': 'L',  // abbreviation of "large"
  'board.props.sizeXL': 'XL',  // abbreviation of "extra large"
  'board.props.textAlign': 'Alignement du texte',
  'board.props.alignLeft': 'Gauche',
  'board.props.alignCenter': 'Centre',
  'board.props.alignRight': 'Droite',
  'board.props.opacity': 'Opacité',
  'board.props.layers': 'Calques',  // stacking order
  'board.props.toBack': 'Mettre à l’arrière-plan',
  'board.props.backward': 'Reculer',
  'board.props.forward': 'Avancer',
  'board.props.toFront': 'Mettre au premier plan',
  'board.props.align': 'Aligner',  // with two or more elements selected
  'board.props.alignH': 'Centrer horizontalement',  // tooltip: the elements get the same vertical axis
  'board.props.alignV': 'Centrer verticalement',  // tooltip: the elements get the same horizontal axis
  'board.props.actions': 'Actions',
  'board.props.link': 'Lien (Ctrl+K)',  // tooltip

  // ---- Board: bottom bar and messages ----
  'board.zoomOut': 'Zoom arrière (Ctrl −)',  // tooltip
  'board.zoomIn': 'Zoom avant (Ctrl +)',  // tooltip
  'board.openError': 'Impossible d’ouvrir ce tableau : son fichier est corrompu.',
  'board.image.insertError': 'Impossible d’insérer l’image : {error}',
  'board.link.prompt': 'URL du lien (laisser vide pour le retirer)',  // prompt
  'board.link.invalid': 'Utilisez une URL en http ou https.',

  // ---- Board: shortcuts help (the …Keys keys are the key column) ----
  'board.help.button': 'Raccourcis (?)',  // button tooltip
  'board.help.title': 'Raccourcis du tableau',
  'board.help.panKeys': 'H / Espace',
  'board.help.pan': 'Déplacer le canevas',
  'board.help.selectKeys': 'V ou 1',
  'board.help.select': 'Sélection',
  'board.help.rectangleKeys': 'R ou 2',
  'board.help.rectangle': 'Rectangle',
  'board.help.diamondKeys': 'D ou 3',
  'board.help.diamond': 'Losange',
  'board.help.ellipseKeys': 'O ou 4',
  'board.help.ellipse': 'Ellipse',
  'board.help.arrowKeys': 'A ou 5',
  'board.help.arrow': 'Flèche',
  'board.help.lineKeys': 'L ou 6',
  'board.help.line': 'Ligne',
  'board.help.freedrawKeys': 'P ou 7',
  'board.help.freedraw': 'Crayon',
  'board.help.image': 'Insérer une image (ou la coller avec Ctrl+V, ou faire glisser le fichier sur le canevas)',
  'board.help.laser': 'Pointeur laser : une traînée qui s’efface d’elle-même (non enregistrée)',
  'board.help.lasso': 'Sélection au lasso : contour à main levée (Shift ajoute à la sélection)',
  'board.help.bucket': 'Pot de peinture : remplit le fond de la forme (ou colore la ligne ou le texte)',
  'board.help.textKeys': 'T ou 8',
  'board.help.text': 'Texte (ou double-clic) ; Enter insère un saut de ligne, Esc ou un clic à l’extérieur termine la saisie',
  'board.help.note': 'Note adhésive : cliquez pour la créer et commencez à écrire ; le texte revient à la ligne à l’intérieur',
  'board.help.eraserKeys': 'E ou 0',
  'board.help.eraser': 'Gomme',
  'board.help.undoRedo': 'Annuler / rétablir',
  'board.help.duplicate': 'Dupliquer',
  'board.help.clipboard': 'Copier / couper / coller (aussi entre onglets et avec d’autres applications)',
  'board.help.selectAll': 'Tout sélectionner',
  'board.help.link': 'Lien sur l’élément (cliquez sur l’icône pour l’ouvrir)',
  'board.help.delete': 'Supprimer',
  'board.help.nudgeKeys': 'Touches fléchées',  // the keyboard arrow keys
  'board.help.nudge': 'Déplacer de 1 px (Shift : 10)',
  'board.help.layerStep': 'Avancer / reculer',
  'board.help.layerEnds': 'Mettre au premier plan / à l’arrière-plan',
  'board.help.zoomKeys': 'Ctrl+molette, Ctrl ±',  // wheel = the mouse wheel
  'board.help.zoom': 'Zoom',

  // ---- Login page ----
  'login.title': 'Connexion · Brainstorm',  // tab title; "Brainstorm" is the app name, not translated
  'login.user': 'Nom d’utilisateur',  // field label
  'login.password': 'Mot de passe',  // field label
  'login.submit': 'Se connecter',  // button
  'login.wrongCredentials': 'Nom d’utilisateur ou mot de passe incorrect.',
  'login.tooManyAttempts': 'Trop de tentatives infructueuses. Patientez quelques minutes, puis réessayez.',
  'login.failed': 'Échec de la connexion (HTTP {status}).',
  'login.noConnection': 'Impossible de joindre le serveur.',
  'topbar.skills': 'Skills',
  'list.newSkill': 'Nouveau skill',
  'list.noSkills': 'Aucun skill pour l’instant.',
  'doc.untitledSkill': 'Skill sans titre',
  'doc.trashConfirmSkill': 'Mettre le skill « {title} » à la corbeille ?',
  'list.createSkillError': 'Impossible de créer le skill.',
  'skill.template': '# {title}\n\n## Quand l’utiliser\n\n## Instructions\n',
  'skill.edit': 'Édition',
  'skill.split': 'Divisé',
  'skill.preview': 'Aperçu',
  'skill.saveVersion': 'Enregistrer une version',
  'skill.versions': 'Versions',
  'skill.versionLabelPrompt': 'Nom de la version (facultatif) :',
  'skill.versionSaved': 'Version enregistrée',
  'skill.versionError': 'Impossible d’enregistrer la version.',
  'skill.compare': 'Comparer',
  'skill.closeCompare': 'Fermer la comparaison',
  'skill.restoreConfirm': 'Restaurer cette version ? Le texte actuel reste enregistré dans l’historique.',
  'skill.diffTooLarge': 'Texte trop volumineux pour être comparé.',
  'skill.chars': '{n} caractères',
  'skill.addTag': 'Ajouter une étiquette',
  'skill.removeTag': 'Retirer l’étiquette {tag}',
  'skill.noVersions': 'Aucune version pour l’instant.',
  'skill.copy': 'Copier',  // button: copies the Markdown of the skill
  'skill.copied': 'Markdown copié',  // shown on the Copy button for a moment
  'skill.download': 'Télécharger .md',  // link: downloads the skill as a .md file
  'topbar.notes': 'Notes',  // top menu and title of the wall of notes
  'list.newNote': 'Nouvelle note',
  'list.createNoteError': 'Impossible de créer la note.',
  'doc.trashConfirmNote': 'Déplacer la note « {title} » vers la corbeille ?',
  'notes.search': 'Rechercher dans les notes',
  'notes.pinned': 'Épinglées',
  'notes.others': 'Autres',
  'notes.empty': 'Aucune note pour l’instant. Créez la première.',
  'notes.noResults': 'Aucune note trouvée.',
  'notes.allTags': 'Toutes',
  'notes.moreItems': '+ {n} éléments',  // on a card: items of the list that do not fit
  'note.title': 'Titre',
  'note.text': 'Écrivez une note…',
  'note.item': 'Élément de la liste',
  'note.removeItem': 'Retirer l’élément',
  'note.pin': 'Épingler la note',
  'note.unpin': 'Désépingler la note',
  'note.color': 'Couleur',
  'note.noColor': 'Sans couleur',
  'note.remind': 'Rappel',
  'note.remind.today': 'Plus tard aujourd’hui',
  'note.remind.tomorrow': 'Demain',
  'note.remind.nextWeek': 'La semaine prochaine',
  'note.remind.pick': 'Choisir la date et l’heure',
  'note.remind.set': 'Définir',
  'note.remind.remove': 'Supprimer le rappel',
  'note.remind.hint': 'L’avis s’affiche tant que Brainstorm est ouvert dans le navigateur.',  // under the reminder choices
  'note.remind.toast': 'Rappel : {title}',  // notice shown when a reminder comes due
  'note.remind.open': 'Ouvrir',
  'note.image': 'Image',
  'note.removeImage': 'Retirer l’image',
  'note.imageError': 'Impossible d’envoyer l’image : {error}',  // the image could not be uploaded
  'note.toList': 'Afficher les cases à cocher',  // button: turns the text into a list of items to tick
  'note.toText': 'Masquer les cases à cocher',  // button: turns the list back into text
  'ai.title': 'Demander au LLM',  // title of the request to the LLM and tooltip of the floating logo that opens it
  'ai.using': 'Avec {llm}',  // the default LLM and its model, shown in the request
  'ai.skillPlaceholder': 'Que voulez-vous créer ou modifier dans ce skill ?',  // empty request box, on a skill
  'ai.skillHint': 'Tout le Markdown est envoyé avec la demande. La réponse remplace le texte ; l’ancien reste dans l’historique des versions.',  // what is sent and what happens to the text, on a skill
  'ai.send': 'Envoyer',  // button
  'ai.cancel': 'Annuler',  // button
  'ai.working': 'Traitement en cours…',  // beside the spinner, while the LLM answers
  'ai.done': 'Texte mis à jour par le LLM',  // status after the answer became the text
  'ai.usage': 'Entrée : {input} tokens · Sortie : {output} tokens',  // what the last request to the LLM cost, shown beside the floating logo
  'ai.cleaned': '{n} caractères cachés retirés de la réponse',  // beside the cost: control, bidirectional or invisible characters the server took out of the answer
  'ai.boardPlaceholder': 'Que voulez-vous dessiner ou modifier sur ce tableau ?',  // empty request box, on a board
  'ai.boardHint': 'Un résumé des formes (position, taille et texte) est envoyé avec la demande ; les images ne le sont pas. Le LLM peut créer, modifier et supprimer des formes. Ctrl+Z annule.',  // what is sent and what the LLM may do, on a board
  'ai.boardConfirm': 'La réponse modifie {changed} et supprime {deleted} formes existantes. L’appliquer ?',  // asked before applying an answer that touches existing shapes
  'ai.declined': 'Rien n’a été appliqué.',  // the person refused the question asked before applying (board or map)
  'ai.boardDone': 'Formes : {added} créées, {changed} modifiées, {deleted} supprimées',  // beside the logo: what the answer did to the board
  'ai.boardNamed': 'Nom du tableau : {title}',  // beside the logo: an untitled board took the title of the drawing
  'ai.mapPlaceholder': 'Que voulez-vous créer ou modifier dans cette carte ?',  // empty request box, on a map
  'ai.mapHint': 'Les textes des sujets sont envoyés avec la demande ; les images, pièces jointes, commentaires et liens ne le sont pas. Le LLM peut créer, modifier, déplacer et supprimer des sujets. Ctrl+Z annule.',  // what is sent and what the LLM may do, on a map
  'ai.mapConfirm': 'La réponse modifie {changed} et supprime {deleted} sujets existants. L’appliquer ?',  // asked before applying an answer that touches existing topics
  'ai.mapDone': 'Sujets : {added} créés, {changed} modifiés, {deleted} supprimés',  // beside the logo: what the answer did to the map
  'ai.nodePlaceholder': 'Que voulez-vous faire de ce sujet ?',  // empty request box, asked about one topic
  'ai.nodeHint': 'La demande ne porte que sur « {topic} » et ce qui se trouve en dessous. Les textes de cette branche et les titres au-dessus sont envoyés avec elle ; les images, pièces jointes, commentaires et liens ne le sont pas. Ctrl+Z annule.',  // what is sent and what may change when the request is about one topic; {topic}: its text
  'ai.rejected': '{n} opérations non valides écartées',  // beside the logo: operations of the answer the server refused
  'ai.noDrawing': 'La réponse ne contenait aucun dessin valide. Rien n’a été modifié.',  // error: the answer had no usable drawing operation
  'ai.busy': 'Une demande au LLM est déjà en cours. Attendez qu’elle se termine.',  // error: the server handles one request to the LLM at a time
  'ai.notConfigured': 'Aucun LLM par défaut n’est configuré.',  // no LLM marked as default in the settings
  'ai.noModel': 'Indiquez le modèle de ce LLM dans « {settings} ».',  // {settings}: label of the Configure LLM menu item
  'ai.refused': 'Le LLM a refusé la demande.',  // error
  'ai.truncated': 'La réponse est arrivée tronquée. Le texte n’a pas été modifié.',  // error: the answer hit the size limit
  'ai.network': 'Impossible de joindre le LLM.',  // error: no connection or timeout
  'ai.error': 'Le LLM a renvoyé une erreur : {detail}',  // error reported by the provider
  'topbar.settings': 'Paramètres',
  'topbar.settingsLlm': 'Configurer les LLM',
  'topbar.settingsBackup': 'Configurer la sauvegarde (Object Storage)',
  'settings.llm.title': 'Configurer les LLM',
  'settings.llm.hint': 'Clés API utilisées par les assistants des cartes, des tableaux et des skills, qui appellent le LLM marqué par défaut. Elles sont stockées uniquement sur le serveur : une fois enregistrées, seuls leurs derniers caractères sont affichés, et elles ne sont jamais incluses dans la sauvegarde.',
  'settings.llm.custom': 'Personnalisé (compatible OpenAI)',
  'settings.llm.key': 'Clé API',
  'settings.llm.keyPlaceholder': 'Collez la clé',
  'settings.llm.model': 'Modèle par défaut',
  'settings.llm.modelPlaceholder': 'Facultatif',
  'settings.llm.baseUrl': 'URL de base (http:// ou https://)',
  'settings.llm.configured': 'Clé enregistrée',
  'settings.llm.notConfigured': 'Aucune clé',
  'settings.llm.removeConfirm': 'Supprimer la clé {name} ?',
  'settings.llm.removed': 'Clé supprimée.',
  'settings.llm.default': 'Par défaut',
  'settings.llm.defaultNeedsKey': 'Enregistrez une clé avant de le choisir par défaut',
  'settings.llm.defaultSaved': '{name} est désormais le LLM par défaut.',
  'settings.secretSaved': 'Enregistrée ({hint}) — laisser vide pour la conserver',
  'settings.saved': 'Enregistré.',
  'settings.remove': 'Supprimer',
  'settings.error': 'Erreur : {detail}',
  'settings.keyRequired': 'Saisissez la clé à nouveau : elle a été enregistrée pour l’adresse précédente et n’est pas envoyée à une nouvelle adresse.',  // a new address for a provider or for the backup, sent without its key
  'settings.busy': 'Une sauvegarde ou une restauration est déjà en cours.',
  'settings.backup.title': 'Sauvegarde sur Object Storage',
  'settings.backup.hint': 'Sauvegarde automatique vers Wasabi (ou un autre stockage compatible S3) : cartes, tableaux, skills et pièces jointes dans un seul fichier .tar.gz. Les clés API et les clés du stockage n’y figurent pas.',
  'settings.backup.region': 'Région Wasabi',
  'settings.backup.regionPlaceholder': 'p. ex. eu-central-2',
  'settings.backup.endpoint': 'Endpoint (https://)',
  'settings.backup.bucket': 'Bucket',
  'settings.backup.prefix': 'Préfixe (dossier dans le bucket)',
  'settings.backup.accessKey': 'Clé d’accès',
  'settings.backup.secretKey': 'Clé secrète',
  'settings.backup.secretPlaceholder': 'Collez la clé secrète',
  'settings.backup.interval': 'Fréquence',
  'settings.backup.every6h': 'Toutes les 6 heures',
  'settings.backup.every12h': 'Toutes les 12 heures',
  'settings.backup.every24h': 'Une fois par jour',
  'settings.backup.every7d': 'Une fois par semaine',
  'settings.backup.keep': 'Sauvegardes à conserver',
  'settings.backup.enabled': 'Sauvegarde automatique activée (seulement en cas de modification)',
  'settings.backup.saved': 'Paramètres enregistrés.',
  'settings.backup.invalid': 'Vérifiez les champs : l’endpoint doit commencer par https:// et le nom du bucket ne peut contenir que des minuscules, des chiffres, des points et des tirets.',
  'settings.backup.status': 'État',
  'settings.backup.run': 'Sauvegarder maintenant',
  'settings.backup.running': 'Sauvegarde en cours…',
  'settings.backup.notConfigured': 'Pour utiliser les sauvegardes, renseignez l’endpoint, le bucket et les deux clés, puis enregistrez.',
  'settings.backup.never': 'Aucune sauvegarde pour l’instant.',
  'settings.backup.lastSuccess': 'Dernière sauvegarde : {when}',
  'settings.backup.lastError': 'Dernière erreur ({when}) : {error}',
  'settings.backup.list': 'Sauvegardes dans le bucket',
  'settings.backup.loading': 'Chargement…',
  'settings.backup.empty': 'Aucune sauvegarde dans le bucket pour l’instant.',
  'settings.backup.restoreConfirm': 'Restaurer la sauvegarde du {when} ?\n\nCette opération remplace toutes les cartes, tous les tableaux et tous les skills actuels. L’état actuel est d’abord sauvegardé.',
  'settings.backup.restoring': 'Restauration… (l’état actuel est d’abord sauvegardé)',
};
