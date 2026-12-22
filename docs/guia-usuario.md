# Guía de usuario: bloque de secciones personalizadas

El bloque **Secciones personalizadas** (`inner-blocks`) sirve para construir secciones de contenido dentro de una página de Frontify. Cada sección se organiza en **columnas** (de 1 a 4) y cada columna contiene **elementos** de distintos tipos: títulos, textos enriquecidos, imágenes, botones, tablas, acordeones, pestañas, tarjetas, iconos, etc.

Todas las secciones, columnas y elementos se editan directamente en la página, sin tocar código.

![Vista general del bloque en la demo local](img/01-vista-general.png)

> Las capturas están tomadas desde el sandbox local (`npm run preview`, http://localhost:5173) con el `mock.json` de ejemplo. En Frontify la apariencia puede variar ligeramente según el tema de tu guía de marca.

## 1. Activar el modo edición

El bloque muestra las herramientas de edición solo cuando la página de Frontify está en modo edición (lo detecta con `useEditorState` de app-bridge):

- En Frontify, entra o sal en el modo edición de la página: las herramientas aparecen y desaparecen solas.
- En el sandbox local, usa el toggle **Modo edición** del header negro.

Con el modo edición activado aparecen las herramientas de edición: botones redondos sobre las columnas y sobre cada elemento, el botón para añadir columnas y los paneles de configuración.

![Modo edición activado con las herramientas visibles](img/02-modo-edicion.png)

Con el modo edición desactivado, el bloque se ve tal como lo verá el visitante de la página (solo el contenido final).

## 2. Ajustes generales de la sección

Estos ajustes se configuran en los ajustes del bloque en Frontify (no dentro de la página):

| Ajuste | Qué hace |
| --- | --- |
| **Modo edición** | Muestra u oculta las herramientas de edición. |
| **Ancho de la sección** | **Ancho completo** o **Ancho máximo 1200px** (centrado). |
| **Espaciado entre columnas** | Separación entre columnas; por ejemplo `16px`. |
| **Fondo de la sección** | Color de fondo de toda la sección; vacío = sin fondo. |
| **Padding de la sección** | Margen interior de la sección; de uno a cuatro valores, por ejemplo `24px` o `16px 32px`. |

## 3. Trabajar con columnas

### Añadir y eliminar columnas

- El botón redondo **+** (arriba a la izquierda de la sección) añade una columna nueva. Se permiten hasta **4 columnas**.
- Cada columna tiene un botón de **papelera** para eliminarla. Solo aparece cuando hay más de una columna.

### Configurar una columna

Pulsa el botón de **configurar columna** (icono de columnas) en la esquina superior derecha de la columna. Se abre el panel **Configuración de columna**.

![Panel de configuración de columna](img/03-panel-columna.png)

Campos disponibles:

| Campo | Para qué sirve |
| --- | --- |
| **Proporción** | Peso relativo del ancho de la columna. Con `1`, `2` y `1` la columna central ocupa el doble que las laterales. |
| **Columna** | Color de fondo de la columna. |
| **Padding** | Espacio interior de la columna. |
| **Gap** | Separación entre los elementos de la columna; acepta valores CSS como `12px` o `1rem`. Por defecto, `12px`. |
| **Margen** | Espacio exterior de la columna. |
| **Color del borde** y **Grosor del borde** | Borde de la columna. Si solo indicas uno, se usa `1px` o `#cccccc` como valor de apoyo. |
| **Radio de esquina** | Redondea las esquinas de la columna. |
| **Alineación vertical** | **Arriba**, **Centro** o **Abajo**: cómo se reparten los elementos en la altura de la columna. |
| **Orden en móvil** | Número para reordenar la columna en pantallas pequeñas. |
| **Ocultar en escritorio** / **Ocultar en móvil** | Oculta la columna en la vista final según el dispositivo. En modo edición la columna sigue visible para que puedas configurarla. |

Las columnas se adaptan solas al ancho disponible: si no caben, pasan a la línea siguiente.

### Añadir elementos a una columna

Al final del panel **Configuración de columna** está la sección **Añadir elemento**, con botones para crear cualquiera de los elementos disponibles:

**+ Título**, **+ Texto**, **+ Imagen**, **+ Botón**, **+ Separador**, **+ Cita**, **+ Vídeo**, **+ Acordeón**, **+ Espaciador**, **+ Tabla**, **+ Icono**, **+ Pestañas** y **+ Tarjeta**.

El elemento nuevo se añade al final de esa columna y el panel de columna se cierra.

## 4. Gestionar elementos

Cada elemento muestra una barra de herramientas en modo edición. Los botones son redondos y tienen un tooltip al pasar el ratón:

| Botón | Acción |
| --- | --- |
| **Engranaje** | Abre el panel de configuración del elemento. |
| **Copiar** (dos hojas) | Copia el elemento en memoria. |
| **Pegar** | Aparece en el resto de elementos cuando hay algo copiado. Inserta una copia **encima** del elemento actual. |
| **Subir** / **Bajar** | Cambia el elemento de posición dentro de la columna. |
| **Papelera** | Elimina el elemento. |

Notas:

- Si copias **Pestañas**, la copia conserva su contenido pero recibe identificadores nuevos.
- El elemento copiado se mantiene mientras no recargues la página.
- El panel de configuración de un elemento se abre encima del contenido y se cierra al pulsar su **×** o al abrir otro panel.

## 5. Paneles de configuración

Los paneles de **columna** y de **elemento** son flotantes y se abren centrados en la pantalla:

- **Arrastrar**: mantén pulsado el encabezado del panel y muévelo a donde quieras.
- **Redimensionar**: arrastra la esquina inferior derecha. El ancho inicial es `max(480px, 75vw)`, se puede reducir arrastrando hasta un mínimo de 360 px y el máximo es el ancho de la ventana menos 32 px.
- **Cerrar**: pulsa el botón **×** del encabezado o abre otro panel.

## 6. Tipos de elemento y sus opciones

Todos los elementos tienen, al final de su panel, tres campos comunes:

- **Contenedor** (fondo)
- **Padding**
- **Radio de esquina**

En el **Acordeón** estos tres campos se aplican solo a la cabecera y aparecen etiquetados como **(cabecera)**.

Todos los campos de color de los paneles se muestran como un **círculo** con un símbolo según su uso, una línea diagonal si están vacíos y una **×** circular superpuesta para vaciarlos cuando tienen color:

- **Texto**: letra **A** pintada con el color elegido.
- **Fondo**: letra **B** sobre el color de fondo (con contraste automático claro/oscuro).
- **Borde / línea / barra**: símbolo **-**.
- **Icono**: letra **i** pintada con el color elegido.

Las celdas de tabla usan los mismos símbolos: **B** para el fondo y **A** para el texto.

### Título

- **Texto**, **Nivel** (`H1`–`H6`), **Alineación** (izquierda/centro/derecha) y **Título**.
- Se recomienda un solo `H1` por página; para el resto usa `H2`–`H6`.

### Texto

- Editor de texto enriquecido con barra de herramientas.
- **Contenido** (color de texto) y los campos comunes.

Barra del editor enriquecido:

- **Negrita**, **Cursiva**, **Subrayado**.
- **Lista con viñetas** y **Lista numerada**.
- **Enlace**: abre un cuadro para escribir la URL (`https://...`).
- **Alinear a la izquierda**, **Centrar** y **Alinear a la derecha**.
- **Color de texto**: selector circular con una **A** dentro (línea diagonal si no hay color); al aplicar un color la **A** se pinta con ese color y aparece una **×** para quitarlo del texto seleccionado.
- **Tamaño de texto**: desplegable de `12px` a `48px`.
- **HTML**: muestra el código HTML del texto en un área de texto. Pulsa **Aplicar HTML** para guardarlo o **Cancelar** para descartar.

![Panel de configuración de texto con el editor enriquecido](img/04-panel-texto.png)

El contenido se guarda al salir del editor y se limpia automáticamente con el sanitizador de seguridad del bloque.

### Imagen

- **Elegir imagen de Frontify**: abre el selector de activos de Frontify.
- **URL de la imagen**: alternativa para pegar una URL externa (no tiene etiqueta visible; usa el placeholder).
- **Texto alternativo** para accesibilidad.
- **Tamaño imagen**: **Fija** (muestra **Ancho imagen** y **Alto imagen**), **100%** (ancho completo, alto automático) o **Cover** (rellena el contenedor manteniendo proporción).
- **Altura contenedor** (vacío = automática), **Borde** y **Grosor borde**.
- **Alineación horizontal** (izquierda/centro/derecha) y **Alineación vertical** (arriba/centro/abajo) de la imagen dentro del contenedor.
- **Contenedor** (fondo), **Padding** y **Radio de esquina** de los campos comunes se aplican al contenedor de la imagen.

### Botón

- **Texto** y **Enlace**.
- **Alineación horizontal** con botones de icono (izquierda/centro/derecha).
- **Estilo**: **Sólido** o **Borde**.
- **Botón** (color de fondo en sólido o borde en contorno) y **Botón** (color de texto; los símbolos B y A del círculo indican cuál es cuál).
- **Radio de esquina** y campos comunes.

### Separador

- **Línea**, **Grosor** y **Espacio vertical**.
- Campos comunes.

### Cita

- **Cita** y **Autor** (opcional).
- **Cita** (color de texto) y **Barra** lateral.
- Campos comunes.

### Vídeo

- **URL de YouTube o Vimeo** (se convierte automáticamente a URL de incrustación).
- **Proporción**: `16:9`, `4:3` o `1:1`.
- **Radio de esquina** y campos comunes.

### Acordeón

- **Título** (cabecera), contenido enriquecido con la misma barra del editor de texto.
- **Cabecera** (color de texto), **Abierto por defecto**.
- **Cabecera** (color de fondo), **Padding (cabecera)** y **Radio de esquina (cabecera)**.
- El chevron se muestra a la derecha y gira al abrir o cerrar.

### Espaciador

- **Altura** (por ejemplo `32px`) y campos comunes.

### Tabla

- **Ancho tabla**: acepta `px`, `%`, `auto` o vacío. Si está vacío, la tabla ocupa el ancho del padre menos 16 px de la derecha para evitar scroll horizontal.
- **Celdas** (color de texto global), **Borde**, **Grosor de borde**, **Padding de celda**.
- Todas las filas son celdas normales; para poner una fila en negrita se usa HTML (`<strong>`) en el contenido de cada celda.
- **Contenido de la tabla (HTML)**: editor por celdas. Cada celda admite HTML seguro (enlaces, negritas, etiquetas de color, etc.) y tiene a su lado:
  - un **círculo para el color de fondo** de la celda (opcional; con **×** para quitarlo);
  - un **círculo con «A» para el color de texto** de la celda (opcional; con **×** para quitarlo).
  Encima de cada columna hay un campo de ancho que acepta `px`, `%`, `auto` o vacío (si está vacío, las columnas se reparten a partes iguales) y, a su lado, un **selector de tamaño de texto** (`Auto` o `12px`–`48px`) que se aplica a toda la columna.
- Botones **Añadir fila**, **Añadir columna**, **Quitar columna** y papelera por fila. Siempre debe quedar al menos una fila y una columna.

![Panel de configuración de tabla](img/05-panel-tabla.png)

### Icono

- **Icono**: Check, Estrella, Corazón, Flecha, Información, Alerta, Interrogación, Bombilla, Peligro o Error. Se muestran con diseño de línea y extremos redondeados.
- **Tamaño** (cuadrado) y **Icono** (color del icono).
- **Relleno (fill)**: activa un contenedor para el icono. Al activarlo, el icono queda reducido y centrado con espacio interior; puedes configurar **Icono** (color de fondo) y **Radio icono**.
- **Texto enriquecido**: contenido opcional que aparece junto al icono y admite la misma barra de formato que el elemento Texto.
- **Alineación vertical entre icono y texto**: **Arriba**, **Centro** o **Abajo**. Si eliges **Arriba**, el icono se alinea con la primera línea del texto.
- **Alineación horizontal** (izquierda/centro/derecha) y campos comunes.

### Pestañas

- **Pestañas** (color de texto) y **Línea** activa.
- Cada pestaña tiene **Título de la pestaña N** y un bloque **Contenido** con editor enriquecido.
- **+** (botón redondo) añade una pestaña, hasta un máximo de 6.
- La **papelera** junto al título de la pestaña la elimina; solo aparece si hay más de una pestaña.
- La barra de pestañas no se parte en varias líneas: si no cabe, se desplaza horizontalmente.

### Tarjeta

- **Mostrar imagen**: al activarla aparecen **Elegir imagen de Frontify**, **URL de la imagen** y **Texto alternativo**.
- **Posición imagen**: **Arriba**, **Abajo**, **Izquierda** o **Derecha**.
- Si la imagen está a la izquierda o derecha, **Ancho imagen** permite elegir el 25 % o el 50 % del ancho de la tarjeta; el contenido ocupa el resto. En pantallas estrechas, la imagen se apila encima del contenido.
- **Título** y **Texto**. El texto usa el editor enriquecido. **Tamaño título** permite elegir `H1`, `H2`, `H3` o `H4`.
- **Altura tarjeta**: altura fija de la tarjeta; vacío = `auto`.
- **Texto del botón** (vacío = sin botón) y **Enlace del botón**.
- **Padding botón** (por ejemplo `12px 24px`), **Radio botón** y **Alineación horizontal**.
- En una misma fila (con wrap si no cabe): **Botón** (texto), **Botón** (fondo), **Borde botón** y **Grosor borde botón** (vacío = sin borde). El botón no tiene altura fija: depende del padding.
- Campos comunes (fondo, padding, radio).

## 7. Contenido enriquecido y seguridad

Los textos enriquecidos, incluidos los elementos Texto, el texto de las tarjetas e iconos, el contenido de las pestañas, el interior del acordeón y las celdas de la tabla pasan por un **sanitizador** antes de mostrarse o guardarse:

- Se permiten etiquetas de formato habituales: párrafos, saltos de línea, negrita, cursiva, subrayado, listas, enlaces, encabezados, citas, código, `span`, `div`, etc.
- Se permiten estilos inline seguros: color, fondo, tipografía, tamaños, márgenes, padding, bordes, radio, alineación, etc.
- Se eliminan etiquetas peligrosas como `script`, `style`, `iframe` u `object` y atributos no permitidos.
- Los enlaces solo se conservan si son seguros (se bloquean `javascript:`, `vbscript:` y `data:`). Se abren en una pestaña nueva con `rel="noopener noreferrer"`.
- Los vídeos solo se incrustan desde URLs reconocidas de YouTube o Vimeo.

Por eso, si pegas HTML en una celda o en el editor, puede que algunas etiquetas o estilos no permitidos desaparezcan al aplicarlo.

## 8. Tipografía y tema

El bloque usa las variables de tema de Frontify para la tipografía del cuerpo, encabezados y citas. En el sandbox local se simula con la fuente definida en `mock.json` (`guideline.fontFamily`, por ejemplo Poppins).

## 9. Probar el bloque en local

Requisitos: Node.js 22.12 o superior (el repo usa Node 26 vía `.nvmrc`) y npm 11 (incluido con Node 26).

```bash
npm install
npm run preview
```

Abre http://localhost:5173. Verás el bloque con los datos de ejemplo de `blocks/inner-blocks/mock.json`. Usa el toggle **Modo edición** del header para alternar entre la vista de visitante y la vista de edición.

En el sandbox local la instancia de Frontify está simulada con stubs y datos ficticios: los cambios que hagas no se guardan en un servidor, pero se conservan durante la sesión aunque alternes **Modo edición**; al recargar la página se vuelve al contenido de ejemplo de `mock.json`. El botón **Elegir imagen de Frontify** no abre el selector real de activos en el sandbox; para probar imágenes en local usa el campo **URL de la imagen**. En Frontify ambos funcionan con la instancia real.

## 10. Preguntas frecuentes

**¿Por qué no veo las herramientas de edición?**
Activa el toggle **Modo edición** del header del sandbox. En Frontify, entra en el modo edición de la página: el bloque lo detecta automáticamente.

**¿Cómo muevo un elemento a otra columna?**
Cópialo con la herramienta de copiar y pégalo desde cualquier elemento de la otra columna; se insertará encima de ese elemento.

**¿Por qué no aparece la papelera de una columna o pestaña?**
Solo se muestra si hay más de una columna o pestaña. Siempre debe quedar al menos una.

**¿Puedo ocultar una columna en móvil?**
Sí, con **Ocultar en móvil** en la configuración de la columna. Recuerda que en modo edición seguirá viéndose para poder editarla.

**He pegado un enlace y no funciona.**
Revisa que la URL sea segura (`https://`, `http://`, ruta relativa, `#ancla`, `mailto:` o `tel:`). Los enlaces con `javascript:` se eliminan por seguridad.
