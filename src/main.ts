// main.ts

// Referencias a los elementos del DOM
const numeroTurno = document.querySelector<HTMLHeadingElement>('.numero-turno')!;
const btnPrev = document.querySelector<HTMLButtonElement>('#prev')!;
const btnNext = document.querySelector<HTMLButtonElement>('#next')!;
const btnReset = document.querySelector<HTMLButtonElement>('#reset')!;
const inputTurno = document.querySelector<HTMLInputElement>('#nuevo-turno')!;
const btnSetTurno = document.querySelector<HTMLButtonElement>('#set-turno')!;

// Turno inicial
let turno: number = 0;

// Función para que todos los números tengan 2 dígitos
function actualizarDisplay() {
  numeroTurno.textContent = turno.toString().padStart(2, '0');
}

// Inicio display
actualizarDisplay();

// Eventos de los botones
btnNext.addEventListener('click', () => {
  turno++;
  if (turno > 99) turno = 0; // Reinicia al pasar de 99
  actualizarDisplay();
});


btnPrev.addEventListener('click', () => {
  if (turno > 0) turno--;
  actualizarDisplay();
});

btnReset.addEventListener('click', () => {
  turno = 0;
  actualizarDisplay();
});

btnSetTurno.addEventListener('click', () => {
  const nuevo = Number(inputTurno.value);

  if (isNaN(nuevo)) {
    alert('Por favor, introduce un número válido.');
  } else if (nuevo < 0 || nuevo > 99) {
    alert('El turno debe estar entre 0 y 99.');
  } else {
    turno = nuevo;
    actualizarDisplay();
    inputTurno.value = '';
  }
});

