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
let opcaoSelecionada = null;
let acertos = 0;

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
        btn.addEventListener("click", () => {
            opcaoSelecionada = index;
            document.querySelectorAll(".opcao-btn").forEach(b => {
                b.classList.remove("selecionada");
            });
            btn.classList.add("selecionada");
        });

        opcoesEl.appendChild(btn);
    });
}

const resultadoSalvo = localStorage.getItem("resultadoQuiz");

if (resultadoSalvo) {
    const dados = JSON.parse(resultadoSalvo);

    resultadoEl.textContent =
        `Último resultado: ${dados.acertos}/${dados.total} (${dados.porcentagem}%)`;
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

const confirmarBtn = document.getElementById("confirmarBtn");

confirmarBtn.addEventListener("click", () => {
    if (opcaoSelecionada === null) {
        resultadoEl.textContent = "Selecione uma opção!";
        resultadoEl.style.color = "orange";
        return;
    }

    const atual = quiz[perguntaIndex];
    const botoes = document.querySelectorAll(".opcao-btn");

    botoes.forEach(btn => {
        btn.disabled = true;
    });

    if (opcaoSelecionada === atual.correta) {
        resultadoEl.textContent = "✅ Acertou!";
        resultadoEl.style.color = "green";
        acertos++;
    } else {
        resultadoEl.textContent = "❌ Errou!";
        resultadoEl.style.color = "red";

        botoes.forEach((btn, index) => {
            if (index === atual.correta) {
                btn.classList.add("correta");
            }
        });
    }
});

proximaBtn.addEventListener("click", () => {
    perguntaIndex++;

    if (perguntaIndex < quiz.length) {
        mostrarPergunta();
    } else {
        perguntaEl.textContent = "Fim do Quiz 🎉";
        opcoesEl.innerHTML = "";
        confirmarBtn.style.display = "none";
        proximaBtn.style.display = "none";
        reiniciarBtn.style.display = "inline-block";

        const porcentagem = Math.round((acertos / quiz.length) * 100);

        resultadoEl.style.color = "#333";
        resultadoEl.textContent = `Você acertou ${acertos} de ${quiz.length} perguntas - (${porcentagem}%)`;
    }
});

const reiniciarBtn = document.getElementById("reiniciarBtn");

reiniciarBtn.addEventListener("click", () => {
    perguntaIndex = 0;
    acertos = 0;
    opcaoSelecionada = null;

    reiniciarBtn.style.display = "none";
    confirmarBtn.style.display = "inline-block";
    proximaBtn.style.display = "inline-block";

    mostrarPergunta();
});

localStorage.setItem(
    "resultadoQuiz",
    JSON.stringify({
        acertos: acertos,
        total: quiz.length,
        porcentagem: porcentagem
    })
);