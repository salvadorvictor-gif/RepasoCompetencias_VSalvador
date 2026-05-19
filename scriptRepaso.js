// Este array contiene todos los temas(y su contenido) que aparecen en cada una de las tarjetas
const temas = [

  //TARJETA 1  ----------------------------------------------------------------------
  {
    id: "variables",
    num: "01",
    titulo: "Variables y tipos",
    grupo: "fundamentos",
    codigo: `let usuario = "Mario";
let edad = 19;
let activo = true;

console.log(usuario);
console.log(typeof edad);`,

    codigoExplicacion:"Tenemos diferentes variables con distintos tipos y se comprueba su tipo con typeof.",
    demo: "variables",
    interpretacion:"Las variables permiten guardar información para usarla más adelante dentro del programa"
  },

  //TARJETA 2  ----------------------------------------------------------------------
  {
    id: "operadores",
    num: "02",
    titulo: "Operadores",
    grupo: "fundamentos",
    codigo: `let a = 8;
let b = 3;

console.log(a + b);
console.log(a % b);
console.log(a > b && b > 0);`,

    codigoExplicacion:"El codigo realiza operaciones matemáticas y lógicas básicas.",
    demo: "operadores",
    interpretacion:"Los operadores sirven para hacer cálculos y comparar valores en JavaScript."
  },

  //TARJETA 3  ----------------------------------------------------------------------
  {
    id: "condicionales",
    num: "03",
    titulo: "Condicionales",
    grupo: "logica",
    codigo: `let nota = 6;

if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}`,

    codigoExplicacion: "El código evalúa la nota y muestra un resultado distinto.",
    demo: "condicionales",
    interpretacion: "Los condicionales permiten que el programa tome decisiones según una condición"
  },

  //TARJETA 4  ----------------------------------------------------------------------
  {
    id: "bucles",
    num: "04",
    titulo: "Bucles",
    grupo: "logica",
    codigo: `let lista = ["HTML", "CSS", "JS"];

for (let i = 0; i < lista.length; i++) {
  console.log(lista[i]);
}`,

    codigoExplicacion: "Recorre un array y muestra cada elemento.",
    demo: "bucles",
    interpretacion: "MLos bucles repiten código automáticamente sin tener que escribirlo varias veces"
  },

  //TARJETA 5  ----------------------------------------------------------------------
  {
    id: "arrays",
    num: "05",
    titulo: "Arrays",
    grupo: "logica",
    codigo: `let tareas = ["estudiar", "programar"];

tareas.push("repasar");

console.log(tareas);`,

    codigoExplicacion: "El código añade un elemento a la lista y la muestra.",
    demo: "arrays",
    interpretacion: "Los arrays se usan para guardar varios datos dentro de una misma variable"
  },

  //TARJETA 6  ----------------------------------------------------------------------
  {
    id: "funciones",
    num: "06",
    titulo: "Funciones",
    grupo: "fundamentos",
    codigo: `function saludar(nombre) {
  return "Hola " + nombre;
}

console.log(saludar("Ana"));`,

    codigoExplicacion:"El código llama a la función y muestra el saludo devuelto.",
    demo: "funciones",
    interpretacion: "Las funciones permiten reutilizar código y mantener el programa más organizado"
  },

  //TARJETA 7  ----------------------------------------------------------------------
  {
    id: "dom",
    num: "07",
    titulo: "DOM",
    grupo: "dom",
    codigo: `let titulo = document.getElementById("titulo");

titulo.innerHTML = "Nuevo texto";`,

    codigoExplicacion: "El código cambia el contenido de un elemento HTML.",
    demo: "dom",
    interpretacion: "El DOM permite modificar elementos de la página web usando JavaScript"
  },

  //TARJETA 8  ----------------------------------------------------------------------
  {
    id: "eventos",
    num: "08",
    titulo: "Eventos",
    grupo: "dom",
    codigo: `document.addEventListener("click", () => {
  console.log("Click detectado");
});`,

    codigoExplicacion: "El código detecta un clic en la página.",
    demo: "eventos",
    interpretacion: "Los eventos detectan acciones del usuario como clicks o teclas pulsadas."
  },

  //TARJETA 9  ----------------------------------------------------------------------
  {
    id: "math",
    num: "09",
    titulo: "Math",
    grupo: "utiles",
    codigo: `console.log(Math.floor(4.8));
console.log(Math.abs(-10));`,

    codigoExplicacion: "El código redondea números y obtiene valores absolutos.",
    demo: "math",
    interpretacion: "Math incluye funciones matemáticas útiles para cálculos y operaciones numéricas"
  },

  //TARJETA 10  ----------------------------------------------------------------------
  {
    id: "strings",
    num: "10",
    titulo: "Strings",
    grupo: "fundamentos",
    codigo: `let texto = "hola";

console.log(texto.toUpperCase());`,

    codigoExplicacion: "El código convierte el texto a mayúsculas.",
    demo: "strings",
    interpretacion: "Los strings permiten trabajar y modificar texto dentro del programa"
  },

  //TARJETA 11  ----------------------------------------------------------------------
  {
    id: "fechas",
    num: "11",
    titulo: "Fechas",
    grupo: "utiles",
    codigo: `let hoy = new Date();

console.log(hoy.toLocaleDateString());`,

    codigoExplicacion: "El código muestra la fecha actual formateada.",
    demo: "fechas",
    interpretacion: "Las fechas sirven para trabajar con tiempo, calendarios y datos temporales"
  },

  //TARJETA 12  ----------------------------------------------------------------------
  {
    id: "formularios",
    num: "12",
    titulo: "Formularios",
    grupo: "dom",
    codigo: `let valor = document.getElementById("input").value;`,

    codigoExplicacion: "El código obtiene el valor de un input.",
    demo: "formularios",
    interpretacion: "Los formularios permiten recoger información escrita por el usuario"
  },

  //TARJETA 13  ----------------------------------------------------------------------
  {
    id: "errores",
    num: "13",
    titulo: "Errores típicos",
    grupo: "utiles",
    codigo: `throw new Error("Error de ejemplo");`,
    codigoExplicacion: "El código provoca un error controlado.",
    demo: "errores",
    interpretacion: "Permiten detectar y entender problemas en el código  para poder corregirlos"
  }
];

