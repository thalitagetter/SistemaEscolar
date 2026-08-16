const horarios = document.querySelectorAll("tbody tr");

const simulados = document.querySelectorAll(".simulado");

function verificarGrade() {
    return horarios.length > 0;
}

function verificarSimulados() {
    return simulados.length > 0;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        verificarGrade,
        verificarSimulados
    };
}