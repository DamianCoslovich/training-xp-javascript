// 1. Molde de objeto
class Ejercicio {
    constructor(id, nombre, series, repeticiones, peso) {
        this.id = id
        this.nombre = nombre
        this.series = series
        this.repeticiones = repeticiones
        this.peso = peso
    }
    calcularVolumen() {
        return this.series * this.repeticiones * this.peso
    }
}

// 2. Base de datos inicial
const ejercicio1 = new Ejercicio(1, "Sentadillas", 4, 10, 60)
const ejercicio2 = new Ejercicio(2, "Press de Banca", 4, 8, 50)
const ejercicio3 = new Ejercicio(3, "Dominadas", 3, 12, 0)

let ejercicios = [ejercicio1, ejercicio2, ejercicio3]

// 3. Referencias a elementos del DOM
const contenedorEjercicios = document.getElementById("contenedor-ejercicios")

// 4. Función para renderizar tarjetas en el HTML
function renderizarEjercicios(lista) {
    contenedorEjercicios.innerHTML = ""

    if (lista.length === 0) {
        contenedorEjercicios.innerHTML = "<p>No hay ejercicios para mostrar.</p>"
        return
    }

    // Recorremos la lista y creamos una tarjeta para cada ejercicio
    lista.forEach((ej) => {
        const tarjeta = document.createElement("div")
        tarjeta.className = "card-ejercicio"
        tarjeta.innerHTML = 
            "<h3>" + ej.nombre + "</h3>" +
            "<p><strong>Series:</strong> " + ej.series + "</p>" +
            "<p><strong>Reps:</strong> " + ej.repeticiones + "</p>" +
            "<p><strong>Peso:</strong> " + ej.peso + " kg</p>" +
            "<p><strong>Volumen total:</strong> " + ej.calcularVolumen() + " kg</p>"

        // Botón para eliminar el ejercicio
        const btnEliminar = document.createElement("button")
        btnEliminar.textContent = "Eliminar"
        btnEliminar.className = "btn-eliminar"

        btnEliminar.addEventListener("click", () => {
            ejercicios = ejercicios.filter((item) => item.id !== ej.id)

            
            renderizarEjercicios(ejercicios)
        })

         tarjeta.appendChild(btnEliminar)

        contenedorEjercicios.appendChild(tarjeta)
    })
}
renderizarEjercicios(ejercicios);

// 5. Referencias a los elementos del formulario
const formEjercicio = document.getElementById("form-ejercicio")
const inputNombre = document.getElementById("nombre")
const inputSeries = document.getElementById("series")
const inputRepeticiones = document.getElementById("repeticiones")
const inputPeso = document.getElementById("peso")
const mensajeEstado = document.getElementById("mensaje-estado")

//6. El evento submit del formulario
formEjercicio.addEventListener("submit", (e) => {
    e.preventDefault()

    // Obtenemos los valores escritos por el usuario
    const nombre = inputNombre.value.trim()
    const series = parseInt(inputSeries.value)
    const repeticiones = parseInt(inputRepeticiones.value)
    const peso = parseFloat(inputPeso.value) || 0

    //Generamos un nuevo ID
    const nuevoId = ejercicios.length > 0 ? ejercicios[ejercicios.length - 1].id + 1 : 1
    //Creamos la nueva instancia de Ejercicio
    const nuevoEjercicio = new Ejercicio(nuevoId, nombre, series, repeticiones, peso)
    // Agregar a nuestro array de ejercicios
    ejercicios.push(nuevoEjercicio)

    renderizarEjercicios(ejercicios)

   mensajeEstado.textContent = '"' + nombre + '" se agrego correctamente a tu rutina!'

    //Limpiar campos del formualario
    formEjercicio.reset()

//Borramos el cartelito despues de 3 segundos
setTimeout(() => {
    mensajeEstado.textContent = ""
}, 3000)

})

//7. Referencia al input de busqueda
const inputBusqueda = document.getElementById("input-busqueda")

//8. Evento de teclado para filtrar en tiempo real
inputBusqueda.addEventListener("input", () => {
    const texto = inputBusqueda.value.toLowerCase().trim()

    const ejerciciosFiltrados = ejercicios.filter((ej) => {
        return ej.nombre.toLowerCase().includes(texto)
    })
    renderizarEjercicios(ejerciciosFiltrados)
})
