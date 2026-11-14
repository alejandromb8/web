function escribir(valor) {
    let pantalla = document.getElementById("pantalla");

    if (pantalla.value === "Error") {
        pantalla.value = "0";
    }

    if (pantalla.value === "0" && valor !== ".") {
        pantalla.value = valor;
    } else {
        pantalla.value += valor;
    }
}

function calcular() {
    let pantalla = document.getElementById("pantalla");

    try {
        pantalla.value = eval(pantalla.value);
    } catch {
        pantalla.value = "Error";
    }
}

function borrar() {
    document.getElementById("pantalla").value = "0";
}