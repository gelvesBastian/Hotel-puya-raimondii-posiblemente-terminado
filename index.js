// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBlEOIVpm_LoqGJGK3SJc-Qn58dNkG5NP0",
    authDomain: "hotel-puya-raimondii-2.firebaseapp.com",
    databaseURL: "https://hotel-puya-raimondii-2-default-rtdb.firebaseio.com",
    projectId: "hotel-puya-raimondii-2",
    storageBucket: "hotel-puya-raimondii-2.firebasestorage.app",
    messagingSenderId: "573116001918",
    appId: "1:573116001918:web:ca922ad19e37a5f264722f",
    measurementId: "G-C8W10BQ6GP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

/// ELEMENTOS DEL HTML

let inputDni = document.querySelector("#dni");
let inputNombre = document.querySelector("#nombre");
let inputApellido = document.querySelector("#apellido");
let inputFechas = document.querySelector("#fechas");

let btnAgregar = document.querySelector("#agregar");

let tabla = document.querySelector("#listaHuespedes");

let inputBuscar = document.querySelector("#buscar");
let btnLimpiarBusqueda = document.querySelector("#limpiarBusqueda");

let mensaje = document.querySelector("#mensaje");


// REFERENCIA A FIREBASE

let clientesRef = ref(db, "clientes");


// VARIABLE PARA GUARDAR LOS HUESPEDES

let clientes = {};


// ETAPA 1 Y 3: AGREGAR HUESPEDES CON ID AUTOMATICO

btnAgregar.onclick = function () {

    let dni = inputDni.value;
    let nombre = inputNombre.value;
    let apellido = inputApellido.value;
    let fechas = inputFechas.value;

    if (dni === "" || nombre === "" ||
        apellido === "" || fechas === "") {

        alert("Completa todos los campos");
        return;

    }

    push(clientesRef, {

        DNI: dni,
        nombre: nombre,
        apellido: apellido,
        fechas: fechas

    })

    .then(() => {

        alert("Huésped registrado correctamente");

        inputDni.value = "";
        inputNombre.value = "";
        inputApellido.value = "";
        inputFechas.value = "";

    })

    .catch((error) => {

        alert("Error al registrar: " + error.message);

    });

};


// ETAPA 2: CONSULTAR Y MOSTRAR HUESPEDES

onValue(clientesRef, (datos) => {

    clientes = datos.val() || {};

    mostrarHuespedes();

});


// ETAPA 4: BUSCAR HUESPEDES POR NOMBRE

inputBuscar.addEventListener("input", function () {

    mostrarHuespedes();

});


// BOTON PARA LIMPIAR LA BUSQUEDA

btnLimpiarBusqueda.onclick = function () {

    inputBuscar.value = "";

    mostrarHuespedes();

};


// FUNCION PARA MOSTRAR LOS HUESPEDES

function mostrarHuespedes() {

    let busqueda = inputBuscar.value.toLowerCase();

    let cantidad = 0;

    tabla.innerHTML = "";

    for (let ID in clientes) {

        let nombre = clientes[ID].nombre.toLowerCase();

        if (nombre.includes(busqueda)) {

            tabla.innerHTML += `
                <tr>
                    <td>${ID}</td>
                    <td>${clientes[ID].DNI}</td>
                    <td>${clientes[ID].nombre}</td>
                    <td>${clientes[ID].apellido}</td>
                    <td>${clientes[ID].fechas}</td>
                </tr>
            `;

            cantidad++;

        }

    }

    if (cantidad === 0) {

        if (busqueda === "") {
            mensaje.textContent = "No hay huéspedes registrados";
        } else {
            mensaje.textContent = "No se encontraron huéspedes";
        }

    } else {

        mensaje.textContent = "Huéspedes encontrados: " + cantidad;

    }

}
