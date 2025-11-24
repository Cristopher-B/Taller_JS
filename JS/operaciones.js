let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

let opcion = prompt(
  "Elija una operación:\n" +
  "1. Suma\n" +
  "2. Resta\n" +
  "3. Multiplicación\n" +
  "4. División\n" +
  "5. Módulo\n" +
  "6. Potencia"
);

let resultado;

switch(opcion){
  case "1":
    resultado = num1 + num2;
    alert("La suma es: " + resultado);
    break;
  case "2":
    resultado = num1 - num2;
    alert("La resta es: " + resultado);
    break;
  case "3":
    resultado = num1 * num2;
    alert("La multiplicación es: " + resultado);
    break;
  case "4":
    if(num2 !== 0){
      resultado = num1 / num2;
      alert("La división es: " + resultado);
    } else {
      alert("Error: No se puede dividir entre 0.");
    }
    break;
  case "5":
    resultado = num1 % num2;
    alert("El módulo es: " + resultado);
    break;
  case "6":
    resultado = num1 ** num2;
    alert("La potencia es: " + resultado);
    break;
  default:
    alert("Opción no válida");
}