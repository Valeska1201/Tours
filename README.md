# Tours

Tours por viñedos de Chile





Crea una landing page completa en HTML, CSS y JavaScript para una empresa de enoturismo chilena llamada "ViñedosChile". La página debe estar en español y tener el siguiente contenido y funcionalidad:



\---



\## ESTRUCTURA GENERAL (index.html)



\### Navegación

\- Barra de navegación fija en la parte superior con logo "🍷 ViñedosChile" y links a secciones: Tours, Experiencia, Contacto.

\- Al hacer scroll más de 80px, agregar clase "scrolled" a la nav (cambio visual vía CSS).



\### Hero / Carrusel

\- Sección hero con un carrusel automático de 5 slides de fondo (imágenes de 5 valles chilenos: Maipo, Colchagua, Casablanca, Aconcagua, Bío Bío).

\- El carrusel avanza automáticamente cada 4.4 segundos con animación CSS.

\- Puntos de navegación (dots) debajo que permiten saltar a un slide específico llamando goToSlide(index).

\- Sobre el carrusel, un bloque de contenido centrado con: eyebrow "Rutas del Vino · Chile", título principal con <em> en "Viñedos de Chile", divisor decorativo, subtítulo y botón CTA "Reservar mi experiencia" que lleva a #tours.



\### Sección Tours (#tours)

\- Header de sección con label, título, línea dorada decorativa y párrafo descriptivo.

\- Grid de 6 tarjetas de tour (tour-card), una por viñedo:

&#x20; 1. Viña Concha y Toro — Valle del Maipo — $85.000 CLP — 5 horas — Máx. 20 pax — Pirque, RM

&#x20; 2. Viña Montes — Valle de Colchagua — $110.000 CLP — 7 horas — Máx. 12 pax — Santa Cruz

&#x20; 3. Casas del Bosque — Valle de Casablanca — $72.000 CLP — 4 horas — Máx. 18 pax — Casablanca

&#x20; 4. Viña Errázuriz — Valle del Aconcagua — $95.000 CLP — 6 horas — Máx. 14 pax — Panquehue

&#x20; 5. Lapostolle · Clos Apalta — Valle de Colchagua — $145.000 CLP — Todo el día — Máx. 8 pax — Santa Cruz

&#x20; 6. Viña Gillmore — Valle del Maule — $68.000 CLP — 4 horas — Máx. 16 pax — Talca



\- Cada tarjeta incluye:

&#x20; - Imagen/banner de fondo con badge (ej. "Más Popular", "Exclusivo") y nombre del valle.

&#x20; - Nombre de la bodega como h3.

&#x20; - Metadatos con iconos SVG: ubicación, duración, capacidad máxima.

&#x20; - Párrafo descriptivo del tour.

&#x20; - Precio por persona.

&#x20; - Botón "Ver itinerario y comidas" que expande/colapsa un panel animado (toggleItinerary).

&#x20; - Panel colapsable con: itinerario horario (timeline con horas) y sección de comidas incluidas (grilla con ícono, título y descripción de cada comida).

&#x20; - Formulario de reserva con campos: nombre completo, RUT, teléfono, email, selector de fecha/horario disponible (poblado dinámicamente por JS). Botón "Reservar ahora".

&#x20; - Mensaje de reserva duplicada (oculto por defecto) con nombre del tour, fecha y RUT.

&#x20; - Mensaje de éxito (oculto por defecto): "🍷 ¡Reserva confirmada! Te enviaremos los detalles a tu correo."



\### Sección Experiencia (#experience)

\- Fondo oscuro con label, título con <em>, regla dorada.

\- Grid de 4 stats: 6 Valles únicos 🍇 | +30 Bodegas premium 🏅 | +12k Viajeros felices 👥 | 4.9 Calificación promedio ⭐



\### Footer (#contacto)

\- Columna de marca: nombre, descripción y links de redes sociales (Facebook, Instagram, X, YouTube, TikTok).

\- Columna navegación: links internos + Blog del vino + Grupos \& Empresas.

\- Columna legal: Términos y condiciones, Política de privacidad, Política de reembolsos, Aviso de cookies.

\- Bloque de contacto (<address>): dirección (Av. Providencia 1234, Of. 501, Santiago), teléfono (+56 2 2345 6789), correos (reservas@vinedoschile.cl, info@vinedoschile.cl), WhatsApp (+56 9 8765 4321).

\- Sección de Términos y Condiciones expandida con 6 puntos: reservas (50% al confirmar, saldo 48h antes), cancelaciones (política escalonada), edad mínima 18 para cata, responsabilidad como intermediario, protección de datos Ley 19.628, modificaciones por fuerza mayor.

\- Barra inferior: copyright 2025 ViñedosChile SpA, RUT 76.543.210-8.



\### Botón volver al inicio

\- Botón flotante con ícono de flecha, visible solo cuando scrollY > 400px, hace scroll suave al top.



\---



\## JAVASCRIPT (main.js)



\### Carrusel

\- Sincronizar dots cada 4.4s con el slide actual.

\- goToSlide(index): clonar el track, reposicionar al slide dado y reiniciar la animación CSS.



\### Fechas disponibles por tour (objeto tourSchedules)

\- Cada tour tiene un array de fechas con: value (YYYY-MM-DD|HH:MM), label legible en español, y spots (cupos disponibles).

\- Tours y fechas disponibles entre mayo y junio 2026:

&#x20; - concha-y-toro: 8 fechas en fines de semana

