const materiais = document.querySelectorAll(".material");

function verificarMateriais() {
    return materiais.length;
}

function materialExiste(indice) {
    return indice >= 0 && indice < materiais.length;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        verificarMateriais,
        materialExiste
    };
}