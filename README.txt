MI JARDÍN & HUERTO — PWA CON DIAGNÓSTICO BOTÁNICO IA
====================================================

CAMBIOS
- En la ficha de cuidados aparece «Diagnóstico de la planta con IA».
- Puedes analizar la foto guardada en la ficha o elegir/hacer una nueva con la cámara del iPhone.
- La IA devuelve estado visible, señales observadas, posibles causas, medidas recomendadas y datos/fotos que ayudarían a confirmar.
- Las consultas IA de texto ya existentes (guía de cuidados y guía de siembra) usan también el mismo servicio seguro.
- La imagen se envía al servicio para analizarla y no se almacena en el Worker. Las fotos guardadas en las fichas siguen en el almacenamiento local, como antes.

IMPORTANTE: LA IA REQUIERE CONFIGURACIÓN
El código está preparado, pero no estará operativo hasta desplegar el Worker y configurar tu clave.

1. CREA UNA CLAVE
- Entra en https://aistudio.google.com/apikey y crea una API key de Gemini.
- Tener instalada la app Gemini en el iPhone no sustituye esta clave API.

2. DESPLIEGA EL SERVICIO SEGURO EN CLOUDFLARE
- Entra en https://dash.cloudflare.com/
- Abre Workers & Pages → Create → Create Worker.
- Crea un Worker (por ejemplo, mi-jardin-ia).
- En Edit code sustituye el ejemplo por TODO el contenido del archivo worker.js incluido en este ZIP. Guarda y despliega.
- En Settings → Variables and Secrets añade un Secret:
  Nombre: GEMINI_API_KEY
  Valor: tu clave API creada en AI Studio
- Guarda y copia la URL pública del Worker, por ejemplo https://mi-jardin-ia.tu-cuenta.workers.dev

3. CONECTA LA APP
- Abre index.html con un editor de texto.
- Busca esta línea:
  const PLANT_AI_ENDPOINT = "PEGA_AQUI_LA_URL_DE_TU_WORKER";
- Sustituye el texto interior por la URL exacta de tu Worker, manteniendo las comillas.
- Guarda index.html.

4. PUBLICA EN GITHUB PAGES
- Sube a la raíz del repositorio los archivos: index.html, manifest.json, sw.js, icon-180.png, icon-192.png, icon-512.png.
- worker.js es el código del backend; GitHub Pages no lo ejecuta, debe desplegarse en Cloudflare.
- Comprueba que GitHub Pages publica desde la rama/carpeta correcta.
- Abre la web en Safari y recarga. Si la PWA instalada no se actualiza, ciérrala y vuelve a abrirla; como último recurso elimínala de inicio y añádela de nuevo desde Safari.

USO
1. Abre una planta → «Cuidados».
2. En «Diagnóstico de la planta con IA», pulsa «Analizar foto» para usar la foto de la ficha, o «Elegir / hacer foto» para seleccionar otra.
3. Espera el resultado. Para mejorar la valoración, fotografía con luz natural las hojas afectadas y la planta completa.

PRIVACIDAD Y LÍMITES
- La clave de Gemini se guarda solo como secreto en Cloudflare, no en el HTML público.
- El Worker no guarda imágenes ni respuestas; las procesa para generar el resultado.
- La foto de perfil sigue guardándose localmente en el dispositivo y no se sincroniza automáticamente.
- La IA ofrece orientación visual, no un diagnóstico infalible. Puede confundir carencias, riego, quemaduras o plagas si la foto no es clara.
- El uso de Gemini API puede estar sujeto a cuotas, límites y precios según cuenta, modelo y región. Consulta las condiciones actuales de Google AI Studio.
- CORS está abierto para facilitar la configuración inicial; puede restringirse después al dominio de GitHub Pages.

ARCHIVOS
index.html: aplicación con diagnóstico visual.
worker.js: backend seguro para Cloudflare Workers.
manifest.json, sw.js e iconos: instalación PWA.
