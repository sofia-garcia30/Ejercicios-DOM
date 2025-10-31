//ejercicio1
const inputTarea = document.getElementById("entradaTarea");
const btnAgregar = document.getElementById("btnAgregarTarea");
const lista = document.getElementById("listaTareas");
const mensajeError = document.getElementById("mensajeError");

function mostrarTareas() {
  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  lista.innerHTML = "";
  if (tareas.length === 0) mensajeError.textContent = "No hay tareas";
  else mensajeError.textContent = "";
  tareas.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t;
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.onclick = () => {
      tareas.splice(i, 1);
      localStorage.setItem("tareas", JSON.stringify(tareas));
      mostrarTareas();
    };
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}
btnAgregar.onclick = () => {
  if (inputTarea.value.trim() === "") return;
  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
  tareas.push(inputTarea.value);
  localStorage.setItem("tareas", JSON.stringify(tareas));
  inputTarea.value = "";
  mostrarTareas();
};
mostrarTareas();



//ejercicio2
const btnTema = document.getElementById("btnCambiarTema");
btnTema.onclick = () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("tema", document.body.classList.contains("dark-mode"));
};
if (localStorage.getItem("tema") === "true") document.body.classList.add("dark-mode");



//ejercicio3
const miniaturas = document.querySelectorAll(".miniaturas img");
const imgGrande = document.getElementById("imagenGrande");
const contenedorGrande = document.querySelector(".imagen-grande-container");
const btnCerrar = document.getElementById("btnCerrarImagen");
miniaturas.forEach(img => {
  img.onclick = () => {
    imgGrande.src = img.src;
    contenedorGrande.style.display = "block";
  };
});
btnCerrar.onclick = () => contenedorGrande.style.display = "none";



//ejercicio4
function actualizarHora() {
  const ahora = new Date();
  const hora = ahora.toLocaleTimeString();
  const div = document.getElementById("hora");
  div.textContent = hora;
  const h = ahora.getHours();
  div.style.color = h < 12 ? "#ff66b2" : h < 18 ? "#ff3385" : "#b30059";
}
setInterval(actualizarHora, 1000);
actualizarHora();



//ejercicio5
let puntaje = 0, tiempo = 30, juegoActivo = false;
const figura = document.getElementById("figura");
const puntajeSpan = document.getElementById("puntaje");
const tiempoSpan = document.getElementById("tiempo");
document.getElementById("btnIniciarJuego").onclick = () => {
  puntaje = 0; tiempo = 30; juegoActivo = true;
  figura.style.display = "block";
  const intervalo = setInterval(() => {
    if (!juegoActivo) return;
    tiempo--;
    tiempoSpan.textContent = tiempo;
    if (tiempo <= 0) {
      juegoActivo = false;
      figura.style.display = "none";
      alert(`Juego terminado! Puntaje: ${puntaje}`);
      clearInterval(intervalo);
    }
  }, 1000);
  moverFigura();
};
function moverFigura() {
  if (!juegoActivo) return;
  const x = Math.random() * (window.innerWidth - 60);
  const y = Math.random() * (window.innerHeight - 60);
  figura.style.left = x + "px";
  figura.style.top = y + "px";
  setTimeout(moverFigura, 700);
}
figura.onclick = () => {
  if (!juegoActivo) return;
  puntaje++;
  puntajeSpan.textContent = puntaje;
};



//ejercicio6
const preguntas = [
  { q: "¿De que es el color del cielo?", o: ["Azul", "Rojo"], c: 0 },
  { q: "¿Cuánto es 2 + 2?", o: ["3", "4"], c: 1 },
  { q: "¿Cuál es la capital de Francia?", o: ["Madrid", "París"], c: 1 },
  { q: "¿Qué animal dice 'miau'?", o: ["Gato", "Perro"], c: 0 }
];

let indice = 0;
let aciertos = 0;
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");
const resultadoQuiz = document.getElementById("resultadoQuiz");
const contador = document.getElementById("contador");
const barraProgreso = document.getElementById("barraProgreso");

function actualizarProgreso() {
  const porcentaje = ((indice) / preguntas.length) * 100;
  barraProgreso.style.width = `${porcentaje}%`;
  contador.textContent = `Pregunta ${indice + 1} de ${preguntas.length}`;
}

