const quiz = [
    {
        pergunta: "Qual a capital do Brasil?",
        opcoes: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
        correta: 1
    },
    {
        pergunta: "Qual é 2 + 2?",
        opcoes: ["3", "4", "5", "6"],
        correta: 1
    },
    {
        pergunta: "Qual linguagem é usada para web front-end?",
        opcoes: ["Python", "JavaScript", "C#", "Java"],
        correta: 1
    }
];

let perguntaIndex = 0;

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");
const proximaBtn = document.getElementById("proximaBtn");

function mostrarPergunta() {
    opcoesEl.innerHTML = "";
    resultadoEl.innerHTML = "";

    const atual = quiz[perguntaIndex];
    perguntaEl.textContent = atual.pergunta;

    atual.opcoes.forEach((opcao, index) => {
        const btn = document.createElement("button");
        btn.textContent = opcao;
        btn.classList.add("opcao-btn");
        btn.addEventListener("click", () => checarResposta(index));
        opcoesEl.appendChild(btn);
    });
}

mostrarPergunta();

function checarResposta(indiceEscolhido) {
    const atual = quiz[perguntaIndex];
    if (indiceEscolhido === atual.correta) {
        resultadoEl.textContent = "✅ Acertou!";
    } else {
        resultadoEl.textContent = "❌ Errou!";
    }
}

proximaBtn.addEventListener("click", () => {
    perguntaIndex++;
    if (perguntaIndex < quiz.length) {
        mostrarPergunta();
    } else {
        perguntaEl.textContent = "Fim do quiz!";
        opcoesEl.innerHTML = "";
        proximaBtn.style.display = "none";
    }
});