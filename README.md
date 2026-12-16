# TripEasy

«Tu próximo viaje empieza aquí». Web para organizar un viaje de 7 días: **Francia/París (días 1-2) → Roma (días 3-5) → Madrid (días 6-7)**.

HTML5, CSS3, JavaScript y LocalStorage. Sin servidor, base de datos ni dependencias.

## Qué incluye
- Itinerario de 7 días con horarios ajustables, visitas marcables, notas, mapa y avisos de cierre según la fecha.
- Transporte, alojamiento y gastronomía de cada ciudad.
- Calculadora de presupuesto editable.
- Lista de equipaje, con objetos propios.
- Asistente basado en reglas (no usa IA ni servicios externos).

## Perfil e inicio de sesión con Google
El apartado Perfil guarda tus datos en el navegador (no en un servidor, y no se sincronizan entre dispositivos). Cerrar sesión no borra los datos; usa «Borrar mis datos» si compartes el dispositivo. El inicio de sesión sirve para separar los datos de cada persona, no los protege con contraseña.

Para activar el botón de Google (gratis):
1. En https://console.cloud.google.com crea un proyecto.
2. En **Google Auth Platform**, completa la información de la app (público: externo).
3. En **Clients**, crea un cliente de tipo **Aplicación web**.
4. En **Orígenes autorizados de JavaScript** añade `https://javiercc-bit.github.io` (sin `/tripeasy`).
5. Copia el ID de cliente en `config.js`.

## En el móvil
Barra inferior de accesos, botones grandes y formularios sin zoom. Una vez publicada, puedes añadirla a la pantalla de inicio: en iPhone, Safari → Compartir → Añadir a pantalla de inicio; en Android, Chrome → menú → Añadir a pantalla de inicio. Necesita Internet.

## Probar en tu ordenador
Abre `index.html` con el navegador.

## Fotos
Al abrir la web, las fotos se cargan desde Wikipedia (hace falta Internet). Si una no carga, aparece una ilustración de `assets/`.

Para guardarlas dentro del proyecto, con Python 3 instalado:

    python3 descargar_fotos.py

Se guardan en `assets/fotos/` junto con `CREDITOS.md`. Sube esa carpeta también.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub, por ejemplo `tripeasy`.
2. Sube el **contenido** de esta carpeta (`index.html` debe quedar en la raíz).
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Elige `main` y la carpeta `/ (root)` y pulsa **Save**.
5. La web quedará en `https://TU-USUARIO.github.io/tripeasy/`.

## Datos guardados
Todo se guarda en el LocalStorage de tu navegador. No se sincroniza entre dispositivos.

## Precios (consultados en diciembre de 2026)
Cambian a menudo; confírmalos antes de reservar.

| Dato | Fuente |
|---|---|
| Torre Eiffel | https://www.toureiffel.paris/en/rates-opening-times |
| Louvre: cierre y festivos | https://musee.louvre.fr/en/visit/hours-admission |
| Transporte París-aeropuertos | https://www.iledefrance-mobilites.fr/en/tickets-fares/detail/paris-region-airports-ticket |
| Museos Vaticanos | https://www.museivaticani.va |
| Fontana di Trevi | https://www.npr.org/2026/02/03/g-s1-108471/trevi-fountain-fee-takes-effect |
| Panteón | https://www.wantedinrome.com/news/rome-raises-entry-fee-for-pantheon-from-5-to-7.html |
| Metro de Madrid | https://www.metromadrid.es/es/viaja-en-metro/titulos-y-tarifas/tarifas |

Son **estimaciones**, no tarifas confirmadas: vuelos, alojamiento, la mayoría de platos y restaurantes, y el Arco del Triunfo dentro del total de entradas.
