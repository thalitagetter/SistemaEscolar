const aulas = document.querySelectorAll(".aula");

function verificarAulas() {
    return aulas.length;
}

function aulaExiste(indice) {
    return indice >= 0 && indice < aulas.length;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        verificarAulas,
        aulaExiste
    };
}