# CompCiência — Portal de Ciência da Computação para Iniciantes

Projeto da **Aula 01** de Desenvolvimento Web. Um portal educativo de página única
construído com HTML, CSS e JavaScript puros (sem frameworks ou bibliotecas externas).

## Estrutura de arquivos

```
Aula01/
├── index.html        # Estrutura semântica da página
├── css/
│   └── style.css     # Estilos, variáveis de tema e responsividade
├── js/
│   ├── dados.js      # Conteúdo (tópicos, glossário, perguntas do quiz)
│   └── main.js       # Lógica e interatividade
└── README.md
```

## Seções da página

| Seção | Descrição |
|---|---|
| Hero | Apresentação, chamadas de ação e contadores animados |
| Tópicos | 8 cards gerados via JS, com busca em tempo real e filtro por categoria |
| Trilha | Linha do tempo com 5 etapas sugeridas de estudo |
| Glossário | Acordeão acessível com 12 termos essenciais |
| Quiz | 5 perguntas com correção imediata, explicação e pontuação final |
| Contato | Formulário com validação em JavaScript |

## Recursos implementados

- **Tema claro/escuro** com persistência em `localStorage` e detecção da preferência do sistema
- **Menu responsivo** (hambúrguer) para telas pequenas
- **Destaque do link ativo** conforme a rolagem da página
- **Botão "voltar ao topo"** que aparece após 400px de rolagem
- **Acessibilidade**: skip link, atributos ARIA, foco visível e suporte a `prefers-reduced-motion`
- **Layout responsivo** com CSS Grid e Flexbox

## Como executar

Basta abrir o arquivo `index.html` no navegador.

Opcionalmente, com um servidor local:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Depois acesse `http://localhost:8000`.

## Conceitos de desenvolvimento web aplicados

- Separação de responsabilidades: estrutura (HTML), apresentação (CSS) e comportamento (JS)
- Variáveis CSS (`custom properties`) para temas
- Manipulação do DOM e delegação de eventos
- `IntersectionObserver` para animações ao rolar
- Renderização de listas a partir de arrays de objetos
- Validação de formulário com expressões regulares
