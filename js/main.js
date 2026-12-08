const display = document.getElementById("display")
const buttons = document.querySelectorAll("[data-number]") //Obtenemos la coleccion de botones numericos
const buttonsOperation = document.querySelectorAll("[data-operation]")
const buttonsAction = document.querySelectorAll("[data-action]")

let shouldResetDisplay = false //La usamos para saber cuando reemplazar el valor o anidar
let primerOperando = null
let operacionSeleccionada = null 
let operationCompleted = false

buttons.forEach(button => {
    button.addEventListener("click", () => {

        if(shouldResetDisplay || display.textContent === "0") {
            display.textContent = button.dataset.number
            shouldResetDisplay = false
        } 
        else {
            display.textContent += button.dataset.number
        }

    })
})

buttonsOperation.forEach(button => {
    button.addEventListener("click", () => {
        primerOperando = Number(display.textContent)
        operacionSeleccionada = button.dataset.operation
        shouldResetDisplay = true
        operationCompleted = false

    })
})

buttonsAction.forEach(button => {
    button.addEventListener("click", () => {
        
        if(button.dataset.action === "calculate") {
            if (operationCompleted) {
                return
            }
            const segundoOperando = Number(display.textContent)
            let result 

        if(operacionSeleccionada === null) {
            shouldResetDisplay = true
            operationCompleted = true
           display.textContent = "ERROR"
           return
        }

        if(operacionSeleccionada === "divide" && segundoOperando === 0) {
            display.textContent = "ERROR"
            shouldResetDisplay = true
            operationCompleted = true
            return
        }

            switch (operacionSeleccionada) {
                case "add": 
                 result = primerOperando + segundoOperando
                break

                case "subtract": 
                 result = primerOperando - segundoOperando
                break

                case "multiply": 
                result = primerOperando * segundoOperando
                break

                case "divide":
                result = primerOperando / segundoOperando
                break
            }
            display.textContent = result
            shouldResetDisplay = true
            operationCompleted = true

        } else if(button.dataset.action === "clear") {
            display.textContent = "0"
            primerOperando = null
            operacionSeleccionada = null
            shouldResetDisplay = false
            operationCompleted = false
        }
        
        
    })
})