// Variables que se utilizan para el DOM y el estado de la aplicación
let lista = null;
let panel = null;
let overlay = null;

// Guarda qué tema está abierto
let temaActivo = 0;

// Array de ejemplo que he utilizado para la demo de los arrays esta aqui para que se mantenga su valor aunque se cambie de tema ya que si estuviese dentro de prepararDemo se reiniciaría cada vez que se abriera el panel
let listaDemo = ["estudiar", "practicar"];


// Cuando carga toda la página se ejecuta este event listener que carga los elementos en la pagina 
document.addEventListener("DOMContentLoaded", () => {

  lista = document.getElementById("lista");
  panel = document.getElementById("panel");
  overlay = document.getElementById("overlay");


  //muestra las tarjetas en la pagina
  mostrarLista();

 //configuracion del boton para cerrar el panel(la X de arriba a la derecha)
  document
    .getElementById("cerrarPanel")
    ?.addEventListener("click", cerrarPanel);

  // Event listeners simples para el buscador y la pestaña de filtros que llaman a sus respectivas funciones 
  document
    .getElementById("buscador")
    ?.addEventListener("input", filtrar);
  document
    .getElementById("filtro")
    ?.addEventListener("change", filtrar);
});

//-------------------------------------------------------------
// Funcion que muestra todas las tarjetas en la pagina
function mostrarLista() {

  lista.innerHTML = "";

  // Recorrer el array del principio y crea una tarjeta por cada tema con la estructura que hay en el innerHTML
  temas.forEach((tema, index) => {
    const card = document.createElement("div");
    card.className = "tema-card";

    // Guarda los datos para poder hacer el filtrado de las tarjetas 
    card.dataset.tags =
      `${tema.grupo} ${tema.titulo.toLowerCase()}`;

    // estructura de la tarjeta para el html
    card.innerHTML = `
      <div class="num">${tema.num}</div>
      <h5>${tema.titulo}</h5>
      <p>${tema.grupo}</p>
    `;

    // Event listener para abrir el panel al hacer click en la tarjeta
    card.addEventListener("click", () => abrirTema(index));
    lista.appendChild(card);
  });
}