function mostrarPregunta() {
  if (indice >= preguntas.length) {
    barraProgreso.style.width = "100%";
    pregunta.textContent = "¡Quiz terminado!";
    opciones.innerHTML = "";
    resultadoQuiz.textContent = `Aciertos: ${aciertos}/${preguntas.length} `;
    contador.textContent = "Completado";
    return;
  }
  actualizarProgreso();
  const p = preguntas[indice];
  pregunta.textContent = p.q;
  opciones.innerHTML = "";
  resultadoQuiz.textContent = "";
  p.o.forEach((op, i) => {
    const b = document.createElement("button");
    b.textContent = op;
    b.onclick = () => {
      if (i === p.c) {
        resultadoQuiz.textContent = "¡Correcto!";
        aciertos++;
      } else {
        resultadoQuiz.textContent = "Incorrecto";
      }
      indice++;
      setTimeout(mostrarPregunta, 1000);
    };
    opciones.appendChild(b);
  });
}

mostrarPregunta();



//ejercicio7
document.getElementById("formValidacion").onsubmit = e => {
  e.preventDefault();
  
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const pass = document.getElementById("password");

  let valido = true;

  if (nombre.value.trim() === "") {
    document.getElementById("errorNombre").textContent = "Campo requerido";
    nombre.classList.add("invalido");
    nombre.classList.remove("valido");
    valido = false;
  } else {
    document.getElementById("errorNombre").textContent = "";
    nombre.classList.add("valido");
    nombre.classList.remove("invalido");
  }

  const correoValido = /\S+@\S+\.\S+/.test(correo.value);
  if (!correoValido) {
    document.getElementById("errorCorreo").textContent = "Correo inválido";
    correo.classList.add("invalido");
    correo.classList.remove("valido");
    valido = false;
  } else {
    document.getElementById("errorCorreo").textContent = "";
    correo.classList.add("valido");
    correo.classList.remove("invalido");
  }

  if (pass.value.length < 8) {
    document.getElementById("errorPassword").textContent = "Mínimo 8 caracteres";
    pass.classList.add("invalido");
    pass.classList.remove("valido");
    valido = false;
  } else {
    document.getElementById("errorPassword").textContent = "";
    pass.classList.add("valido");
    pass.classList.remove("invalido");
  }

  if (valido) {
    alert("Formulario válido");
    nombre.value = "";
    correo.value = "";
    pass.value = "";
    [nombre, correo, pass].forEach(c => c.classList.remove("valido"));
  }
};



//ejercicio8
const pantalla = document.getElementById("pantalla");
const botones = document.getElementById("botones");
["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"].forEach(txt=>{
  const b=document.createElement("button");
  b.textContent=txt;
  b.onclick=()=> {
    if (txt==="C") pantalla.textContent="";
    else if (txt==="=") {
      try {pantalla.textContent=eval(pantalla.textContent);}catch{pantalla.textContent="Error";}
    } else pantalla.textContent+=txt;
  };
  botones.appendChild(b);
});



//ejercicio9
const entradaMagica = document.getElementById("entradaMagica");
const salidaMagica = document.getElementById("salidaMagica");

entradaMagica.addEventListener("input", () => {
  const texto = entradaMagica.value;
  let resultadoHTML = "";

  for (let char of texto) {
    if (/[aeiouáéíóú]/i.test(char)) {
      resultadoHTML += `<span class="vocal">${char.toUpperCase()}</span>`;
    } else if (/[0-9]/.test(char)) {
      resultadoHTML += `<span class="numero">${char}</span>`;
    } else if (/[a-zñ]/i.test(char)) {
      resultadoHTML += `<span class="consonante">${char.toLowerCase()}</span>`;
    } else {
      resultadoHTML += char;
    }
  }

  salidaMagica.innerHTML = resultadoHTML;
});



//ejercicio10
document.querySelectorAll(".principal").forEach(btn=>{
  btn.onclick = ()=>{
    document.querySelectorAll(".subopciones").forEach(sub=>{
      if(sub!==btn.nextElementSibling) sub.style.display="none";
    });
    const sub = btn.nextElementSibling;
    sub.style.display = sub.style.display==="block"?"none":"block";
  };
});
