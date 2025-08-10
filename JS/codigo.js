window.addEventListener("load", inicio);

let sistema = new Sistema();
sistema.precargaDatos();
sistema.cargarReservas();


function inicio() {
  get("divIngreso").style.display = "none";
  get("paginaPrincipal").style.display = "block";
  get("divTablaAdmin").style.display = "none";
  get("SeleccionServicios").style.display = "none";
  get("btnIngresar").addEventListener("click", mostrarLogin);
  get("btnLoginForm").addEventListener("click", login);
  get("btnReservaTuTurno").addEventListener("click", gestionReservas);
  get("volverPaginaPrincipal").addEventListener("click", volverPaginaPrincipal);
  document.querySelectorAll(".btn-agendar").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      servicioSeleccionadoTexto = event.target
        .closest(".servicio")
        .querySelector(".info-servicio h2").textContent;
      get("pantallaServicios").classList.add("oculto");
      get("pantallaAgendamiento").classList.remove("oculto");
      setTimeout(() => {
        mostrarDiasCarrusel();
        mostrarHoras();
      }, 0);
    });
  });
}
// Este solo muestra el formulario
function mostrarLogin() {
  ocultarDivs();
  mostrarDiv("divIngreso");
}

function login() {
  let usuario = get("usuario").value;
  let pass = get("pass").value;
  if (sistema.realizarLoguinAdmin(usuario, pass)) {
    alert("Login exitoso");
    ocultarDivs();
    mostrarDiv("divTablaAdmin");
    ocultarDiv("loginTopbar");
    get("adminTopbar").style.display = "inline-block";
    mostrarTurnos();
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}

function logout() {
  sistema.realizarLogout();
  ocultarDivs();
  get("paginaPrincipal").style.display = "block";
  get("adminTopbar").style.display = "none";
  get("loginTopbar").style.display = "inline-block";
}

function mostrarTurnos() {
  ocultarDivs();
  mostrarDiv("divTablaAdmin");
  let texto = "";
  let turnos = sistema.obtenerReservas(); // ahora usa la clase
  for (let turno of turnos) {
    texto += `
      <tr>
        <td>${turno.nombre}</td>
        <td>${turno.telefono}</td>
        <td>${turno.fecha}</td>
        <td>${turno.hora}</td>
        <td>${turno.empleado}</td>
      </tr>
    `;
  }

  get("cuerpoTablaTurnos").innerHTML = texto;
}

function gestionReservas() {
  ocultarDivs();
  mostrarDiv("SeleccionServicios");
}

function volverPaginaPrincipal() {
  ocultarDivs();
  mostrarDiv("paginaPrincipal");
}

let servicioSeleccionadoTexto = "";
const pantallaServicios = document.getElementById("pantallaServicios");
const pantallaAgendamiento = document.getElementById("pantallaAgendamiento");
const grupoHoras = document.getElementById("grupoHoras");
const resumenServicio = document.getElementById("resumenServicio");
const resumenFecha = document.getElementById("resumenFecha");
const resumenHora = document.getElementById("resumenHora");
const resumenEmpleado = document.getElementById("resumenEmpleado");
const inputNombre = document.getElementById("inputNombre");
const errorNombre = document.getElementById("errorNombre");
const inputTelefono = document.getElementById("inputTelefono");
const errorTelefono = document.getElementById("errorTelefono");
const inputEmail = document.getElementById("inputEmail");
const errorEmail = document.getElementById("errorEmail");
const inputNotas = document.getElementById("inputNotas");
const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

let diaSeleccionado = "";
let horaSeleccionada = "";
let empleadoSeleccionadoTexto = "Cualquiera";
let mySwiper;
document.addEventListener("DOMContentLoaded", () => {
  const inputNombre = document.getElementById("inputNombre");
  const inputTelefono = document.getElementById("inputTelefono");
  const inputEmail = document.getElementById("inputEmail");
  const savedName = localStorage.getItem("nombreCliente");
  const savedPhone = localStorage.getItem("telefonoCliente");
  const savedEmail = localStorage.getItem("emailCliente");
  if (inputNombre && savedName) inputNombre.value = savedName;
  if (inputTelefono && savedPhone) inputTelefono.value = savedPhone;
  if (inputEmail && savedEmail) inputEmail.value = savedEmail;
});

const btnManiana = document.getElementById("btnManiana");
const btnTarde = document.getElementById("btnTarde");
if (btnManiana && btnTarde) {
  btnManiana.disabled = true;
  btnTarde.disabled = true;
}

function mostrarDiasCarrusel() {
  const swiperWrapper = document.querySelector(
    ".calendar-swiper-container .swiper-wrapper"
  );
  if (!swiperWrapper) return;
  swiperWrapper.innerHTML = "";
  const today = new Date();
  const daysToShow = 30;
  const daysOfWeekShort = [
    "dom.",
    "lun.",
    "mar.",
    "mié.",
    "jue.",
    "vie.",
    "sáb.",
  ];

  for (let i = 0; i < daysToShow; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayOfWeek = daysOfWeekShort[date.getDay()];
    const dayOfMonth = date.getDate();
    const year = date.getFullYear();
    const isToday = date.toDateString() === today.toDateString();
    const formattedDate = `${year}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${dayOfMonth.toString().padStart(2, "0")}`;
    let markerClass = "";
    if (date.getDay() === 3) {
      markerClass = "markerGreen";
    } else if (dayOfMonth % 2 === 0) {
      markerClass = "markerRed";
    } else {
      markerClass = "markerYellow";
    }
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");
    slide.innerHTML = `
        <span data-testid="calendar-swiper-slide-span">
            <a data-date="${formattedDate}"
               class="${isToday ? "active current" : ""
      } ${markerClass} chip chip-border-new chip-narrow">
                <div class="text-h5 mt-auto mb-0 case-capital">${dayOfWeek}</div>
                <div data-testid="calendar-weekdays-swiper-slide-label" data-index="${dayOfMonth}" class="b-font-normal b-pb-2 b-font-h4">${dayOfMonth}</div>
                <div class="marker" data-testid="time-slot-marker"></div>
            </a>
        </span>
    `;
    swiperWrapper.appendChild(slide);
  }

  if (!mySwiper) {
    mySwiper = new Swiper(".calendar-swiper-container", {
      slidesPerView: "auto",
      spaceBetween: 8,
      freeMode: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      centeredSlides: false,
      slidesOffsetBefore: 20,
      slidesOffsetAfter: 20,
    });
  } else {
    mySwiper.update();
  }
  // Selecciona el día actual por defecto
  const todayChip = swiperWrapper.querySelector(".chip.active.current");
  if (todayChip) {
    const activeSlide = todayChip.closest(".swiper-slide");
    if (activeSlide) {
      const activeIndex = Array.from(swiperWrapper.children).indexOf(
        activeSlide
      );
      if (activeIndex !== -1) {
        mySwiper.slideTo(activeIndex, 0);
      }
    }
    seleccionarDia(todayChip);
  }

  if (!swiperWrapper.hasAttribute("data-listener-added")) {
    swiperWrapper.addEventListener("click", (event) => {
      const clickedChip = event.target.closest(".chip");
      if (clickedChip) {
        seleccionarDia(clickedChip);
      }
    });
    swiperWrapper.setAttribute("data-listener-added", "true");
  }
}

function seleccionarDia(chipElement) {
  // Quitar la clase active de todos los chips
  document
    .querySelectorAll(".calendar-swiper-container .chip")
    .forEach((chip) => {
      chip.classList.remove("active");
    });
  // Agregar la clase active al seleccionado
  chipElement.classList.add("active");
  diaSeleccionado = chipElement.dataset.date;
  const fechaObj = new Date(diaSeleccionado + "T00:00:00");
  const opcionesFechaResumen = {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  // Mostrar la fecha en la pantalla de agendamiento
  const resumenFechaAgendamiento = document.getElementById(
    "resumenFechaAgendamiento"
  );
  if (resumenFechaAgendamiento) {
    resumenFechaAgendamiento.textContent = fechaObj.toLocaleDateString(
      "es-ES",
      opcionesFechaResumen
    );
  }
  localStorage.setItem("fechaReserva", diaSeleccionado);
  mostrarHoras();
  if (btnManiana && btnTarde) {
    btnManiana.disabled = false;
    btnTarde.disabled = false;
  }
}
function mostrarHoras() {
  const grupoHoras = document.getElementById("grupoHoras");
  if (!grupoHoras) return; // Previene el error si no existe
  grupoHoras.innerHTML = "";
  for (let hora = 9; hora <= 18; hora++) {
    ["00", "30"].forEach((min) => {
      if (hora === 18 && min === "30") return;
      const horaTexto = `${hora.toString().padStart(2, "0")}:${min}`;
      const btn = document.createElement("button");
      btn.classList.add("btn-hora");
      btn.textContent = horaTexto;
      btn.dataset.hora = horaTexto;
      btn.addEventListener("click", () => seleccionarHora(btn));
      grupoHoras.appendChild(btn);
    });
  }
}

function seleccionarHora(boton) {
  // Quitar la clase seleccionado de todos los botones visibles
  document
    .querySelectorAll(".btn-hora")
    .forEach((b) => b.classList.remove("seleccionado"));
  // Agregar la clase seleccionado al botón clickeado
  boton.classList.add("seleccionado");
  horaSeleccionada = boton.dataset.hora;

  // Actualizar el resumen solo si existe el elemento
  const resumenHoraElem = document.getElementById("resumenHora");
  if (resumenHoraElem) {
    resumenHoraElem.textContent = horaSeleccionada;
  }
  localStorage.setItem("horaReserva", horaSeleccionada);
}

function filtrarHoras(turno) {
  const grupoHoras = document.getElementById("grupoHoras");
  if (!grupoHoras) return;
  const todas = grupoHoras.querySelectorAll(".btn-hora");
  if (!todas.length) return;
  // Limpiar selección al filtrar
  document
    .querySelectorAll(".btn-hora")
    .forEach((b) => b.classList.remove("seleccionado"));
  horaSeleccionada = "";
  todas.forEach((btn) => {
    const hora = parseInt(btn.dataset.hora.split(":")[0]);
    if (turno === "mañana") {
      btn.style.display = hora < 13 ? "inline-block" : "none";
    } else {
      btn.style.display = hora >= 13 ? "inline-block" : "none";
    }
  });
}

function pasarADatosCliente() {
  // Busca los elementos justo antes de usarlos
  const errorNombre = document.getElementById("errorNombre");
  const errorTelefono = document.getElementById("errorTelefono");
  const errorEmail = document.getElementById("errorEmail");
  const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");
  const pantallaAgendamiento = document.getElementById("pantallaAgendamiento");
  const pantallaDatosCliente = document.getElementById("pantallaDatosCliente");
  if (!diaSeleccionado || !horaSeleccionada) {
    alert("Debés seleccionar día y hora");
    return;
  }
  if (pantallaAgendamiento) pantallaAgendamiento.classList.add("oculto");
  if (pantallaDatosCliente) pantallaDatosCliente.classList.remove("oculto");
  const resumenServicio = document.getElementById("resumenServicio");
  if (resumenServicio) {
    resumenServicio.textContent = servicioSeleccionadoTexto;
  }
  const selectEmpleado = document.getElementById("selectEmpleado");
  empleadoSeleccionadoTexto =
    selectEmpleado.options[selectEmpleado.selectedIndex].textContent;
  const resumenEmpleado = document.getElementById("resumenEmpleado");
  if (resumenEmpleado) {
    resumenEmpleado.textContent = empleadoSeleccionadoTexto;
  }
  const resumenFecha = document.getElementById("resumenFecha");
  if (resumenFecha) {
    const fechaObj = new Date(diaSeleccionado + "T00:00:00");
    const opcionesFechaResumen = {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    resumenFecha.textContent = fechaObj.toLocaleDateString(
      "es-ES",
      opcionesFechaResumen
    );
  }
  if (errorNombre) errorNombre.classList.add("oculto");
  if (errorTelefono) errorTelefono.classList.add("oculto");
  if (errorEmail) errorEmail.classList.add("oculto");
  if (mensajeConfirmacion) mensajeConfirmacion.classList.add("oculto");
}

function confirmarReserva() {
  const inputNombre = document.getElementById("inputNombre");
  const inputTelefono = document.getElementById("inputTelefono");
  const inputEmail = document.getElementById("inputEmail");
  const inputNotas = document.getElementById("inputNotas");

  const errorNombre = document.getElementById("errorNombre");
  const errorTelefono = document.getElementById("errorTelefono");
  const errorEmail = document.getElementById("errorEmail");
  const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

  // Nuevo: mensaje de reserva duplicada
  const mensajeErrorReserva = document.getElementById("mensajeErrorReserva");

  // Ocultar mensajes previos
  if (errorNombre) errorNombre.classList.add("oculto");
  if (errorTelefono) errorTelefono.classList.add("oculto");
  if (errorEmail) errorEmail.classList.add("oculto");
  if (mensajeConfirmacion) mensajeConfirmacion.classList.add("oculto");
  if (mensajeErrorReserva) mensajeErrorReserva.classList.add("oculto");

  let isValid = true;
  const nombre = inputNombre.value.trim();
  const telefono = inputTelefono.value.trim();
  const email = inputEmail.value.trim();
  const notas = inputNotas.value.trim();

  // Validación nombre
  if (nombre === "") {
    if (errorNombre) errorNombre.classList.remove("oculto");
    isValid = false;
    alert("El nombre no puede estar vacío.");
  }

  // Validación teléfono
  const telRegex = /^[0-9]{8,15}$/;
  if (!telRegex.test(telefono)) {
    if (errorTelefono) errorTelefono.classList.remove("oculto");
    isValid = false;
    alert("El teléfono debe tener entre 8 y 15 dígitos y solo números.");
  }

  // Validación email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    if (errorEmail) errorEmail.classList.remove("oculto");
    isValid = false;
    alert("El email ingresado no es válido.");
  }

  if (!isValid) {
    return;
  }

  // Crear la nueva reserva para validación
  const nuevaReserva = new Reserva(
    nombre,
    telefono,
    email,
    notas,
    servicioSeleccionadoTexto,
    diaSeleccionado,
    horaSeleccionada,
    empleadoSeleccionadoTexto
  );

  // Verificar si se puede agregar (evitar duplicados)
  const agregado = sistema.agregarReserva(nuevaReserva);

  if (!agregado) {
    // Mostrar mensaje en el index
    if (mensajeErrorReserva) {
      mensajeErrorReserva.textContent =
        `El turno para ${empleadoSeleccionadoTexto} el ${diaSeleccionado} a las ${horaSeleccionada} ya está reservado.`;
      mensajeErrorReserva.classList.remove("oculto");
      inputNombre.value = "";
      inputTelefono.value = "";
      inputEmail.value = "";
      inputNotas.value = "";
    }
    return;
  }

  // Guardar datos en localStorage
  localStorage.setItem("nombreCliente", nombre);
  localStorage.setItem("telefonoCliente", telefono);
  localStorage.setItem("emailCliente", email);

  // Mostrar confirmación
  if (mensajeConfirmacion) mensajeConfirmacion.classList.remove("oculto");

  // Limpiar campos
  inputNombre.value = "";
  inputTelefono.value = "";
  inputEmail.value = "";
  inputNotas.value = "";
}

// --- Nuevas funciones para retroceder ---
function volverAInicio() {
  const paginaPrincipal = document.getElementById("paginaPrincipal");
  const pantallaServicios = document.getElementById("pantallaServicios");
  const pantallaAgendamiento = document.getElementById("pantallaAgendamiento");
  const pantallaDatosCliente = document.getElementById("pantallaDatosCliente");
  const divIngreso = document.getElementById("divIngreso");
  const divTablaAdmin = document.getElementById("divTablaAdmin");
  if (pantallaServicios) pantallaServicios.classList.add("oculto");
  if (pantallaAgendamiento) pantallaAgendamiento.classList.add("oculto");
  if (pantallaDatosCliente) pantallaDatosCliente.classList.add("oculto");
  if (divIngreso) divIngreso.classList.add("oculto");
  if (divTablaAdmin) divTablaAdmin.classList.add("oculto");
  if (paginaPrincipal) paginaPrincipal.classList.remove("oculto");
}

function volverAServicios() {
  const pantallaAgendamiento = document.getElementById("pantallaAgendamiento");
  const pantallaServicios = document.getElementById("pantallaServicios");
  if (pantallaAgendamiento) pantallaAgendamiento.classList.add("oculto");
  if (pantallaServicios) pantallaServicios.classList.remove("oculto");
}

function volverAAgendamiento() {
  const pantallaDatosCliente = document.getElementById("pantallaDatosCliente");
  const pantallaAgendamiento = document.getElementById("pantallaAgendamiento");
  if (pantallaDatosCliente) pantallaDatosCliente.classList.add("oculto");
  if (pantallaAgendamiento) pantallaAgendamiento.classList.remove("oculto");
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-links');
  const linkLogin = document.getElementById('linkLogin');
  const linkLogout = document.getElementById('linkLogout');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }

  // Ejemplo para mostrar login o logout dinámicamente
  const usuarioLogueado = false; // reemplazá con tu lógica real
  if (usuarioLogueado) {
    linkLogout.style.display = 'block';
  } else {
    linkLogout.style.display = 'none';
  }
});
