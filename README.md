# Nuquí para Latinos

Guía de supervivencia bilingüe (español / English) para latinos recién llegados a **Nuquí, Chocó, en el Pacífico colombiano**. Hace parte de la serie *para Latinos* de **Vibras Positivas HM** (portada: [latinos-por-el-mundo](https://haroldco45.github.io/latinos-por-el-mundo/)).

App: https://nuqui-para-latinos.netlify.app/

## Qué trae

- **Papeles, PPT y visas**: PEP Tutor (hasta el 31 dic 2026) con cuenta regresiva — Medellín es una de las 10 ciudades del trámite y tiene vuelo directo —, Visa V, PPT para menores, Check-MIG y oficinas (Migración Medellín, Cancillería, Personería de Nuquí).
- **Trabajo y salario**: mínimo 2026 ($1.750.905 · con auxilio $2.000.000, Decreto 0159 de 2026), jornada de 42 h, recargos y calculadora. Trabajo en turismo comunitario, pesca y temporada de ballenas.
- **Ballenas y Utría** (yubartas de julio a octubre, PNN Utría con entrada 2026 de $28.000 para nacionales), **Playas y termales** (Termales, Guachalito, Joví y la Cascada del Amor, Coquí, Arusí), **El pueblo** y **Fiestas y cultura** (Virgen del Carmen el 16 de julio, Festival de la Migración, Navidad).
- **Cómo llegar y moverse**: sin carretera; vuelos Satena desde Medellín (Olaya Herrera), Quibdó, Bogotá y Cali, y Clic Air desde Medellín; lanchas, mareas, barco desde Buenaventura y tasa de entrada al municipio.
- **Salud** (paludismo y dengue, remisiones aéreas), **Peso y efectivo** (no hay cajeros), **Hablar del Pacífico** (con voz), **Vivir aquí** (incluye seguridad: mar, orden público y sismos), **Clima y festivos**, **Primeros días**, **Mapa** (ubicaciones aproximadas) y **SOS** (123 y 146 Armada).
- **Hoy en Nuquí**: noticias reales con botón Actualizar, franja que se actualiza sola y enlaces a las demás ciudades de la serie.
- **Videos**: 10 videos reales de Nuquí que se ven dentro de la app, video del día y videos nuevos que trae el robot.

## Robot (GitHub Actions)

`.github/workflows/actualizar.yml` corre cada 30 minutos, al subir cambios y a mano con *Run workflow*:

- `scripts/actualizar.mjs` busca noticias de Nuquí y el Pacífico chocoano en Google Noticias (`data/noticias.json`) y videos recientes en YouTube (`data/videos.json`).
- `scripts/og.py` arma la imagen de vista previa del enlace (`og-image.png`) con una foto real de Wikimedia Commons la primera vez que corre, y deja el crédito en `data/og-foto.json`.

Ahorro de créditos de Netlify: los commits del robot llevan `[skip netlify]`, `netlify.toml` ignora los commits del robot y la app lee los datos (JSON e imágenes) directo de `raw.githubusercontent.com`, con respaldo a la copia local. La vista previa del enlace también apunta a `raw.githubusercontent.com`, así siempre muestra la foto que dejó el robot.

Sin emojis ni íconos: fotos reales de Wikipedia / Wikimedia Commons. Datos revisados el 9 de diciembre de 2026 (hora Colombia).

Desarrollada por Vibras Positivas HM — Derechos de Autor Reservados.
