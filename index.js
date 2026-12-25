/* ==========================================================================
   1. REFERENCIAS AL DOM
   ========================================================================== */

/* Capturamos los elementos del HTML que vamos a modificar */
const suma = document.querySelector('#suma');
const resta = document.querySelector('#resta');
const cantidad = document.querySelector('.cantidad');
const total = document.querySelector('.valor-total');
const precioUnitario = document.querySelector('.precio-inicial');

/* ==========================================================================
   2. ESTADO Y CONSTANTES
   ========================================================================== */

/* Precio unitario fijo del producto */
const precio = 400000;

/* Variable de estado: cantidad actual seleccionada por el usuario */
let valorCantidad = 0;

/* ==========================================================================
   3. INICIALIZACIÓN DE LA VISTA
   ========================================================================== */

/* Pintamos el precio base, la cantidad inicial y el total en $0 */
precioUnitario.textContent = precio;
cantidad.textContent = valorCantidad;
total.textContent = 0;

/* ==========================================================================
   4. FUNCIÓN AUXILIAR (PRINCIPIO DRY)
   ========================================================================== */

/* Centraliza la actualización del DOM para no repetir lógica en cada botón */
const actualizarVista = () => {
  cantidad.textContent = valorCantidad;
  total.textContent = valorCantidad * precio;
};

/* ==========================================================================
   5. EVENTOS
   ========================================================================== */

/* Botón suma: incrementa la cantidad y actualiza la vista */
suma.addEventListener('click', () => {
  valorCantidad++;
  actualizarVista();
});

/* Botón resta: decrementa solo si la cantidad es mayor a 0 */
resta.addEventListener('click', () => {
  if (valorCantidad > 0) {
    valorCantidad--;
    actualizarVista();
  }
});