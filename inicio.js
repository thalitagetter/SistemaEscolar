const carosselTrack = document.getElementById("carosselTrack");

const quantidadeImagens = 4;
const tempoTroca = 5000;

let imagemAtual = 0;

function moverCarossel() {
    imagemAtual++;

    if (imagemAtual >= quantidadeImagens) {
        imagemAtual = 0;
    }

    const deslocamento = imagemAtual * 25;

    carosselTrack.style.transform =
        `translateX(-${deslocamento}%)`;
}

function iniciarCarossel() {
    setInterval(
        moverCarossel,
        tempoTroca
    );
}

iniciarCarossel();

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        moverCarossel,
        iniciarCarossel
    };
}