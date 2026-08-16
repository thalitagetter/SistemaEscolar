const USUARIO_TESTE = {
    matricula: "01021234",
    senha: "POSI1234"
};

const loginFormulario = document.getElementById("loginFormulario");

const matriculaInput = document.getElementById("matricula");
const senhaInput = document.getElementById("senha");

const matriculaError = document.getElementById("matriculaError");
const senhaError = document.getElementById("senhaError");

const loginMessage = document.getElementById("loginMessage");

let loginRealizado = false;

function validarMatricula(matricula) {

    if (!matricula) {
        return {
            valido: false,
            mensagem: "Informe sua matrícula."
        };
    }

    if (!/^\d+$/.test(matricula)) {
        return {
            valido: false,
            mensagem: "A matrícula deve conter apenas números."
        };
    }

    if (matricula.length !== 8) {
        return {
            valido: false,
            mensagem: "A matrícula deve possuir 8 números."
        };
    }

    if (!matricula.startsWith("0102")) {
        return {
            valido: false,
            mensagem: "A matrícula deve começar com 0102."
        };
    }

    return {
        valido: true,
        mensagem: ""
    };
}

function validarSenha(senha) {

    if (!senha) {
        return {
            valido: false,
            mensagem: "Informe sua senha."
        };
    }

    if (senha.length !== 8) {
        return {
            valido: false,
            mensagem: "A senha deve possuir 8 caracteres."
        };
    }

    if (!senha.startsWith("POSI")) {
        return {
            valido: false,
            mensagem: "A senha deve começar com POSI."
        };
    }

    const numeros = senha.substring(4);

    if (!/^\d{4}$/.test(numeros)) {
        return {
            valido: false,
            mensagem: "Os últimos 4 caracteres devem ser números."
        };
    }

    return {
        valido: true,
        mensagem: ""
    };
}

function autenticarUsuario(matricula, senha) {

    return (
        matricula === USUARIO_TESTE.matricula &&
        senha === USUARIO_TESTE.senha
    );
}

function limparMensagens() {

    matriculaError.textContent = "";
    senhaError.textContent = "";
    loginMessage.textContent = "";

    matriculaInput.classList.remove("input-error");
    senhaInput.classList.remove("input-error");

    loginMessage.className = "login-message";
}

function mostrarErro(input, elementoErro, mensagem) {

    elementoErro.textContent = mensagem;

    input.classList.add("input-error");
}

function mostrarMensagem(mensagem, tipo) {

    loginMessage.textContent = mensagem;

    loginMessage.className = `login-message ${tipo}`;
}

function realizarLogin(event) {

    event.preventDefault();

    if (loginRealizado) {
        window.location.href = "inicio.html";
        return;
    }

    limparMensagens();

    const matricula = matriculaInput.value.trim();
    const senha = senhaInput.value;

    const resultadoMatricula = validarMatricula(matricula);
    const resultadoSenha = validarSenha(senha);

    let formularioValido = true;

    if (!resultadoMatricula.valido) {

        mostrarErro(
            matriculaInput,
            matriculaError,
            resultadoMatricula.mensagem
        );

        formularioValido = false;
    }

    if (!resultadoSenha.valido) {

        mostrarErro(
            senhaInput,
            senhaError,
            resultadoSenha.mensagem
        );

        formularioValido = false;
    }

    if (!formularioValido) {
        return;
    }

    if (autenticarUsuario(matricula, senha)) {

        loginRealizado = true;

        mostrarMensagem(
            "Login realizado com sucesso!",
            "success"
        );

    } else {

        mostrarMensagem(
            "Matrícula ou senha incorreta.",
            "error"
        );
    }
}

loginFormulario.addEventListener(
    "submit",
    realizarLogin
);

if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        validarMatricula,
        validarSenha,
        autenticarUsuario
    };
}