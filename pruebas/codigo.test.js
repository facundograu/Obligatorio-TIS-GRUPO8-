const { Sistema, Reserva } = require("../JS/clases.js");

//---------------------------------------------
//---------------Test login--------------------
//---------------------------------------------

test("Login correcto", () => {
  const sistema = new Sistema();
  sistema.precargaDatos();
  const resultado = sistema.realizarLoguinAdmin(
    "admin@barberia.com",
    "Barberia"
  );
  expect(resultado).toBe(true);
});

test("Login incorrecto", () => {
  const sistema = new Sistema();
  sistema.precargaDatos();
  const resultado = sistema.realizarLoguinAdmin(
    "adminbarberia.com",
    "Barberia"
  );
  expect(resultado).toBe(false);
});

//---------------------------------------------
//-----------Test de agregar reserva-----------
//---------------------------------------------

test("Agregar reserva", () => {
  const sistema = new Sistema();
  sistema.listaReservas.push(new Reserva(
    "Juan",
    "099123456",
    "juan@mail.com",
    "Sin notas",
    "Corte de pelo",
    "2025-08-02",
    "10:00",
    "Gonzalo"));
  expect(sistema.listaReservas.length > 0).toBeTruthy();
});


//---------------------------------------------------
//-----Test no permite agregar reserva duplicada-----
//---------------------------------------------------
global.localStorage = {
  store: {},
  setItem(key, value) {
    this.store[key] = value;
  },
  getItem(key) {
    return this.store[key] || null;
  },
  clear() {
    this.store = {};
  }
};

test("no permite agregar reserva duplicada para mismo empleado, fecha y hora", () => {
  const sistema = new Sistema();
  const reservaOriginal = new Reserva(
    "Juan",
    "099123456",
    "juan@mail.com",
    "Sin notas",
    "Corte de pelo",
    "2025-08-02",
    "10:00",
    "Gonzalo"
  );

  const reservaDuplicada = new Reserva(
    "Juan",
    "099123456",
    "juan@mail.com",
    "Sin notas",
    "Corte de pelo",
    "2025-08-02",
    "10:00",
    "Gonzalo"
  );

  const resultado1 = sistema.agregarReserva(reservaOriginal);
  const resultado2 = sistema.agregarReserva(reservaDuplicada);

  expect(resultado1).toBe(true);
  expect(resultado2).toBe(false); 
  expect(sistema.listaReservas.length > 0).toBeTruthy();
});