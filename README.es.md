<p align="center">
  <img src="static/favicon.svg" alt="Logo de Brainstorm" width="180"><br>
  <img src="screenshots/wordmark.svg" alt="Brainstorm" height="72">
</p>

<div align="center">

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · **Español** · [日本語](README.ja.md) · [Français](README.fr.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Avañe'ẽ](README.gn.md)

Mapas mentales, pizarras de dibujo, notas y skills (textos en Markdown para LLM, con vista previa,
etiquetas y versiones con nombre) para uso personal, que se ejecutan en tu propia máquina.

Sin dependencias: el servidor es la biblioteca estándar de Python más SQLite, y el frontend es
JavaScript puro. La interfaz está disponible en inglés, portugués (Brasil), español, japonés,
francés, chino (simplificado), ruso, alemán y guaraní.

</div>

## Funciones

### Mapas mentales

![Mapa mental con ramas de colores, iconos de emoji, grupos, un comentario y un enlace](screenshots/es/map.png)

Un editor de mapas mentales pensado para el teclado: `Tab` añade un subtema, `Enter` un tema hermano
y las flechas te mueven por el mapa.

- **Temas:** texto, color, forma, estilos de borde y de línea, iconos de emoji, imágenes, adjuntos,
  comentarios y un enlace web por tema; las ramas se contraen y se expanden, y se reorganizan
  arrastrando y soltando.
- **Conexiones entre temas:** une dos temas cualesquiera con una conexión curva que tiene su propio
  color y sus propios marcadores en los extremos.
- **Selección múltiple y grupos:** `Ctrl`+clic selecciona varios temas para darles estilo, moverlos,
  copiarlos o eliminarlos juntos; `Ctrl+G` los rodea con un contorno, con nombre y color propios.
- **Enfoque y presentación:** enfoca una rama como si fuera el mapa completo, o presenta el mapa
  tema por tema.
- **Historial:** deshacer y rehacer, además de un historial de versiones que guarda una copia cada 2
  minutos de edición (las últimas 50) y permite restaurar cualquiera de ellas.
- **Copiar y pegar:** `Ctrl+C` / `Ctrl+X` / `Ctrl+V` funcionan entre mapas y con otros programas
  (una rama se convierte en una lista con sangría, y una lista con sangría se convierte en una
  rama).
- **Exportar:** PNG, SVG, PDF y Markdown.
- **Pedir al LLM:** el logo flotante abre una petición en el mapa. Con ella se envían los textos de
  los temas (nunca imágenes, adjuntos, comentarios ni enlaces), y la respuesta es una lista de
  operaciones: el LLM puede crear, renombrar, dar estilo, mover y borrar temas, y enlazar dos de
  ellos. Una respuesta que toca temas existentes pregunta antes, y un Ctrl+Z lo deshace todo. La
  misma petición, abierta desde la barra de un tema seleccionado, solo vale para ese tema y su rama.

Tres diseños entre los que puedes cambiar en cualquier momento (mapa, organigrama y lista):

![El mismo editor con el diseño de organigrama](screenshots/es/map-org.png)

El modo esquema muestra el mismo mapa como una lista con sangría editable:

![Modo esquema](screenshots/es/outline.png)

El asistente construye y reorganiza el mapa a partir de una petición:

![Petición al LLM sobre un mapa mental: el LLM y el modelo seleccionados, y el prompt](screenshots/es/map-assistant.png)

Desde la barra de un tema seleccionado, la petición solo vale para ese tema:

![Un tema seleccionado y su barra, donde el logo del asistente pide al LLM solo sobre ese tema](screenshots/es/map-topic-bar.png)

### Pizarras

![Pizarra con formas dibujadas a mano, flechas, notas adhesivas y el panel de estilo](screenshots/es/board.png)

Una pizarra con aspecto de dibujo a mano, para diagramas y bocetos.

- **Herramientas:** rectángulo, rombo, elipse, flecha, línea, lápiz, texto, nota adhesiva, imagen,
  borrador, bote de pintura, selección de lazo y un puntero láser, cada una con un atajo de una sola
  tecla.
- **Panel de estilo:** colores de trazo y de fondo, relleno, grosor y estilo del trazo,
  irregularidad, opacidad, alineación y fuente del texto, orden de las capas y un enlace web por
  elemento.
- **Lienzo:** infinito, con desplazamiento y zoom; la pizarra se vuelve a abrir exactamente donde la
  dejaste.
- **Copiar y pegar:** entre pizarras, y también imágenes o texto de otros programas.
- **Exportar:** PNG y SVG.
- **Deshacer, historial y presentación:** la barra superior tiene deshacer y rehacer, el historial
  de versiones (cualquier versión guardada se puede restaurar) y ▶, que muestra la pizarra a
  pantalla completa, ajustada al dibujo, con el puntero láser en la mano.
- **Pedir al LLM:** el mismo logo flotante abre una petición en la pizarra. Con ella se envía un
  resumen de las formas (posición, tamaño y texto, nunca imágenes), y la respuesta es una lista de
  operaciones de dibujo: el LLM puede crear formas, notas, textos y flechas, y cambiar o borrar lo
  que existe. Una respuesta que toca formas existentes pregunta antes, y un Ctrl+Z lo deshace todo.

El asistente dibuja a partir de una petición, sobre lo que ya hay en la pizarra:

![Petición al LLM sobre una pizarra: el LLM y el modelo seleccionados, y el prompt](screenshots/es/board-assistant.png)

### Skills

![Editor de skills: Markdown a la izquierda, vista previa en vivo a la derecha](screenshots/es/skill.png)

Los skills son archivos Markdown pensados para usarse como instrucciones para LLM: una biblioteca
personal de prompts y procedimientos.

- **Editor:** modos Editar, Dividir y Vista previa. El panel de Markdown tiene números de línea,
  resalta la línea actual y colorea títulos, listas, citas y código. La vista previa es una hoja que
  se actualiza mientras escribes y nunca ejecuta scripts ni carga imágenes remotas.
- **Lado a lado:** el editor y la vista previa se desplazan juntos; el bloque bajo el cursor queda
  marcado en la vista previa, y un clic en la vista previa lleva el cursor a su línea de origen.
- **Copiar y descargar:** "Copiar" pone el Markdown en el portapapeles y "Descargar .md" lo guarda
  como un archivo con el nombre del skill.
- **Pedir al LLM:** el logo flotante de la esquina inferior derecha abre una petición al LLM
  predeterminado de la configuración. El Markdown completo se envía con ella y la respuesta
  reemplaza el texto; el texto anterior queda en el historial de versiones. La petición muestra qué
  LLM y qué modelo van a responder y, después, cuántos tokens entraron y salieron.
- **Etiquetas:** añade etiquetas en forma de chips; aparecen en la lista y la búsqueda las
  encuentra.
- **Versiones:** además del historial automático, "Guardar versión" almacena una versión con nombre
  que nunca se descarta.

El asistente envía el skill y tu petición al LLM predeterminado, y la respuesta pasa a ser el texto:

![Petición al LLM sobre un skill: el LLM y el modelo seleccionados, y el prompt](screenshots/es/skill-assistant.png)

Cualquier versión se puede comparar con el texto actual, línea por línea, y restaurar (el texto
actual pasa antes al historial):

![Comparación de una versión guardada con el texto actual](screenshots/es/skill-versions.png)

Durante la comparación, el editor y la comparación también se desplazan juntos, y la línea bajo el
cursor queda marcada en la comparación.

### Notas

![Muro de notas: tarjetas de colores con listas para marcar, etiquetas y un recordatorio](screenshots/es/notes.png)

Las notas son adhesivos para lo que no necesita un mapa: una idea, una lista de la compra, algo que
recordar.

- **Muro:** cada nota es una tarjeta de color; las fijadas van primero. La búsqueda mira títulos,
  textos, elementos y etiquetas, y una etiqueta filtra el muro. Arrastra una nota sobre otra para
  reorganizar el muro, que ocupa todo el ancho de la ventana.
- **Texto o lista:** una nota es texto libre o una lista de elementos para marcar, y cambia entre
  ambos; un elemento se puede marcar en la propia tarjeta.
- **Color, fijar, etiquetas e imagen:** once colores, una chincheta para mantener la nota arriba,
  etiquetas y una imagen por nota. Una imagen del portapapeles se puede pegar directamente en la
  nota.
- **Recordatorio:** hoy más tarde, mañana, la próxima semana o una fecha y hora; el aviso aparece
  mientras Brainstorm está abierto en el navegador.
- **Como cualquier documento:** las notas viven en carpetas, aparecen en la lista y en la búsqueda,
  van a la papelera, tienen historial de versiones, deshacer y rehacer, y se exportan en Markdown.

![Una nota abierta: una lista con elementos marcados, un recordatorio y una etiqueta](screenshots/es/note.png)

### Documentos y carpetas

![Lista de documentos con carpetas, etiquetas, búsqueda y ordenación](screenshots/es/list.png)

La página de inicio muestra todo lo que tienes: mapas mentales, pizarras y skills, organizados en
carpetas y subcarpetas.

- **Carpetas:** crear, renombrar directamente, mover (desde el menú o arrastrando y soltando) y
  eliminar; los documentos de una carpeta eliminada suben un nivel.
- **Buscar y ordenar:** busca por nombre (y por etiqueta, en el caso de los skills) en todas las
  carpetas, incluida la papelera; ordena por última modificación o por nombre. Un selector filtra la
  carpeta abierta por tipo de documento.
- **Mapas / Pizarras / Skills / Notas:** cada enlace superior muestra todos los documentos de ese
  tipo, con la carpeta en la que se encuentra cada uno. En una carpeta, el botón verde **Nuevo**
  crea allí un mapa, una pizarra, un skill o una nota.
- **Listas por tipo:** la lista de todos los mapas, pizarras o skills tiene un botón verde que crea
  un documento de ese tipo, y un documento abierto tiene una flecha Volver que regresa a la lista de
  su tipo.
- **Duplicar, papelera y restaurar:** al eliminar se pide confirmación y el documento va a la
  papelera, desde donde puedes restaurarlo o eliminarlo para siempre.

### Copia de seguridad automática

![Configuración de la copia de seguridad con la lista de copias en el bucket](screenshots/es/settings-backup.png)

Hace una copia de seguridad de la base de datos y de los adjuntos en Wasabi o en cualquier otro
almacenamiento compatible con S3, de forma programada y solo cuando algo ha cambiado. Restaurar
requiere dos clics, hace antes una copia del estado actual y es todo o nada. Más detalles en
[Copia de seguridad automática en Wasabi](#copia-de-seguridad-automática-en-wasabi-u-otro-s3).

### Claves de API de LLM

![Configuración de LLM: una tarjeta por proveedor, con el predeterminado resaltado](screenshots/es/settings-llm.png)

Guarda claves de API de Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter o un servidor
compatible con OpenAI, con un modelo predeterminado por proveedor y un proveedor predeterminado. Las
claves se quedan en el servidor (la pantalla solo muestra sus últimos caracteres) y las usan los
asistentes de los mapas, de las pizarras y de los skills, que envían sus peticiones al proveedor
predeterminado. Anthropic tiene un modelo predeterminado incorporado; en los demás proveedores hay
que indicar el modelo.

### Inicio de sesión e idiomas

![Página de inicio de sesión](screenshots/es/login.png)

Un inicio de sesión opcional protege la aplicación (consulta [Inicio de sesión](#inicio-de-sesión)).
La interfaz está disponible en inglés, portugués (Brasil), español, japonés, francés, chino
(simplificado), ruso, alemán y guaraní, y el idioma se cambia desde la barra superior y desde la
página de inicio de sesión.

## Ejecutar con Docker

```bash
mkdir -p data                  # antes de la primera ejecución: si no, Docker crea la carpeta como root
docker compose up -d --build
```

Abre http://127.0.0.1:8080. Tus datos se guardan en `./data` (mapas, pizarras, adjuntos, historial,
papelera y carpetas). Para detenerlo: `docker compose down`. Después de cambiar el código, vuelve a
ejecutar `docker compose up -d --build`.

El contenedor usa el puerto 8080 de tu máquina, así que puede ejecutarse junto a `python3 app.py`
(puerto 8000). Si `docker ps` muestra la columna PORTS vacía, el puerto 8080 estaba ocupado cuando
arrancó el contenedor. Libera el puerto y ejecuta `docker compose up -d --force-recreate`.

Otro puerto: cambia el primer número de `127.0.0.1:8080:8000` en `docker-compose.yml` (el segundo,
8000, es el puerto dentro del contenedor y se queda como está).

**Advertencia:** la aplicación usa HTTP sin cifrar (la contraseña y los datos viajan sin cifrado) y
solo responde en `127.0.0.1` y `localhost`. Para acceder desde otra máquina, usa un túnel SSH
(`ssh -L 8080:127.0.0.1:8080 user@server`); nunca cambies la asignación de puertos a `0.0.0.0`. No
funciona detrás de un proxy inverso en otro dominio: rechaza la dirección.

## Inicio de sesión

Para proteger el acceso, crea un `.env` (plantilla en `.env.example`):

```bash
cp .env.example .env    # luego cambia el usuario y la contraseña
```

Con `BRAINSTORM_USER` y `BRAINSTORM_PASSWORD` definidas (en `.env` o como variables de entorno, que
tienen prioridad), la aplicación pide iniciar sesión; sin ellas, se abre sin inicio de sesión para
cualquier usuario o programa de esta máquina. La aplicación no arranca con la contraseña de ejemplo
de `.env.example`. La sesión dura 30 días; el botón "Cerrar sesión" está arriba a la derecha. Tras
10 contraseñas incorrectas en 10 minutos (en total, vengan de donde vengan), el inicio de sesión se
bloquea durante un tiempo.

Con Docker, `docker-compose.yml` pasa ambas variables al contenedor. Se toman del entorno de quien
ejecuta el comando o, si no están definidas ahí, de `.env`:

```bash
BRAINSTORM_USER=ana BRAINSTORM_PASSWORD='a long password' docker compose up -d
```

Después de cambiar el usuario o la contraseña (de cualquiera de las dos formas), vuelve a ejecutar
`docker compose up -d`.

## Dónde se guardan los datos

```
data/
├── brainstorm.db     ← mapas, pizarras, skills, historial, papelera y carpetas (SQLite)
└── attachments/      ← imágenes y adjuntos, una carpeta por documento
```

Para archivarlos en un almacenamiento externo, basta con conservar esos dos elementos. Con la
aplicación en marcha, copia la base de datos de forma segura así (el archivo `.db` por sí solo puede
estar en mitad de una escritura):

```bash
python3 -c "import sqlite3, os; sqlite3.connect('data/brainstorm.db').backup(sqlite3.connect(os.path.expanduser('~/brainstorm-backup.db')))"
cp -r data/attachments ~/brainstorm-backup-attachments
```

La copia de la base de datos también incluye los hashes de las sesiones iniciadas, una huella
(scrypt con sal) del usuario y la contraseña y, si están configuradas, las claves de API y del
almacenamiento (en texto plano, tabla `settings`): guárdala en un lugar seguro y usa una contraseña
robusta. La copia de seguridad automática que se describe más abajo deja todo eso fuera.

O bien detén la aplicación (`docker compose down`) y copia la carpeta `data/` completa.

### Copia de seguridad automática en Wasabi (u otro S3)

En **Configuración ▾ → Configurar copia de seguridad (Object Storage)**: elige la región de Wasabi
(esto completa el endpoint `https://s3.<region>.wasabisys.com`) y luego indica el bucket, el prefijo
(predeterminado: `brainstorm/`), la access key y la secret key, la frecuencia (6 h, 12 h, diaria o
semanal) y cuántas copias conservar (predeterminado: 14). Una vez activada, la aplicación crea por
su cuenta un `brainstorm-YYYY-MM-DD-HHMMSS.tar.gz` (UTC), solo cuando algo ha cambiado, y elimina
del prefijo las copias más antiguas que excedan el límite; "Hacer copia ahora" la hace al instante.
El endpoint debe ser `https://`.

El archivo contiene la base de datos y los adjuntos, pero **no** las claves de API, las credenciales
del almacenamiento, las sesiones iniciadas ni la huella de usuario/contraseña. Para restaurar, elige
una copia de la lista y confirma: la aplicación primero hace una copia del estado actual (para que
se pueda deshacer); el reemplazo es todo o nada, no cierra la sesión de nadie y conserva la
configuración; mientras se ejecuta, las escrituras esperan (responden 503) y, al terminar, las
pestañas abiertas se recargan. Una copia procedente de una versión más reciente de la aplicación se
rechaza.

**Configurar LLM** guarda las claves de API (Anthropic, OpenAI, Gemini, DeepSeek, OpenRouter o un
servidor compatible con OpenAI) que usan los asistentes de los mapas, de las pizarras y de los
skills: se almacenan solo en el servidor, y la pantalla muestra únicamente el final, enmascarado.
Una petición envía al proveedor predeterminado los textos de los temas del mapa, un resumen de las
formas de la pizarra o el texto completo del skill.

Para guardar los adjuntos directamente en un disco externo, usa `BRAINSTORM_FILES=/path/to/disk`
(con Docker, consulta el comentario en `docker-compose.yml`).

La primera vez que arranca la versión con base de datos, los datos en el formato antiguo (un `.json`
por documento) se importan automáticamente; los archivos antiguos se conservan en
`data/legacy-<date>/`.

## Ejecutar sin Docker

Solo necesitas Python 3.10 o posterior:

```bash
python3 app.py        # http://127.0.0.1:8000  (o: python3 app.py 8080)
```

En este modo, el servidor se reinicia solo cuando cambia `app.py`, y la página se recarga cuando
cambia `static/`.

Variables opcionales: `BRAINSTORM_HOST` (predeterminado: `127.0.0.1`), `BRAINSTORM_DATA`
(predeterminado: `./data`), `BRAINSTORM_FILES` (predeterminado: `<BRAINSTORM_DATA>/attachments`) y
`BRAINSTORM_USER` / `BRAINSTORM_PASSWORD` (inicio de sesión; consulta más arriba). Sin inicio de
sesión, la aplicación solo arranca en una dirección local; para escuchar en otra dirección sin
inicio de sesión (como dentro del contenedor, que solo publica el puerto en `127.0.0.1`), define
`BRAINSTORM_ALLOW_NO_LOGIN=1`.

## Pruebas

```bash
python3 -m unittest test_app        # servidor
python3 -m unittest test_backup     # cliente S3 (SigV4), copia de seguridad y restauración contra un S3 falso
python3 -m unittest test_llm        # peticiones al LLM, contra un proveedor falso
python3 -m unittest test_llm_board  # lo que el asistente de las pizarras acepta del LLM
python3 -m unittest test_llm_map    # lo que el asistente de los mapas acepta del LLM
node --test tests/*.test.mjs        # lógica de mapas, pizarras, skills y carpetas
node tests/e2e.mjs                  # de extremo a extremo en Chrome headless (~1,5 min, seis partes en paralelo)
```

Las pruebas de Node necesitan Node 22 o posterior; la `e2e` también necesita `google-chrome` en el
PATH.

Las capturas de pantalla de este README se generan con datos ficticios mediante
`node tools/screenshots.mjs es` (los mismos requisitos que la `e2e`); cada README traducido tiene
su propio conjunto, generado con el mismo comando y el código de su idioma.

## Licencia

Software propietario: todos los derechos reservados, consulta [LICENSE](LICENSE). Los iconos
([Tabler Icons](static/LICENSE-tabler-icons.txt), MIT) y la fuente
[Kalam](static/fonts/LICENSE-kalam.txt) (SIL Open Font License) mantienen sus propias licencias.
