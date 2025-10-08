import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {


let quien = ['la colombiana', 'mi hija', 'el toro', 'mi abuela' ];
let accion = ['secuestro', 'salio corriendo', 'bomitó, lloró'];
let que = ['en mi cuerpo', 'con mis cosas', 'mi vida'];
let cuando = ['y me quede dormido', 'despues de comer', 'mientras pellizcaba cristales', 'cuando fumaba oregano'];

let randomQuien = quien[Math.floor(Math.random() * quien.length)];
let randomAccion = accion[Math.floor(Math.random() * accion.length)];
let randomQue = que[Math.floor(Math.random() * que.length)];
let randomCuando = cuando[Math.floor(Math.random() * cuando.length)];

 
let excusa = `${randomQuien} ${randomAccion} ${randomQue} ${randomCuando}.`;

console.log(excusa)

let miParrafo = document.getElementById("excusa");
  miParrafo.textContent = excusa ;

}; 

