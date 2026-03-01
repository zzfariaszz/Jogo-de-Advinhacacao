let numeroSecreto;
let maxTentativas = 10;
let tentativas;

const input = document.getElementById("palpite");
const mensagem = document.getElementById("mensagem");
const tentativasRestantes = document.getElementById("tentativasRestantes");
const btnChutar = document.getElementById("btnChutar");
const btnReset = document.getElementById("btnReset");

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    input.disabled = false;
    input.value = "";
    mensagem.innerText = "";
    btnReset.classList.add("hidden");
    btnChutar.disabled = false;
    atualizarTentativas();
}

function atualizarTentativas() {
    tentativasRestantes.innerText =
        `Você ainda tem ${maxTentativas - tentativas} tentativa(s)... Não desperdice`;
}

function ehPrimo(num) {
    if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function gerarDica() {
    let dica = numeroSecreto % 2 === 0 ? "Ele é PAR" : "Ele é ÍMPAR";

    if (ehPrimo(numeroSecreto)) {
        dica += " ... e também é PRIMO";
    }

    return dica;
}

btnChutar.addEventListener("click", function () {

    let palpite = Number(input.value);

    if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
        mensagem.innerText = "Ei! Digita um número válido entre 1 e 100 né 😂";
        return;
    }

    tentativas++;

    if (palpite === numeroSecreto) {
        mensagem.innerText = `🎉 ACERTOU MIZERAVI!! Finalmente! O número era ${numeroSecreto}`;
        finalizarJogo();
        return;
    }

    if (palpite < numeroSecreto) {
        mensagem.innerText = `Muito baixo. O número é MAIOR! ${gerarDica()}`;
    } else {
        mensagem.innerText = `Passou longe. O número é MENOR! ${gerarDica()}`;
    }

    atualizarTentativas();

    if (tentativas >= maxTentativas) {
        mensagem.innerText = `💀 Você perdeu! O número era ${numeroSecreto}. Melhor sorte na próxima`;
        finalizarJogo();
    }

    input.value = "";
    input.focus();
});

function finalizarJogo() {
    input.disabled = true;
    btnChutar.disabled = true;
    btnReset.classList.remove("hidden");
}

btnReset.addEventListener("click", iniciarJogo);

iniciarJogo();