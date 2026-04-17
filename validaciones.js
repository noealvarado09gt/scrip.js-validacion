const formulario = document.getElementById("formulario")
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const nota3 = document.getElementById("nota3");
const nota4 = document.getElementById("nota4");

formulario.eddEventListener("submit",function(valido){
    valido.preventDefault();
});

const valor1 = nota1.value.trim();
const valor2 = nota2.value.trim();
const valor3 = nota3.value.trim();
const valor4 = nota4.value.trim();

if (valor1 === ''|| valor2 === ''|| valor3 === ''||valor4 === '') {
    mensaje.textContent = 'todos los campos deben esatar llenos';
    return false;
}

const Num1 = Number(valor1);
const Num2 = Number(valor2);
const Num3 = Number(valor3);
const Num4 = Number(valor4);

if ((isNaN)(Num1) ||(isNaN)(Num2) ||(isNaN)(Num3) ||(isNaN)(Num4)){
   mensaje.textContent = "todas las notas deben ser numeros"
   return false;

}

if(
Num1 < 0 || Num1 > 100 ||
Num2 < 0 || Num2 > 100 ||
Num3 < 0 || Num3 > 100 ||
Num4 < 0 || Num4 > 100 

){
mensaje.textContent = 'las notas deben estar en el rango de 0 a 100' 
return false;   
}

const promedio = (Num1 + Num2 + Num3 + Num4) / 4;
const promedioTotal = Math.floor(promedio);

let estado = '';
if (promedioTotal >= 90 && promedioTotal <= 100) {
    estado = 'A';
} else if (promedioTotal >= 70){
    estado = 'B';
} else if (promedioTotal >= 60){
    estado = 'C';
}else if (promedioTotal  >= 50){

} else {
    Estado = 'E';
}

