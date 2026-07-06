const inputNumero1 = document.getElementById('numero1');
const inputNumero2 = document.getElementById('numero2');
const inputResultado = document.getElementById('resultado');

const sumar = (a, b) => a + b;

const restar = (a, b) => a - b;

const multiplicar = (a, b) => a * b;

const dividir = (a, b) => b !== 0 ? a / b : 'Error:Division entre 0?';


const calcularOperacion = (operacion) => {

  const numero1 = parseFloat(inputNumero1.value);
  const numero2 = parseFloat(inputNumero2.value);

  if (isNaN(numero1) || isNaN(numero2)) {
    Swal.fire({
      icon: 'error',
      title: 'Datos inválidos',
      text: 'Por favor ingresa dos números válidos antes de calcular.'
    });
    return;
  }

  let resultado;

  switch (operacion) {
    case 'suma':
      resultado = sumar(numero1, numero2);
      break;
    case 'resta':
      resultado = restar(numero1, numero2);
      break;
    case 'multiplicacion':
      resultado = multiplicar(numero1, numero2);
      break;
    case 'division':
      resultado = dividir(numero1, numero2);
      break;
    default:
      Swal.fire({
        icon: 'error',
        title: 'Operación no reconocida',
        text: 'La operación solicitada no existe.'
      });
      return;
  }

  if (resultado === 'Error: División por cero') {
    Swal.fire({
      icon: 'error',
      title: 'División por cero',
      text: 'No se puede dividir un número entre cero.'
    });
    inputResultado.value = '';
    return;
  }

  inputResultado.value = resultado;
};