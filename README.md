# Carrito de Compras — Introducción a JavaScript

Desafío de lógica y manipulación del DOM desarrollado como ejercicio del Módulo de Introducción a JavaScript de mi formación en Desarrollo Web Front-End con Desafío Latam.

Este proyecto es la décima pieza de mi portafolio, después de `01-curriculum-futbolista` (HTML básico), `02-curriculum-vitae-jferro` (Bootstrap 5), `03-pizzeria-ramos` (CSS), `04-flexbox-iguana` (Flexbox), `05-bootstrap-cuppon` (Bootstrap 5), `06-flexbox-chat` (Flexbox), `07-css-grid-ecommerce` (CSS Grid), `08-css-media-queries` (Media Queries) y `09-animacion-css-avanzado` (Animaciones CSS). Aquí di el salto a la interactividad real con JavaScript.

## 🎯 Objetivo

Practicar los fundamentos de JavaScript en el navegador mediante un contador de compras interactivo:

- Selección de elementos del DOM con `document.querySelector`
- Manejo de eventos con `addEventListener`
- Actualización dinámica de contenido con `textContent`
- Control de estado mediante variables (`let` y `const`)
- Lógica condicional para evitar valores negativos
- Refactorización de código aplicando el principio DRY (Don't Repeat Yourself)

## 🛠️ Tecnologías usadas

- HTML5 — estructura semántica del carrito
- CSS3 — estilos, Flexbox y efectos visuales (`hover`, `active`)
- JavaScript (ES6+) — manipulación del DOM, eventos y lógica de estado
- Flexbox — distribución de la tarjeta y alineación de botones
- Git y GitHub — control de versiones y publicación del portafolio
- GitHub Pages — despliegue de la versión en vivo

## 📁 Estructura del proyecto

```text
10-carrito-compra-javascript/
├── index.html          ← estructura de la tarjeta y el total
├── estilos.css         ← estilos, Flexbox y efectos visuales
├── index.js            ← lógica del carrito (DOM y eventos)
├── laptop.jpg          ← imagen local del producto
├── .gitignore          ← exclusión de archivos de editor
└── README.md
```

## 🎨 Secciones del sitio

Tarjeta del producto (`.card`)

- Imagen de la laptop cargada localmente (sin depender de internet)
- Título "Laptop Gamer AMD"
- Precio base dinámico inyectado desde JavaScript (`$400000`)
- Fila de cantidad con botones `+` y `-` centrados en el espacio derecho
- Bloque de "Total a pagar" integrado dentro de la tarjeta con línea divisoria
- Fondo verde claro (`#e2efc8`) en el `body` para resaltar la tarjeta

Lógica del carrito (`index.js`)

- Estado inicial: cantidad `0` y total `$0`
- Botón `+`: incrementa la cantidad y multiplica por el precio unitario
- Botón `-`: decrementa la cantidad solo si es mayor a `0`
- Prevención de valores negativos (la cantidad nunca baja de `0`)
- Función auxiliar `actualizarVista()` que centraliza la actualización del DOM

## 🧠 Aprendizajes

Manipulación del DOM:

- Uso de `document.querySelector` con selectores de ID (`#suma`, `#resta`) y clase (`.cantidad`, `.valor-total`, `.precio-inicial`).
- Actualización de la interfaz sin recargar la página.
- Diferencia entre `innerHTML` y `textContent` (este último es más seguro y rápido para texto plano).

Manejo de eventos y estado:

- Uso de `addEventListener('click', ...)` en lugar de `onclick`, permitiendo múltiples listeners y un código más moderno.
- Uso de `let` para variables mutables (`valorCantidad`) y `const` para referencias fijas (precio, elementos del DOM).
- Operadores de incremento/decremento (`++`, `--`) y control condicional (`if`) para la lógica del carrito.

Diseño y estilos:

- Limpieza de CSS eliminando selectores muertos (`.card input`, `.total-section .color`) que no correspondían al HTML.
- Integración del bloque de total dentro de la tarjeta usando Flexbox.
- Uso de `cursor: pointer`, `:hover` y `:active` para dar feedback visual en los botones sin alterar su tamaño.
- Imagen local (`./laptop.jpg`) con `background-size: contain` para evitar recortes y dependencias externas.

Refactorización y buenas prácticas:

- Creación de la función `actualizarVista()` para evitar duplicar la lógica de actualización entre los botones (principio DRY).
- Comentarios estructurados en CSS y JS (secciones numeradas, estilo consistente con proyectos anteriores).
- Historial de Git limpio con commits semánticos (`feat`, `docs`, `style`, `refactor`).
- Exclusión de `.vscode/` mediante `.gitignore`.

## 📅 Línea de tiempo

- 2024 — Ejercicio original del Módulo de Introducción a JavaScript en Desafío Latam
- Diciembre 2026 — Limpieza de HTML/CSS, integración del total en la tarjeta, corrección de imagen local y mejoras visuales
- Diciembre 2026 — Refactorización de JavaScript (`addEventListener`, `textContent`, `actualizarVista`) y publicación en GitHub Pages

## 👤 Autor

Joaquín Ferro Vasco

- 🎨 Diseñador Gráfico | Desarrollador Front-End en formación
- 📧 joaquin.ferro@gmail.com
- 🐙 [GitHub](https://github.com/JoaquinFerro)
- 🌐 [Portafolio personal](https://tu-portafolio.com)

Este proyecto forma parte de mi proceso de aprendizaje en desarrollo front-end. Agradezco cualquier comentario o sugerencia.