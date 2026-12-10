let contador = 0;
let detalleVisible = false;

const pi = 3.14;
const gravedad = 9.8;


let texto1 = document.getElementById("nota1").value;
let texto2 = document.getElementById("nota2").value;
let texto3 = document.getElementById("nota3").value;

function calcularMedia(){

    //Que no temgamos datos en blanco
 
    if (texto1 === "" || texto2 === "" || texto3 === "") {
       document.getElementById("resultado").textContent = "ERROR: introduce 3 notas.";
    } else {
        let nota1 =Number(texto1);
         let nota2 =Number(texto2);
         let nota3 =Number(texto3);

         if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
            document.getElementById("resultado").textContent = "ERROR: la notas deben estar entre 0 y 10.";


         } else {

            let media = (nota1+nota2+nota3)/3;

            let mensaje =""; 
            if (media < 5) {
                 mensaje=" suspenso";



            } else if (media < 7) {

                 mensaje=" aprobado";

               
            } else if (media < 9) {
               mensaje=" notable";
               
            } else {
               mensaje=" sobresaliente";
               
            } 
               document.getElementById("resultado") .textContent = "la media es "+media+mensaje;
            
            
         }
        
    }


}