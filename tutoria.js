const professores = {
    Diego: [
        { dia: "Segunda-feira", hora: "14h00 – 14h30" },
        { dia: "Segunda-feira", hora: "16h00 – 16h30" },
        { dia: "Quarta-feira", hora: "14h30 – 15h00" },
        { dia: "Quarta-feira", hora: "17h00 – 17h30" },
        { dia: "Sexta-feira", hora: "15h00 – 15h30" }
    ],

    Yeso: [
        { dia: "Terça-feira", hora: "13h30 – 14h00" },
        { dia: "Terça-feira", hora: "16h00 – 16h30" },
        { dia: "Quinta-feira", hora: "14h00 – 14h30" },
        { dia: "Quinta-feira", hora: "17h30 – 18h00" },
        { dia: "Sexta-feira", hora: "14h30 – 15h00" }
    ],

    Rodrigo: [
        { dia: "Segunda-feira", hora: "15h00 – 15h30" },
        { dia: "Terça-feira", hora: "14h30 – 15h00" },
        { dia: "Quarta-feira", hora: "16h00 – 16h30" },
        { dia: "Quinta-feira", hora: "15h30 – 16h00" },
        { dia: "Sexta-feira", hora: "17h00 – 17h30" }
    ]
};

const botoesProfessores = document.querySelectorAll(".professor-btn");
const listaHorarios = document.getElementById("listaHorarios");
const professorSelecionado = document.getElementById("professorSelecionado");
const confirmarBtn = document.getElementById("confirmarBtn");
const mensagemAgendamento = document.getElementById("mensagemAgendamento");

let professorAtual = null;
let horarioAtual = null;

function carregarHorarios(professor) {

    professorAtual = professor;
    horarioAtual = null;

    confirmarBtn.disabled = true;
    mensagemAgendamento.textContent = "";
    mensagemAgendamento.className = "mensagem-agendamento";

    professorSelecionado.textContent = `PROF. ${professor.toUpperCase()}`;

    listaHorarios.innerHTML = "";

    professores[professor].forEach((horario, indice) => {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "horario";

        botao.innerHTML = `
            <span class="dia">${horario.dia}</span>
            <span class="hora">${horario.hora}</span>
        `;

        botao.addEventListener("click", () => {

            document
                .querySelectorAll(".horario")
                .forEach(item => item.classList.remove("selecionado"));

            botao.classList.add("selecionado");

            horarioAtual = professores[professor][indice];

            confirmarBtn.disabled = false;
        });

        listaHorarios.appendChild(botao);
    });
}

function selecionarProfessor(event) {

    const botao = event.currentTarget;

    botoesProfessores.forEach(item => {
        item.classList.remove("selecionado");
    });

    botao.classList.add("selecionado");

    const professor = botao.dataset.professor;

    carregarHorarios(professor);
}

function confirmarTutoria() {

    if (!professorAtual || !horarioAtual) {
        return;
    }

    mensagemAgendamento.textContent =
        `Tutoria agendada com o Prof. ${professorAtual} para ${horarioAtual.dia}, ${horarioAtual.hora}.`;

    mensagemAgendamento.className =
        "mensagem-agendamento success";

    confirmarBtn.disabled = true;
}

botoesProfessores.forEach(botao => {
    botao.addEventListener("click", selecionarProfessor);
});

confirmarBtn.addEventListener("click", confirmarTutoria);

function professorExiste(nome) {
    return Object.prototype.hasOwnProperty.call(professores, nome);
}

function horarioValido(professor, indice) {

    if (!professorExiste(professor)) {
        return false;
    }

    return indice >= 0 &&
        indice < professores[professor].length;
}

if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        professores,
        professorExiste,
        horarioValido
    };
}