// --------------------------------------------------------------
//Funcion que abre el panel con toda la informacion del tema de la tarjeta donde se ha hecho click
function abrirTema(index) {

  //Se declara esta variable para saber que tema esta abierto
  temaActivo = index;
  const t = temas[index];

  contenidoPanel.innerHTML = `
    <h2 class="mb-4">${t.titulo}</h2>

    <div class="bloque mb-4">
      <h3 class="h5">¿Qué es?</h3>
      <p>${t.interpretacion}</p>
    </div>

    <div class="bloque mb-4">
      <h3 class="h5">Ejemplo de código</h3>
      <pre class="mb-0"><code>${t.codigo}</code></pre> <!-- Para esto me ha ayudado la ia ya que la etiqueta pre sirve para convservar los espacios y los saltos de linea igual que en el codigo. Y la etiqueta code para que visualmente se vea como codigo-->
    </div>

    <div class="bloque mb-4">
      <h3 class="h5">¿Para qué sirve?</h3>
      <p>${t.codigoExplicacion}</p>
    </div>

    <div class="bloque demo-box mb-4">
      
      <h3 class="h5">Prueba interactiva</h3>
      <p class="small mb-3"> Modifica valores para ver el resultado.</p>
      <div id="demoControls" class="d-flex flex-wrap gap-2 mb-3"></div>
      <button id="runDemo" class="btn btn-primary">Realizar demo</button>
      <div id="demoResult" class="mt-3">Resultado...</div>

    </div>

    <div class="d-flex justify-content-between mt-4 pt-3 border-top">

      <button id="btnAnterior" class="btn btn-outline-primary" ${index === 0 ? "disabled" : ""}>Anterior</button>
      <button id="btnSiguiente" class="btn btn-outline-primary" ${index === temas.length - 1 ? "disabled" : ""}>Siguiente </button>

    </div>
  `;

  //Se llama a esta funcion para cargar la demo correspondiente 
  prepararDemo(t.demo);

  document
    .getElementById("runDemo")
    ?.addEventListener("click", () => {
      ejecutarDemo(t.demo);
    });

  //Rapido event listener para los botones siguiente y anterior que llaman a la funcion abrirTema con el indice del tema siguiente o anterior
  document
    .getElementById("btnAnterior")
    ?.addEventListener("click", () => {
      if (temaActivo > 0) {
        abrirTema(temaActivo - 1);
      }
    });

  document
    .getElementById("btnSiguiente")
    ?.addEventListener("click", () => {
      if (temaActivo < temas.length - 1) {
        abrirTema(temaActivo + 1);
      }
    });

  //Cambio en la clase del css del panel ya que en el css para que no se vean aparece como hidden
  panel.classList.add("show");
  overlay.classList.add("show");
  
}

// --------------------------------------------------------------
//Cierra el panel quitando la clase show del css para que deje de verse 
function cerrarPanel() {

  panel.classList.remove("show");
  overlay.classList.remove("show");
}

// --------------------------------------------------------------
//
function filtrar() {

  // Texto búsqueda
  const texto =
    document
      .getElementById("buscador")
      .value
      .toLowerCase();

  // Grupo seleccionado
  const grupo =
    document.getElementById("filtro").value;

  // Recorrer tarjetas
  document.querySelectorAll(".tema-card").forEach(card => {

    // Coincidencia texto
    const okTexto =
      card.dataset.tags.includes(texto);

    // Coincidencia grupo
    const okGrupo =
      grupo === "todos" ||
      card.dataset.tags.includes(grupo);

    // Mostrar u ocultar
    card.style.display =
      (okTexto && okGrupo)
        ? "block"
        : "none";
  });
}

// --------------------------------------------------------------
//FUncion que prepara el contenido necesario para cada demo dependiendo del tema
function prepararDemo(tipo) {

  const controls = document.getElementById("demoControls");
  const result = document.getElementById("demoResult");

  // HTML con los inputs de cada demo
  const demos = {

    variables: `
      <input id="demoNombre" class="form-control" placeholder="Nombre">
      <input id="demoEdad" class="form-control" type="number" placeholder="Edad">
    `,
    operadores: `
      <input id="a" class="form-control" type="number" placeholder="Número 1">
      <input id="b" class="form-control" type="number" placeholder="Número 2">
    `,
    condicionales: `<input id="notaDemo" class="form-control" type="number" placeholder="Nota examen">`,
    bucles: `<input id="palabras" class="form-control" placeholder="Palabras(separadas por comas)">`,
    arrays: `<input id="itemArray" class="form-control" placeholder="Añadir tarea">`,
    funciones: `<input id="nombreFuncion" class="form-control" placeholder="Escribe un nombre">`,
    dom: `<input id="nombreDom" class="form-control" placeholder="Nombre">`,
    eventos: `<input id="teclaDemo" class="form-control" placeholder="Pulsa una tecla">`,
    math: `<input id="numMath" class="form-control" type="number" placeholder="Número decimal">`,
    strings: `<input id="textoString" class="form-control" placeholder="Texto">`,
    fechas: `<input id="fechaInput" class="form-control" type="date">`,
    formularios: `<input id="campoForm" class="form-control" placeholder="Campo formulario">`,
    errores: `<input id="notaError" class="form-control" placeholder="Demo error">`
  };

  // Esto carga los inputs de cada demo
  controls.innerHTML = demos[tipo] || "";

  //La demo de evenetos es la unica que necesita un eventListener ya que para funcionar y mostrar para que sirve necesita detectar las teclas que se pican, para esto he necesitado ayuda completa de la ia ya que no se me ocurria como hacerlo
  if (tipo === "eventos") {
    setTimeout(() => {
      const input =
        document.getElementById("teclaDemo");

      input?.addEventListener("keydown", e => {
        result.innerHTML =
          "Tecla presionada: " + e.key;
      });
    }, 0);
  }
}


