<p align="center">
  <img src="static/favicon.svg" alt="Brainstorm-Logo" width="180"><br>
  <img src="screenshots/wordmark.svg" alt="Brainstorm" height="72">
</p>

<div align="center">

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [日本語](README.ja.md) · [Français](README.fr.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · **Deutsch** · [Avañe'ẽ](README.gn.md)

Mindmaps, Zeichen-Boards, Notizen und Skills (Markdown-Texte für LLMs, mit Vorschau, Tags und benannten
Versionen) für den persönlichen Gebrauch, die auf deinem eigenen Rechner laufen.

Keine Abhängigkeiten: Der Server besteht aus der Python-Standardbibliothek plus SQLite, das Frontend
aus reinem JavaScript. Die Oberfläche gibt es auf Englisch, Portugiesisch (Brasilien), Spanisch,
Japanisch, Französisch, Chinesisch (vereinfacht), Russisch, Deutsch und Guarani.

</div>

## Funktionen

### Mindmaps

![Mindmap mit farbigen Zweigen, Emoji-Symbolen, Gruppen, einem Kommentar und einem Link](screenshots/de/map.png)

Ein Mindmap-Editor, der sich ganz über die Tastatur bedienen lässt: `Tab` fügt ein Unterthema hinzu,
`Enter` ein Geschwisterthema, und mit den Pfeiltasten bewegst du dich durch die Mindmap.

- **Themen:** Text, Farbe, Form, Rahmen- und Linienstil, Emoji-Symbole, Bilder, Anhänge, Kommentare
  und ein Weblink pro Thema; Zweige lassen sich ein- und ausklappen und per Drag & Drop neu
  anordnen.
- **Verbindungen zwischen Themen:** Verbinde zwei beliebige Themen durch eine geschwungene
  Verbindung mit eigener Farbe und eigenen Pfeilspitzen an den Enden.
- **Mehrfachauswahl und Gruppen:** `Ctrl`+Klick wählt mehrere Themen aus, um sie gemeinsam zu
  gestalten, zu verschieben, zu kopieren oder zu löschen; `Ctrl+G` zieht einen Rahmen um sie, mit
  eigenem Namen und eigener Farbe.
- **Fokus und Präsentation:** Fokussiere einen Zweig, als wäre er die ganze Mindmap, oder
  präsentiere die Mindmap Thema für Thema.
- **Verlauf:** Rückgängig und Wiederholen sowie ein Versionsverlauf, der alle 2 Minuten
  Bearbeitungszeit eine Kopie anlegt (die letzten 50) und jede davon wiederherstellen kann.
- **Kopieren und Einfügen:** `Ctrl+C` / `Ctrl+X` / `Ctrl+V` funktionieren zwischen Mindmaps und mit
  anderen Programmen (ein Zweig wird zur eingerückten Liste, eine eingerückte Liste zum Zweig).
- **Export:** PNG, SVG, PDF und Markdown.
- **Das LLM fragen:** Das schwebende Logo öffnet eine Anfrage auf der Mindmap. Die Texte der Themen
  werden mitgesendet (niemals Bilder, Anhänge, Kommentare oder Links), und die Antwort ist eine
  Liste von Operationen: Das LLM kann Themen erstellen, umbenennen, gestalten, verschieben und
  löschen sowie zwei davon verbinden. Eine Antwort, die vorhandene Themen berührt, fragt vorher
  nach, und ein Strg+Z macht alles rückgängig. Dieselbe Anfrage, aus der Leiste eines ausgewählten
  Themas geöffnet, gilt nur für dieses Thema und seinen Zweig.

Drei Layouts, zwischen denen du jederzeit wechseln kannst – Mindmap, Organigramm und Liste:

![Derselbe Editor im Layout „Organigramm“](screenshots/de/map-org.png)

Der Gliederungsmodus zeigt dieselbe Mindmap als bearbeitbare, eingerückte Liste:

![Gliederungsmodus](screenshots/de/outline.png)

Der Assistent baut und ordnet die Mindmap auf Anfrage:

![Anfrage an das LLM zu einer Mindmap: das gewählte LLM und Modell sowie der Prompt](screenshots/de/map-assistant.png)

Aus der Leiste eines ausgewählten Themas gilt die Anfrage nur für dieses Thema:

![Ein ausgewähltes Thema mit seiner Leiste, in der das Logo des Assistenten das LLM nur zu diesem Thema fragt](screenshots/de/map-topic-bar.png)

### Boards

![Board mit handgezeichneten Formen, Pfeilen, Haftnotizen und dem Stilbereich](screenshots/de/board.png)

Ein Whiteboard im handgezeichneten Look, für Diagramme und Skizzen.

- **Werkzeuge:** Rechteck, Raute, Ellipse, Pfeil, Linie, Stift, Text, Haftnotiz, Bild, Radierer,
  Farbeimer, Lasso-Auswahl und ein Laserpointer – jedes mit einem Tastenkürzel aus nur einer Taste.
- **Stilbereich:** Strich- und Hintergrundfarbe, Füllung, Strichstärke und Strichstil,
  Strichführung, Deckkraft, Textausrichtung und Schriftart, Reihenfolge der Ebenen sowie ein Weblink
  pro Element.
- **Zeichenfläche:** unendlich groß, mit Verschieben und Zoom; das Board öffnet sich genau dort
  wieder, wo du es verlassen hast.
- **Kopieren und Einfügen:** zwischen Boards, außerdem Bilder oder Text aus anderen Programmen.
- **Export:** PNG und SVG.
- **Rückgängig, Verlauf und Präsentation:** Die obere Leiste bietet Rückgängig und Wiederholen, den
  Versionsverlauf (jede gespeicherte Version lässt sich wiederherstellen) und ▶, das das Board im
  Vollbild zeigt, an die Zeichnung angepasst und mit dem Laserpointer in der Hand.
- **Das LLM fragen:** Dasselbe schwebende Logo öffnet eine Anfrage auf dem Board. Eine
  Zusammenfassung der Formen (Position, Größe und Text, niemals Bilder) wird mitgesendet, und die
  Antwort ist eine Liste von Zeichenoperationen: Das LLM kann Formen, Notizen, Texte und Pfeile
  erstellen und Vorhandenes ändern oder löschen. Eine Antwort, die vorhandene Formen berührt, fragt
  vorher nach, und ein Strg+Z macht alles rückgängig.

Der Assistent zeichnet auf Anfrage, zusätzlich zu dem, was schon auf dem Board ist:

![Anfrage an das LLM zu einem Board: das gewählte LLM und Modell sowie der Prompt](screenshots/de/board-assistant.png)

### Skills

![Skill-Editor: links Markdown, rechts die Live-Vorschau](screenshots/de/skill.png)

Skills sind Markdown-Dateien, die als Anweisungen für LLMs gedacht sind – eine persönliche
Bibliothek aus Prompts und Abläufen.

- **Editor:** die Modi „Bearbeiten“, „Geteilt“ und „Vorschau“. Der Markdown-Bereich zeigt
  Zeilennummern, hebt die aktuelle Zeile hervor und färbt Überschriften, Listen, Zitate und Code.
  Die Vorschau ist ein Blatt, das sich beim Tippen aktualisiert und niemals Skripte ausführt oder
  Bilder aus dem Netz lädt.
- **Nebeneinander:** Editor und Vorschau scrollen gemeinsam; der Block unter dem Cursor wird in der
  Vorschau markiert, und ein Klick in die Vorschau setzt den Cursor in die zugehörige Quellzeile.
- **Kopieren und herunterladen:** „Kopieren“ legt das Markdown in die Zwischenablage, und „.md
  herunterladen“ speichert es als Datei mit dem Namen des Skills.
- **Das LLM fragen:** Das schwebende Logo unten rechts öffnet eine Anfrage an das Standard-LLM der
  Einstellungen. Das gesamte Markdown wird mitgesendet, und die Antwort ersetzt den Text; der
  bisherige Text bleibt im Versionsverlauf. Die Anfrage zeigt, welches LLM und welches Modell
  antworten, und danach, wie viele Tokens hinein- und herausgingen.
- **Tags:** Füge Tags als Chips hinzu; sie erscheinen in der Liste und werden von der Suche
  gefunden.
- **Versionen:** Zusätzlich zum automatischen Verlauf legt „Version speichern“ eine benannte Version
  ab, die nie automatisch gelöscht wird.

Der Assistent sendet den Skill und deine Anfrage an das Standard-LLM, und die Antwort wird zum Text:

![Anfrage an das LLM zu einem Skill: das gewählte LLM und Modell sowie der Prompt](screenshots/de/skill-assistant.png)

Jede Version lässt sich Zeile für Zeile mit dem aktuellen Text vergleichen und wiederherstellen (der
aktuelle Text wandert vorher in den Verlauf):

![Vergleich einer gespeicherten Version mit dem aktuellen Text](screenshots/de/skill-versions.png)

Während des Vergleichs scrollen Editor und Vergleich ebenfalls gemeinsam, und die Zeile unter dem
Cursor wird im Vergleich markiert.

### Notizen

![Notizwand: farbige Zettel mit Listen zum Abhaken, Tags und einer Erinnerung](screenshots/de/notes.png)

Notizen sind Klebezettel für alles, was keine Mindmap braucht: ein Gedanke, eine Einkaufsliste,
etwas zum Merken.

- **Wand:** Jede Notiz ist ein farbiger Zettel; angepinnte stehen vorn. Die Suche durchsucht Titel,
  Texte, Einträge und Tags, und ein Tag filtert die Wand. Ziehe eine Notiz auf eine andere, um die
  Wand neu zu ordnen; sie nutzt die ganze Fensterbreite.
- **Text oder Liste:** Eine Notiz ist freier Text oder eine Liste zum Abhaken und wechselt zwischen
  beidem; ein Eintrag lässt sich direkt auf dem Zettel abhaken.
- **Farbe, Pin, Tags und Bild:** elf Farben, ein Pin, der die Notiz oben hält, Tags und ein Bild pro
  Notiz. Ein Bild aus der Zwischenablage lässt sich direkt in die Notiz einfügen.
- **Erinnerung:** später heute, morgen, nächste Woche oder zu Datum und Uhrzeit; der Hinweis
  erscheint, solange Brainstorm im Browser geöffnet ist.
- **Wie jedes Dokument:** Notizen liegen in Ordnern, erscheinen in Liste und Suche, wandern in den
  Papierkorb, haben Versionsverlauf, Rückgängig und Wiederholen und lassen sich als Markdown
  exportieren.

![Eine geöffnete Notiz: eine Liste mit abgehakten Einträgen, einer Erinnerung und einem Tag](screenshots/de/note.png)

### Dokumente und Ordner

![Dokumentliste mit Ordnern, Tags, Suche und Sortierung](screenshots/de/list.png)

Die Startseite zeigt alles, was du hast: Mindmaps, Boards und Skills, geordnet in Ordnern und
Unterordnern.

- **Ordner:** anlegen, direkt an Ort und Stelle umbenennen, verschieben (per Menü oder Drag & Drop)
  und löschen; Dokumente in einem gelöschten Ordner rücken eine Ebene nach oben.
- **Suchen und sortieren:** Suche nach Namen (bei Skills auch nach Tags) über alle Ordner hinweg,
  den Papierkorb eingeschlossen; Sortierung nach letzter Änderung oder nach Name. Eine Auswahl
  filtert den geöffneten Ordner nach Dokumenttyp.
- **Mindmaps / Boards / Skills / Notizen:** Jeder Link in der oberen Leiste listet alle Dokumente
  dieser Art samt ihrem Ordner auf. In einem Ordner legt die grüne Schaltfläche **Neu** dort eine
  Mindmap, ein Board, einen Skill oder eine Notiz an.
- **Listen nach Art:** Die Liste aller Mindmaps, Boards oder Skills hat eine grüne Schaltfläche, die
  ein Dokument dieser Art anlegt, und ein geöffnetes Dokument hat einen Zurück-Pfeil, der zur Liste
  seiner Art führt.
- **Duplizieren, Papierkorb und Wiederherstellen:** Vor dem Löschen wird nachgefragt; das Dokument
  landet im Papierkorb, aus dem es wiederhergestellt oder endgültig gelöscht werden kann.

### Automatisches Backup

![Backup-Einstellungen mit der Liste der Backups im Bucket](screenshots/de/settings-backup.png)

Sichert die Datenbank und die Anhänge bei Wasabi oder einem anderen S3-kompatiblen Speicher, nach
Zeitplan und nur, wenn sich etwas geändert hat. Die Wiederherstellung braucht zwei Klicks, sichert
vorher den aktuellen Stand und gelingt ganz oder gar nicht. Details unter
[Automatisches Backup zu Wasabi](#automatisches-backup-zu-wasabi-oder-einem-anderen-s3).

### LLM-API-Schlüssel

![LLM-Einstellungen: eine Karte pro Anbieter, der Standardanbieter ist hervorgehoben](screenshots/de/settings-llm.png)

Speichert API-Schlüssel für Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter oder einen
OpenAI-kompatiblen Server, mit einem Standardmodell pro Anbieter und einem Standardanbieter. Die
Schlüssel bleiben auf dem Server – die Oberfläche zeigt nur ihre letzten Zeichen – und werden von
den Assistenten der Mindmaps, der Boards und der Skills verwendet, die ihre Anfragen an den
Standardanbieter schicken. Für Anthropic ist ein Standardmodell eingebaut; bei den anderen Anbietern
muss das Modell eingetragen werden.

### Anmeldung und Sprachen

![Anmeldeseite](screenshots/de/login.png)

Eine optionale Anmeldung schützt die App (siehe [Anmeldung](#anmeldung)). Die Oberfläche gibt es auf
Englisch, Portugiesisch (Brasilien), Spanisch, Japanisch, Französisch, Chinesisch (vereinfacht),
Russisch, Deutsch und Guarani; umschalten lässt sie sich in der oberen Leiste und auf der
Anmeldeseite.

## Mit Docker ausführen

```bash
mkdir -p data                  # vor dem ersten Start: sonst legt Docker den Ordner als root an
docker compose up -d --build
```

Öffne http://127.0.0.1:8080. Deine Daten liegen in `./data` (Mindmaps, Boards, Anhänge, Verlauf,
Papierkorb und Ordner). Zum Beenden: `docker compose down`. Nach Änderungen am Code führst du
`docker compose up -d --build` erneut aus.

Der Container belegt Port 8080 auf deinem Rechner und kann daher neben `python3 app.py` (Port 8000)
laufen. Zeigt `docker ps` eine leere Spalte PORTS, war Port 8080 beim Start des Containers schon
belegt. Gib den Port frei und führe `docker compose up -d --force-recreate` aus.

Anderer Port: Ändere die erste Zahl von `127.0.0.1:8080:8000` in `docker-compose.yml` (die zweite,
8000, ist der Port im Container und bleibt, wie sie ist).

**Achtung:** Die App spricht unverschlüsseltes HTTP (Passwort und Daten werden im Klartext
übertragen) und antwortet nur auf `127.0.0.1` und `localhost`. Um sie von einem anderen Rechner aus
zu erreichen, nutze einen SSH-Tunnel (`ssh -L 8080:127.0.0.1:8080 user@server`); ändere die
Portzuordnung niemals auf `0.0.0.0`. Hinter einem Reverse Proxy auf einer anderen Domain
funktioniert sie nicht: Sie weist die Adresse ab.

## Anmeldung

Um den Zugriff zu schützen, lege eine `.env` an (Vorlage in `.env.example`):

```bash
cp .env.example .env    # danach Benutzer und Passwort ändern
```

Sind `BRAINSTORM_USER` und `BRAINSTORM_PASSWORD` gesetzt (in der `.env` oder als Umgebungsvariablen,
die Vorrang haben), verlangt die App eine Anmeldung; ohne sie öffnet sie sich ohne Anmeldung für
jeden Benutzer und jedes Programm auf diesem Rechner. Mit dem Beispielpasswort aus `.env.example`
startet die App nicht. Die Sitzung gilt 30 Tage; die Schaltfläche „Abmelden“ sitzt oben rechts. Nach
10 falschen Passwörtern innerhalb von 10 Minuten (insgesamt, egal woher sie kommen) wird die
Anmeldung für eine Weile gesperrt.

Mit Docker reicht `docker-compose.yml` beide Variablen an den Container weiter. Sie stammen aus der
Umgebung dessen, der den Befehl ausführt, oder – falls dort nicht gesetzt – aus der `.env`:

```bash
BRAINSTORM_USER=ana BRAINSTORM_PASSWORD='a long password' docker compose up -d
```

Nach einer Änderung von Benutzer oder Passwort (egal auf welchem der beiden Wege) führst du
`docker compose up -d` erneut aus.

## Wo die Daten liegen

```
data/
├── brainstorm.db     ← Mindmaps, Boards, Skills, Verlauf, Papierkorb und Ordner (SQLite)
└── attachments/      ← Bilder und Anhänge, ein Ordner pro Dokument
```

Für die Archivierung auf einem externen Speicher genügt es, diese beiden Einträge aufzubewahren.
Läuft die App, kopierst du die Datenbank so auf sichere Weise (die `.db`-Datei allein könnte mitten
in einem Schreibvorgang stecken):

```bash
python3 -c "import sqlite3, os; sqlite3.connect('data/brainstorm.db').backup(sqlite3.connect(os.path.expanduser('~/brainstorm-backup.db')))"
cp -r data/attachments ~/brainstorm-backup-attachments
```

Die Kopie der Datenbank enthält auch die Hashes der Anmeldesitzungen, einen Fingerabdruck (scrypt
mit Salt) von Benutzer und Passwort und, falls eingerichtet, die API- und Speicherschlüssel (im
Klartext, Tabelle `settings`): Bewahre sie an einem sicheren Ort auf und verwende ein starkes
Passwort. Das automatische Backup weiter unten lässt all das weg.

Oder beende die App (`docker compose down`) und kopiere den gesamten Ordner `data/`.

### Automatisches Backup zu Wasabi (oder einem anderen S3)

Unter **Einstellungen ▾ → Backup einrichten (Object Storage)**: Wähle die Wasabi-Region (sie trägt
den Endpunkt `https://s3.<region>.wasabisys.com` ein) und gib dann Bucket, Präfix (Standard:
`brainstorm/`), Zugriffsschlüssel und geheimen Schlüssel an, dazu die Häufigkeit (6 h, 12 h, täglich
oder wöchentlich) und die Anzahl der aufzubewahrenden Backups (Standard: 14). Ist das Backup
aktiviert, erstellt die App von selbst eine `brainstorm-YYYY-MM-DD-HHMMSS.tar.gz` (UTC), aber nur,
wenn sich etwas geändert hat, und löscht im Präfix die ältesten Backups, die über das Limit
hinausgehen; „Jetzt sichern“ erledigt das sofort. Der Endpunkt muss mit `https://` beginnen.

Das Archiv enthält die Datenbank und die Anhänge, aber **nicht** die API-Schlüssel, die Zugangsdaten
für den Speicher, die Anmeldesitzungen oder den Fingerabdruck von Benutzer und Passwort. Zum
Wiederherstellen wählst du ein Backup aus der Liste und bestätigst: Die App sichert zuerst den
aktuellen Stand (damit sich der Schritt rückgängig machen lässt); der Austausch gelingt ganz oder
gar nicht, meldet niemanden ab und behält die Einstellungen bei; währenddessen warten
Schreibzugriffe (sie werden mit 503 beantwortet), und offene Tabs laden am Ende neu. Ein Backup aus
einer neueren Version der App wird abgelehnt.

**LLM einrichten** verwaltet die API-Schlüssel (Anthropic, OpenAI, Gemini, DeepSeek, OpenRouter oder
ein OpenAI-kompatibler Server), die die Assistenten der Mindmaps, der Boards und der Skills
verwenden: Sie werden nur auf dem Server gespeichert, und die Oberfläche zeigt lediglich das
maskierte Ende. Eine Anfrage sendet die Texte der Themen der Mindmap, eine Zusammenfassung der
Formen des Boards oder den gesamten Text des Skills an den Standardanbieter.

Um Anhänge direkt auf einem externen Datenträger abzulegen, verwende
`BRAINSTORM_FILES=/path/to/disk` (mit Docker: siehe den Kommentar in `docker-compose.yml`).

Beim ersten Start der Version mit Datenbank werden Daten im alten Format (eine `.json` pro Dokument)
automatisch importiert; die alten Dateien bleiben in `data/legacy-<date>/` erhalten.

## Ohne Docker ausführen

Du brauchst nur Python 3.10 oder neuer:

```bash
python3 app.py        # http://127.0.0.1:8000  (oder: python3 app.py 8080)
```

In diesem Modus startet sich der Server neu, sobald sich `app.py` ändert, und die Seite lädt neu,
sobald sich etwas in `static/` ändert.

Optionale Variablen: `BRAINSTORM_HOST` (Standard: `127.0.0.1`), `BRAINSTORM_DATA` (Standard:
`./data`), `BRAINSTORM_FILES` (Standard: `<BRAINSTORM_DATA>/attachments`) sowie `BRAINSTORM_USER` /
`BRAINSTORM_PASSWORD` (Anmeldung; siehe oben). Ohne Anmeldung startet die App nur auf einer lokalen
Adresse; um ohne Anmeldung auf einer anderen Adresse zu lauschen (wie im Container, der den Port nur
auf `127.0.0.1` veröffentlicht), setze `BRAINSTORM_ALLOW_NO_LOGIN=1`.

## Tests

```bash
python3 -m unittest test_app        # Server
python3 -m unittest test_backup     # S3-Client (SigV4), Backup und Wiederherstellung mit Fake-S3
python3 -m unittest test_llm        # LLM-Anfragen gegen einen Fake-Anbieter
python3 -m unittest test_llm_board  # was der Board-Assistent vom LLM annimmt
python3 -m unittest test_llm_map    # was der Mindmap-Assistent vom LLM annimmt
node --test tests/*.test.mjs        # Logik für Mindmaps, Boards, Skills und Ordner
node tests/e2e.mjs                  # End-to-End in Headless Chrome (ca. 1,5 Min., sechs Teile parallel)
```

Die Node-Tests brauchen Node 22 oder neuer; der `e2e`-Test braucht außerdem `google-chrome` im PATH.

Die Screenshots in diesem README werden mit fiktiven Daten von `node tools/screenshots.mjs de`
erzeugt (gleiche Voraussetzungen wie für den `e2e`-Test); jedes übersetzte README hat seinen eigenen
Satz, erzeugt vom selben Befehl mit dem jeweiligen Sprachcode.

## Lizenz

Proprietäre Software: alle Rechte vorbehalten, siehe [LICENSE](LICENSE). Die Icons ([Tabler
Icons](static/LICENSE-tabler-icons.txt), MIT) und die Schrift
[Kalam](static/fonts/LICENSE-kalam.txt) (SIL Open Font License) behalten ihre eigenen Lizenzen.
