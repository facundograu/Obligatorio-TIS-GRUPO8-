function ocultarDiv(id) {
    document.querySelector("#" + id).style.display = "none";
}

function mostrarDiv(id) {
    document.querySelector("#" + id).style.display = "block";
}

function get(id) {
    return document.querySelector("#" + id);
}

function ocultarDivs() {
    ocultarDiv("divIngreso")
    ocultarDiv("paginaPrincipal")
    ocultarDiv("divTablaAdmin")
    ocultarDiv("SeleccionServicios")
}
