// =====================
// DATOS INICIALES
// =====================

// Usuarios: admin y rescatador de ejemplo
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
  {nombre:"Admin User", email:"admin@mail.com", password:"admin123", rol:"administrador"},
  {nombre:"Rescatador User", email:"rescatador@mail.com", password:"resc123", rol:"rescatador"}
];

// Animales de ejemplo
let animales = JSON.parse(localStorage.getItem("animales")) || [
  {nombre:"Luna", especie:"Perro", edad:"3 años", estado:"Lista para adopción", categoria:"adopcion", foto:"https://placedog.net/400/300?id=1"},
  {nombre:"Misu", especie:"Gato", edad:"1 año", estado:"Vacunado y listo para adopción", categoria:"adopcion", foto:"https://placekitten.com/400/300"},
  {nombre:"Max", especie:"Perro", edad:"5 años", estado:"Recuperación de cirugía", categoria:"medicamento", foto:"https://placedog.net/400/300?id=2"}
];

// Donaciones
let donaciones = JSON.parse(localStorage.getItem("donaciones")) || [];

// Usuario actual (cliente, rescatador o admin)
let usuarioActual = JSON.parse(localStorage.getItem("usuarioActual")) || null;

// =====================
// LOGIN
// =====================
const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", e=>{
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const rol = document.getElementById("rol").value;
    const password = document.getElementById("password").value;

    if(rol === "cliente"){
      // Cliente no necesita contraseña
      usuarioActual = nombre;
      localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
      window.location.href = "cliente.html";
      return;
    }

    // Buscar usuario
    const user = usuarios.find(u=>u.email === email && u.password === password && u.rol === rol);
    if(user){
      usuarioActual = user.nombre;
      localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
      if(rol === "administrador") window.location.href = "admin.html";
      else if(rol === "rescatador") window.location.href = "rescatador.html";
    }else{
      document.getElementById("mensajeError").textContent = "Usuario o contraseña incorrectos";
    }
  });
}

// =====================
// FUNCIONES GENERALES
// =====================

// Guardar todo en localStorage
function guardarDatos(){
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("animales", JSON.stringify(animales));
  localStorage.setItem("donaciones", JSON.stringify(donaciones));
}

// Modo oscuro
const btnDark = document.getElementById("toggleDark");
if(btnDark){
  btnDark.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
  });
}

// =====================
// FUNCIONES PARA CLIENTE
// =====================
function cargarAnimalesCliente(){
  const contenedor = document.getElementById("animalesCliente") || document.getElementById("seccionAnimales");
  if(!contenedor) return;
  contenedor.innerHTML = "";

  const listaAnimales = animales.filter(a => a.categoria === "adopcion");
  if(listaAnimales.length === 0){
    contenedor.innerHTML = "<p>No hay animales disponibles.</p>";
    return;
  }

  listaAnimales.forEach(a=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `
      <img src="${a.foto}" alt="${a.nombre}">
      <h3>${a.nombre}</h3>
      <p>Especie: ${a.especie}</p>
      <p>Edad: ${a.edad}</p>
      <p>Estado: ${a.estado}</p>
    `;
    contenedor.appendChild(div);
  });
}

// Secciones cliente (animales, donaciones, info)
const linkAnimales = document.getElementById("linkAnimales");
const linkDonaciones = document.getElementById("linkDonaciones");
const linkInfo = document.getElementById("linkInfo");

const seccionAnimales = document.getElementById("seccionAnimales");
const seccionDonaciones = document.getElementById("seccionDonaciones");
const seccionInfo = document.getElementById("seccionInfo");

function mostrarSeccion(seccion){
  if(!seccionAnimales) return;
  seccionAnimales.classList.add("hidden");
  seccionDonaciones.classList.add("hidden");
  seccionInfo.classList.add("hidden");
  seccion.classList.remove("hidden");

  if(linkAnimales) linkAnimales.classList.remove("active");
  if(linkDonaciones) linkDonaciones.classList.remove("active");
  if(linkInfo) linkInfo.classList.remove("active");

  if(seccion === seccionAnimales && linkAnimales) linkAnimales.classList.add("active");
  if(seccion === seccionDonaciones && linkDonaciones) linkDonaciones.classList.add("active");
  if(seccion === seccionInfo && linkInfo) linkInfo.classList.add("active");
}

