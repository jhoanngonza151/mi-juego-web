# Juego de Meteoritos

Juego web de supervivencia espacial: pilotas una nave con el mouse, esquivas una lluvia de meteoritos y recoges estrellas durante dos minutos hasta llegar a la Tierra.

**Jugar:** https://jhoanngonza151.github.io/mi-juego-web/

## Cómo se juega

- La nave sigue al mouse.
- Cada estrella que tocas suma 100 puntos.
- Tienes 3 combustibles. Cada choque con un meteorito te quita uno.
- Sobrevive los 2 minutos y llegas a la Tierra.
- Un guía llamado Mark va dando indicaciones durante la partida.
- Botón *Mute* para la música de fondo.

La dificultad sube sola: al minuto y a los 30 segundos cambian los meteoritos y la pantalla empieza a temblar y a latir en rojo.

## Cómo está hecho

HTML, CSS y JavaScript puro, sin librerías ni frameworks.

- **Colisiones:** cada meteorito y cada estrella lleva un área de colisión invisible; la detección compara rectángulos con `getBoundingClientRect()`.
- **Generación:** meteoritos y estrellas se crean por intervalos, en posiciones aleatorias, y se eliminan al cumplir su tiempo en pantalla.
- **Animaciones:** la caída, el temblor, el pulso rojo y el efecto "+100" están hechos con clases de CSS que el JavaScript añade y quita.
- **Estado:** vidas, puntaje y temporizador se manejan desde `game.js`.

## Correrlo en tu máquina

Descarga el repositorio y abre `index.html` en el navegador. No necesita instalar nada.
