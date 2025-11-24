let opcion;

do {
  opcion = prompt(
    "==== MENÚ DE OPERACIONES ====\n" +
    "1. Sumar\n" +
    "2. Restar\n" +
    "3. Multiplicar\n" +
    "4. Dividir\n" +
    "5. Módulo\n" +
    "6. Potencia\n" +
    "7. Salir\n" +
    "Elija una opción:"
  );

  switch (opcion) {

    case "1": {
      let a = parseFloat(prompt("Ingrese el primer número:"));
      let b = parseFloat(prompt("Ingrese el segundo número:"));
      alert("Resultado: " + (a + b));
      break;
    }

    case "2": {
      let a = parseFloat(prompt("Ingrese el primer número:"));
      let b = parseFloat(prompt("Ingrese el segundo número:"));
      alert("Resultado: " + (a - b));
      break;
    }

    case "3": {
      let a = parseFloat(prompt("Ingrese el primer número:"));
      let b = parseFloat(prompt("Ingrese el segundo número:"));
      alert("Resultado: " + (a * b));
      break;
    }

    case "4": {
      let a = parseFloat(prompt("Ingrese el dividendo:"));
      let b = parseFloat(prompt("Ingrese el divisor:"));

      if (b === 0) {
        alert("Error: No se puede dividir entre 0.");
      } else {
        alert("Resultado: " + (a / b));
      }
      break;
    }

    case "5": {
      let a = parseFloat(prompt("Ingrese el primer número:"));
      let b = parseFloat(prompt("Ingrese el segundo número:"));
      alert("Resultado: " + (a % b));
      break;
    }

    case "6": {
      let a = parseFloat(prompt("Ingrese la base:"));
      let b = parseFloat(prompt("Ingrese el exponente:"));
      alert("Resultado: " + (a ** b));
      break;
    }

    case "7":
      alert("Saliendo del programa...");
      break;

    default:
      alert("Opción no válida. Intente nuevamente.");
  }

} while (opcion !== "7");
