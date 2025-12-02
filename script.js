const tarea = document.getElementById("tarea");
const counter = document.getElementById("counter");

let character = 0;

tarea.addEventListener("keyup", (e)=>{

 console.log(e.target.value);


 if (e.target.value.length>200){
let largo = e.target.value.length;
counter.textContent= `Characters where passed → ${largo} characters`
counter.style.color="red";
counter.classList.add("blinkis");

 }else{
let largo = e.target.value.length;
 counter.textContent= `Characters → ${largo}  `
counter.style.color="white";
counter.classList.remove("blinkis");
 }





})