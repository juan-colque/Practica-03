// ==========================
// VARIABLES DEL SIMULADOR
// ==========================

let A = 0;
let B = 0;

const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");

const gateSelect = document.getElementById("gateSelect");

const output = document.getElementById("output");

// ==========================
// CAMBIAR ENTRADAS
// ==========================

inputA.addEventListener("click", () => {

    A = A === 0 ? 1 : 0;

    inputA.textContent = `A = ${A}`;

    calculateOutput();

});

inputB.addEventListener("click", () => {

    B = B === 0 ? 1 : 0;

    inputB.textContent = `B = ${B}`;

    calculateOutput();

});

// ==========================
// CALCULAR RESULTADO
// ==========================

function calculateOutput() {

    const gate = gateSelect.value;

    let result = 0;

    switch(gate) {

        case "AND":
            result = (A && B) ? 1 : 0;
            break;

        case "OR":
            result = (A || B) ? 1 : 0;
            break;

        case "NOT":
            result = A ? 0 : 1;
            break;

        case "NAND":
            result = !(A && B) ? 1 : 0;
            break;

        case "NOR":
            result = !(A || B) ? 1 : 0;
            break;

        case "XOR":
            result = (A !== B) ? 1 : 0;
            break;

        case "XNOR":
            result = (A === B) ? 1 : 0;
            break;

    }

    output.textContent = `OUTPUT = ${result}`;

}

gateSelect.addEventListener("change", calculateOutput);

calculateOutput();


// ==========================
// QUIZ
// ==========================

const answers =
document.querySelectorAll(".answer");

answers.forEach(button => {

    button.addEventListener("click", () => {

        if(button.classList.contains("correct")) {

            button.style.backgroundColor = "#22c55e";
            button.style.color = "white";

        } else {

            button.style.backgroundColor = "#ef4444";
            button.style.color = "white";

        }

    });

});