&#x20; - montes: 6 fechas los viernes

&#x20; - casas-del-bosque: 6 fechas los sábados

&#x20; - errazuriz: 5 fechas los sábados

&#x20; - lapostolle: 4 fechas los viernes (cupos muy limitados, 3–8)

&#x20; - gillmore: 6 fechas los domingos



\### Poblar selectores al cargar

\- En DOMContentLoaded, poblar todos los <select class="fecha-tour"> con sus opciones según data-tour.

\- Mostrar cupos disponibles en el label. Si spots === 0, deshabilitar la opción y marcar como "(Agotado)".



\### Validaciones

\- validateRut(rut): algoritmo módulo 11 chileno. Aceptar dígito verificador numérico o K.

\- validatePhone(phone): números móviles chilenos. Aceptar formatos: +56912345678, +56 9 XXXX XXXX, 9XXXXXXXX.

\- validateEmail(email): regex RFC 5322 simplificado.



\### Autoformato en tiempo real

\- RUT: al escribir, formatear automáticamente como XX.XXX.XXX-D.

\- Teléfono: al escribir, formatear automáticamente como +56 9 XXXX XXXX.



\### Validación en blur

\- RUT, teléfono y email: mostrar error inline si el valor es inválido al salir del campo. Limpiar error si se corrige.



\### submitForm(e, form)

\- Prevenir submit nativo.

\- Limpiar errores previos.

\- Verificar que todos los campos required estén llenos.

\- Validar RUT, teléfono y email.

\- Verificar reserva duplicada: un mismo RUT no puede reservar el mismo tour dos veces, ni tener reservas en tours distintos simultáneamente.

&#x20; - Si duplicado: mostrar el div .form-duplicate con nombre del tour, fecha y RUT ya registrado.

\- Si todo OK: guardar reserva en localStorage (clave: 'vinedos\_bookings') con nombre, rut, telefono, email, fecha, fechaLabel, tourId, timestamp ISO.

\- Ocultar el formulario y mostrar .form-success.



\### toggleItinerary(btn)

\- Expandir/colapsar el panel .itinerary-detail con animación CSS de max-height.

\- Al expandir: después de la transición, setear max-height a 'none' para contenido dinámico.



\### Scroll behaviors

\- Nav: agregar clase 'scrolled' al pasar 80px.

\- Botón top: agregar clase 'visible' al pasar 400px.



\---



\## CSS (styles.css)



\### Variables y tokens

\- Paleta: fondo muy oscuro (#0d0b08), negro suave (#111), tonos cálidos de vino borgoña (#6b1a1a, #8b2222), oro principal (#c9a84c), oro claro (#e2c97e), oro oscuro (#a07830).

\- Tipografías: Cormorant Garamond (serif elegante para títulos), Cinzel (mayúsculas decorativas), Lato (sans-serif para cuerpo).



\### Layout general

\- Fondo oscuro, texto en beige cálido (#e8dcc8), box-sizing border-box, scroll suave.



\### Navegación

\- Fija, fondo transparente por defecto. Al tener clase "scrolled": fondo negro semitransparente con backdrop-filter blur.



\### Hero

\- Ocupa 100vh. El carrusel es una animación CSS infinita que hace pan horizontal por 5 slides (background-images de gradientes simulando viñedos: verdes, dorados, morados, etc.).

\- El overlay oscuro gradiente permite leer el texto.

\- Botón CTA con borde dorado y hover con fondo dorado.



\### Tarjetas de tour

\- Grid de 3 columnas en desktop, 2 en tablet, 1 en móvil.

\- Cada tarjeta tiene borde sutil, fondo oscuro, sombra suave. Al hacer hover: elevar con sombra dorada.

\- Banner de imagen con gradiente de color distinto por viñedo (clase .valle-maipo, .valle-colchagua, etc.).

\- Badge posicionado en esquina superior izquierda con borde dorado.

\- Precio destacado en dorado.



\### Formulario de reserva

\- Campos con fondo muy oscuro, borde dorado sutil, color de texto beige.

\- Focus: borde dorado más brillante, glow sutil.

\- Clase .error en inputs: borde rojo. Mensajes .error-msg en rojo debajo del campo.

\- .form-duplicate: fondo vino oscuro, borde rojo, oculto por defecto (display:none).

\- .form-success: fondo verde oscuro, oculto por defecto.

\- Botón "Reservar ahora": fondo dorado, texto oscuro, hover más brillante.



\### Itinerario colapsable

\- .itinerary-detail: max-height 0, overflow hidden, transición 0.4s ease. Con clase .open: max-height animado.

\- Timeline: lista con línea vertical dorada y puntos dorados.

\- Meals grid: 3 columnas con ícono emoji grande.



\### Sección experiencia

\- Fondo #111, grid de 4 stats con número grande en dorado.



\### Footer

\- Fondo muy oscuro, grid de columnas. Links con hover dorado.

\- Footer-contact: grid de 4 items con ícono y texto.

\- Footer-terms: caja con borde dorado sutil, texto pequeño, padding generoso.



\### Botón flotante top

\- Posición fija bottom-right, fondo dorado, invisible por defecto. Clase .visible: opacity 1, translateY 0.



\### Responsive

\- Breakpoints en 768px y 480px para adaptar grids y tamaños de fuente.



\---



\## Fuentes externas requeridas

Google Fonts: Cormorant Garamond (ital,wght@0,300;0,400;0,600;1,300;1,400), Cinzel (wght@400;600), Lato (wght@300;400;700).}