if(linkAnimales) linkAnimales.addEventListener("click", ()=>mostrarSeccion(seccionAnimales));
if(linkDonaciones) linkDonaciones.addEventListener("click", ()=>mostrarSeccion(seccionDonaciones));
if(linkInfo) linkInfo.addEventListener("click", ()=>mostrarSeccion(seccionInfo));

// Donaciones
function actualizarListaDonaciones(){
  const contenedor = document.getElementById("listaDonaciones");
  if(!contenedor) return;
  contenedor.innerHTML = "";
  if(donaciones.length === 0){
    contenedor.innerHTML = "<p>Aún no hay donaciones.</p>";
    return;
  }
  donaciones.forEach(d=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `<p><strong>${d.nombre}</strong> donó COP ${d.cantidad}<br>${d.mensaje || ""}</p>`;
    contenedor.appendChild(div);
  });
}

const formDonacion = document.getElementById("formDonacion");
if(formDonacion){
  formDonacion.addEventListener("submit", e=>{
    e.preventDefault();
    const cantidad = document.getElementById("cantidad").value;
    const mensaje = document.getElementById("mensaje").value;

    donaciones.push({nombre: usuarioActual, cantidad, mensaje});
    guardarDatos();
    actualizarListaDonaciones();
    formDonacion.reset();
    alert("¡Gracias por tu donación!");
  });
}

// =====================
// FUNCIONES PARA ADMIN
// =====================
function cargarAnimalesAdmin(){
  const contenedor = document.getElementById("adminAnimales");
  if(!contenedor) return;
  contenedor.innerHTML = "";
  animales.forEach(a=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `
      <img src="${a.foto}" alt="${a.nombre}">
      <h3>${a.nombre}</h3>
      <p>Especie: ${a.especie}</p>
      <p>Edad: ${a.edad}</p>
      <p>${a.categoria === "adopcion" ? "Estado" : "Tratamiento"}: ${a.estado}</p>
    `;
    contenedor.appendChild(div);
  });
}

function cargarClientes(){
  const contenedor = document.getElementById("adminClientes");
  if(!contenedor) return;
  contenedor.innerHTML = "";
  usuarios.forEach(u=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `<p>Nombre: ${u.nombre}<br>Email: ${u.email || "N/A"}<br>Rol: ${u.rol}</p>`;
    contenedor.appendChild(div);
  });
}

function cargarDonacionesAdmin(){
  const contenedor = document.getElementById("adminDonaciones");
  if(!contenedor) return;
  contenedor.innerHTML = "";
  if(donaciones.length === 0){
    contenedor.innerHTML = "<p>Aún no hay donaciones registradas.</p>";
    return;
  }
  donaciones.forEach(d=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `<p><strong>${d.nombre}</strong> donó COP ${d.cantidad}<br>${d.mensaje || ""}</p>`;
    contenedor.appendChild(div);
  });
}

// =====================
// FUNCIONES PARA RESCATADOR
// =====================
function cargarAnimalesRescatador(){
  const contenedor = document.getElementById("rescatadorAnimales");
  if(!contenedor) return;
  contenedor.innerHTML = "";
  animales.forEach(a=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `
      <img src="${a.foto}" alt="${a.nombre}">
      <h3>${a.nombre}</h3>
      <p>Especie: ${a.especie}</p>
      <p>Edad: ${a.edad}</p>
      <p>${a.categoria === "adopcion" ? "Estado" : "Tratamiento"}: ${a.estado}</p>
    `;
    contenedor.appendChild(div);
  });
}

// =====================
// INICIALIZAR PÁGINA
// =====================
window.addEventListener("DOMContentLoaded", ()=>{
  cargarAnimalesCliente();
  actualizarListaDonaciones();
  cargarAnimalesAdmin();
  cargarClientes();
  cargarDonacionesAdmin();
  cargarAnimalesRescatador();
});