// --------------------------------------------------------------
// En esta funcion se ejecuta el codigo necesario para realizar cada demo dependiendo del tema(tipo) 
function ejecutarDemo(tipo) {

  const r = document.getElementById("demoResult");

  // Reseteo de los estilos del resultado 
  r.style.color = "";
  r.style.background = "";
  r.style.padding = "";

  const get = id => document.getElementById(id)?.value; // constante para no tener que escribir esto cada vez

  // VARIABLES ------------------------------------------------------------
  if (tipo === "variables") {
    const nombre = get("demoNombre") || "";
    const edad = Number(get("demoEdad"));
    r.innerHTML = `Nombre: ${nombre} - Edad: ${edad} (tipo: ${typeof edad})`;
  }

  // OPERADORES ------------------------------------------------------------
  if (tipo === "operadores") {
    const a = Number(get("a"));
    const b = Number(get("b"));

    r.innerHTML = `
      Suma: ${a + b}<br>
      Resta: ${a - b}<br>
    `;
  }

  // CONDICIONALES ------------------------------------------------------------
  if (tipo === "condicionales") {
    const n = Number(get("notaDemo"));
    let resultado;

    if (n >= 9) {
      resultado = "Excelente";
    } else if (n >= 7) {
      resultado = "Notable";
    } else if (n >= 5) {
      resultado = "Aprobado";
    } else {
      resultado = "Suspenso";
    }
    r.innerHTML = `${resultado}`;
  }

  // BUCLES------------------------------------------------------------
  if (tipo === "bucles") {
    const palabras = get("palabras");
    const arr = palabras ? palabras.split(",") : [];
    let html = "<ul>";

    for (let i = 0; i < arr.length; i++) {
      html += `<li>${i + 1}. ${arr[i].trim()}</li>`;
    }
    html += "</ul>";
    r.innerHTML = html;
  }
 
  // ARRAYS ------------------------------------------------------------ 
  if (tipo === "arrays") {
    const item = get("itemArray");
    if (item) {
      listaDemo.push(item);
      document.getElementById("itemArray").value = "";
    }
    r.innerHTML = `Array actual: [${listaDemo.join(", ")}]<br>`;
  }

  // FUNCIONES ------------------------------------------------------------
  // ¡Corregido! Ahora usa 'tipo', 'get' y 'r'
  if (tipo === "funciones") {
    const nombre = get("nombreFuncion") || "";
    function saludar(nombre) {
      return "Hola " + nombre;
    }
    r.innerHTML = saludar(nombre);
  }
  
  // EVENTOS ------------------------------------------------------------
  // ¡Añadido! Por si pulsan el botón en vez de teclear
  if (tipo === "eventos") {
    r.innerHTML = "¡Prueba a escribir directamente dentro del cuadro de texto superior!";
  }

  // DOM ------------------------------------------------------------
  if (tipo === "dom") {
    const nombre = get("nombreDom") || "";
    r.innerHTML = `<h2 style="color:#007bff; font-size: 1.5rem; font-style:italic;"> ${nombre}</h2>`;
    r.style.padding = "20px";
  }

  // MATH ------------------------------------------------------------
  // ¡Ahora sí se ejecuta!
  if (tipo === "math") {
    const n = Number(get("numMath"));

    r.innerHTML = `
      parte entera: ${Math.floor(n)}<br>
      redondeo: ${Math.round(n)}<br>
      valor absoluto: ${Math.abs(n)}
    `;
  }

  // STRINGS ------------------------------------------------------------
  if (tipo === "strings") {
    const t = get("textoString") || "";

    r.innerHTML = `
      Original: ${t}<br>
      Mayúsculas: ${t.toUpperCase()}<br>
      Minúsculas: ${t.toLowerCase()}<br>
    `;
  }

  // FECHAS ------------------------------------------------------------
  if (tipo === "fechas") {
    const f = get("fechaInput");
    const fecha = f ? new Date(f) : new Date();

    r.innerHTML = `
      Fecha: ${fecha.toLocaleDateString("es-ES")}<br>
      Día: ${fecha.getDate()}<br>
      Mes: ${fecha.getMonth() + 1}<br>
      Año: ${fecha.getFullYear()}
    `;
  }

  // FORMULARIOS ------------------------------------------------------------
  if (tipo === "formularios") {
    const valor = get("campoForm");
    r.innerHTML = "Validación correcta";
    r.style.color = "green";
  }

  // ERRORES ------------------------------------------------------------
  if (tipo === "errores") {
    try {
      throw new Error("Error de ejemplo");
    } catch (error) {
      r.innerHTML = `Error: ${error.message}`;
      r.style.color = "red";
    }
  }
}