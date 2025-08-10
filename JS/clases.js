class Sistema {
  constructor() {
    this.listaAdmins = [];
    this.usuarioLogueado = null;
    this.listaReservas = [];
  }
  precargaDatos() {
    this.listaAdmins.push(new Admin("admin@barberia.com", "Barberia"));
  }

  existeAdmin(usuario) {
    let existe = false;
    usuario = usuario.toUpperCase();
    for (let i = 0; i < this.listaAdmins.length && !existe; i++) {
      let actual = this.listaAdmins[i];
      if (usuario === actual.usuario.toUpperCase()) {
        existe = true;
      }
    }
    return existe;
  }

  realizarLoguinAdmin(usuario, pass) {
    let resp = false;
    usuario = usuario.toUpperCase();
    for (let i = 0; i < this.listaAdmins.length; i++) {
      let objActual = this.listaAdmins[i];
      let usuarioActual = objActual.usuario;
      let passActual = objActual.pass;
      if (usuario === usuarioActual.toUpperCase() && pass === passActual) {
        resp = true;
        this.usuarioLogueado = objActual;
        break;
      }
    }
    return resp;
  }
  realizarLogout() {
    this.usuarioLogueado = null;
  }



  agregarReserva(nuevaReserva) {
  for (let i = 0; i < this.listaReservas.length; i++) {
    let reservaActual = this.listaReservas[i];
    if (
      nuevaReserva.empleado === reservaActual.empleado &&
      nuevaReserva.hora === reservaActual.hora &&
      nuevaReserva.fecha === reservaActual.fecha
    ) {
 
      alert("Ya existe una reserva para este empleado en la fecha y hora seleccionadas.");
      return false;
      
    }
  }

  // Si no se encontró conflicto, agregamos la reserva
  this.listaReservas.push(nuevaReserva);
  this.guardarReservas();
  return true;
}

  guardarReservas() {
    localStorage.setItem("turnos", JSON.stringify(this.listaReservas));
  }

  cargarReservas() {
    const guardadas = JSON.parse(localStorage.getItem("turnos")) || [];
    this.listaReservas = guardadas.map(
      (r) =>
        new Reserva(
          r.nombre,
          r.telefono,
          r.email,
          r.notas,
          r.servicio,
          r.fecha,
          r.hora,
          r.empleado
        )
    );
  }

  obtenerReservas() {
    return this.listaReservas;
  }
}

class Admin {
  constructor(unUsuario, unaPass) {
    this.usuario = unUsuario;
    this.pass = unaPass;
  }
}

class Reserva {
  constructor(nombre, telefono, email, notas, servicio, fecha, hora, empleado) {
    this.nombre = nombre;
    this.telefono = telefono;
    this.email = email;
    this.notas = notas;
    this.servicio = servicio;
    this.fecha = fecha;
    this.hora = hora;
    this.empleado = empleado;
  }
}

module.exports = {Sistema,Admin,Reserva};
