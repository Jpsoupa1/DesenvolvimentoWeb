/* =========================================================
   dados.js — Conteúdo do portal (separado da lógica)
   ========================================================= */

const TOPICOS = [
  {
    icone: "🧠",
    titulo: "Lógica de Programação",
    texto: "Aprenda a pensar em passos: condições, repetições e decisões. É a habilidade que sustenta qualquer linguagem.",
    categoria: "fundamentos",
    nivel: "Iniciante"
  },
  {
    icone: "📜",
    titulo: "Algoritmos",
    texto: "Uma sequência finita de instruções para resolver um problema. Do bubble sort à busca binária.",
    categoria: "fundamentos",
    nivel: "Iniciante"
  },
  {
    icone: "🗃️",
    titulo: "Estruturas de Dados",
    texto: "Listas, pilhas, filas, árvores e tabelas hash: as formas de organizar informação na memória.",
    categoria: "dados",
    nivel: "Intermediário"
  },
  {
    icone: "💻",
    titulo: "Linguagens de Programação",
    texto: "Compiladas ou interpretadas, tipadas ou dinâmicas. Entenda as diferenças antes de escolher a sua.",
    categoria: "programacao",
    nivel: "Iniciante"
  },
  {
    icone: "🌐",
    titulo: "Redes de Computadores",
    texto: "Como os dados viajam pela internet: IP, TCP, HTTP, DNS e o caminho de uma requisição.",
    categoria: "sistemas",
    nivel: "Intermediário"
  },
  {
    icone: "⚙️",
    titulo: "Sistemas Operacionais",
    texto: "Processos, memória, arquivos e escalonamento — o software que gerencia todo o hardware.",
    categoria: "sistemas",
    nivel: "Intermediário"
  },
  {
    icone: "🛢️",
    titulo: "Banco de Dados",
    texto: "Modelagem relacional, SQL e NoSQL. Onde e como as aplicações guardam informação com segurança.",
    categoria: "dados",
    nivel: "Intermediário"
  },
  {
    icone: "🧪",
    titulo: "Desenvolvimento Web",
    texto: "HTML dá estrutura, CSS dá estilo e JavaScript dá comportamento. O tripé de toda página.",
    categoria: "programacao",
    nivel: "Iniciante"
  }
];

const GLOSSARIO = [
  { termo: "Algoritmo", definicao: "Sequência finita e ordenada de passos que resolve um problema ou executa uma tarefa." },
  { termo: "Variável", definicao: "Espaço nomeado na memória usado para guardar um valor que pode mudar durante a execução do programa." },
  { termo: "Função", definicao: "Bloco de código nomeado que executa uma tarefa específica e pode ser reutilizado várias vezes." },
  { termo: "Compilador", definicao: "Programa que traduz o código-fonte escrito por humanos para linguagem de máquina antes da execução." },
  { termo: "Bit e Byte", definicao: "Bit é a menor unidade de informação (0 ou 1). Um byte é um conjunto de 8 bits." },
  { termo: "Hardware e Software", definicao: "Hardware é a parte física do computador; software é o conjunto de programas que roda nele." },
  { termo: "API", definicao: "Interface de Programação de Aplicações: conjunto de regras que permite que sistemas diferentes conversem entre si." },
  { termo: "Depuração (Debug)", definicao: "Processo de encontrar e corrigir erros (bugs) em um programa." },
  { termo: "Complexidade Big O", definicao: "Notação que descreve como o tempo ou a memória de um algoritmo cresce conforme a entrada aumenta." },
  { termo: "Recursão", definicao: "Técnica em que uma função chama a si mesma até atingir uma condição de parada." },
  { termo: "Front-end e Back-end", definicao: "Front-end é a parte visível ao usuário; back-end é a lógica e os dados que rodam no servidor." },
  { termo: "Versionamento (Git)", definicao: "Sistema que registra o histórico de mudanças no código, permitindo voltar atrás e trabalhar em equipe." }
];

const PERGUNTAS = [
  {
    pergunta: "O que é um algoritmo?",
    alternativas: [
      "Uma linguagem de programação moderna",
      "Uma sequência finita de passos para resolver um problema",
      "Um componente físico do computador",
      "Um tipo de banco de dados"
    ],
    correta: 1,
    explicacao: "Algoritmo é a receita: passos ordenados e finitos que levam a um resultado."
  },
  {
    pergunta: "Quantos bits formam um byte?",
    alternativas: ["4 bits", "8 bits", "16 bits", "32 bits"],
    correta: 1,
    explicacao: "Um byte equivale a 8 bits, permitindo 256 combinações diferentes."
  },
  {
    pergunta: "Qual linguagem é responsável pela estrutura de uma página web?",
    alternativas: ["CSS", "JavaScript", "HTML", "SQL"],
    correta: 2,
    explicacao: "HTML estrutura o conteúdo; CSS estiliza e JavaScript adiciona comportamento."
  },
  {
    pergunta: "O que a notação Big O descreve?",
    alternativas: [
      "O tamanho do arquivo do programa",
      "A quantidade de linhas de código",
      "Como o custo do algoritmo cresce com o tamanho da entrada",
      "A velocidade do processador"
    ],
    correta: 2,
    explicacao: "Big O mede o crescimento do tempo ou da memória conforme a entrada aumenta."
  },
  {
    pergunta: "Qual estrutura de dados segue a regra FIFO (primeiro a entrar, primeiro a sair)?",
    alternativas: ["Pilha", "Fila", "Árvore", "Tabela hash"],
    correta: 1,
    explicacao: "A fila (queue) é FIFO. A pilha (stack) é LIFO: o último a entrar é o primeiro a sair."
  }
];
