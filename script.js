//confirmar se está carregando
console.log("JS carregado!");

// Lista de perguntas
const perguntas = [
  "Qual é a sua melhor lembrança?",
  "Se você pudesse viajar para qualquer lugar agora, para onde iria?",
  "O que pode facilmente te irritar?",
  "Qual é a palavra que melhor te define?",
  "Se a sua história fosse um livro, o que você colocaria na primeira página?",
  "Se pudesse voltar para um momento do seu passado, qual seria?",
  "Qual foi o melhor dia da sua vida até hoje?",
  "Qual é a sua maior conquista na vida até agora?",
  "A sua perspectiva de mundo mudou com o tempo? Se sim, como?", 
  "Qual hábito você gostaria de largar?",
  "Qual hábito da infância que você perdeu e gostaria de resgatar?",
  "Qual prato de comida você aceitaria passar o resto da vida comendo? E qual você aguentaria nunca mais comer?",
  "Quando você era pequeno, qual era seu maior sonho?",
  "Qual foi a coisa mais corajosa que você já fez?",
  "Numa festa, quem costuma ser você?"
];

// Array de perguntas disponíveis (para evitar repetições)
let perguntasDisponiveis = [...perguntas];

// Pegando elementos da tela
const btn = document.getElementById("btnPergunta");
const perguntaDiv = document.getElementById("pergunta");
const historicoUL = document.getElementById("historico");

// Função para gerar pergunta aleatória sem repetir
btn.addEventListener("click", () => {
  if (perguntasDisponiveis.length === 0) {
    alert("Todas as perguntas já foram feitas! Reiniciando o deck...");
    perguntasDisponiveis = [...perguntas];
    historicoUL.innerHTML = ""; // limpa histórico
  }

  const indice = Math.floor(Math.random() * perguntasDisponiveis.length);
  const pergunta = perguntasDisponiveis[indice];

  // Mostra na tela com animação
  perguntaDiv.textContent = pergunta;
  perguntaDiv.classList.remove("fade-in");
  void perguntaDiv.offsetWidth; // reinicia animação
  perguntaDiv.classList.add("fade-in");

  // Adiciona ao histórico
  const li = document.createElement("li");
  li.textContent = pergunta;
  historicoUL.appendChild(li);

  perguntasDisponiveis.splice(indice, 1);
});
