import { copy as c, profile, type Copy } from './profile'
import { showStudies } from './art'
import { categories, type SkillId, type TechnologyId } from './technologies'

export const areas = {
  frontend: categories.frontend,
  backend: c('Back-end', 'Back-end'),
  fullstack: c('Full stack', 'Full stack'),
  devops: categories.devops,
  automation: categories.automation,
  education: c('Educação e IoT', 'Education & IoT'),
  logic: c('Lógica', 'Logic'),
}
export type Area = keyof typeof areas
type Work = {
  slug: string
  name: string
  category: Copy
  areas: Area[]
  description: Copy
  role: Copy
  stack: TechnologyId[]
  preview?: string
}

export type Project = Work & {
  kind: 'case'
  slug: 'aura' | 'hemec' | 'cafeserra'
  number: string
  repo: string
  firstPhase?: { repo: string; stack: TechnologyId[] }
  problem: Copy
  solution: Copy
  architecture: Copy
  decision: Copy
  outcome: Copy
  lesson: Copy
}

export type ArchiveProject = Work & {
  kind: 'archive'
  repo?: string
  cover: { file: string; alt: Copy }
  detail: Copy
}

export const projects: Project[] = [
  {
    kind: 'case',
    slug: 'aura',
    number: '01',
    name: 'AURA',
    category: areas.education,
    areas: ['education'],
    repo: 'aura-project',
    description: c(
      'Uma carta de papel, um leitor e nove jogos educativos. No meu TCC do curso técnico, cada personagem apresenta um jeito diferente de aprender.',
      'A paper card, a reader and nine educational games. In my technical course capstone, each character introduces a different way to learn.',
    ),
    role: c(
      'Planejei a identidade visual e desenhei a Nocti, a coruja do projeto. A modelagem 3D teve apoio de IA.',
      'I planned the visual identity and designed Nocti, the project’s owl. AI assisted with the 3D modeling.',
    ),
    stack: ['native', 'expo', 'node', 'express', 'esp32', 'rfid', 'drawing', 'character', 'identity'],
    problem: c(
      'Como levar a criança de uma carta que ela segura na mão até uma atividade no celular? A equipe queria trabalhar atenção, memória e coordenação sem abrir mão do objeto físico.',
      'How do you connect a card in a child’s hand to an activity on a phone? Our team wanted to work on attention, memory and coordination while keeping the physical card in play.',
    ),
    solution: c(
      'O QR Code identifica a personagem. A criança aproxima a carta do leitor e, após a confirmação, escolhe uma atividade. Com a Nocti, dá para adivinhar números, testar reflexos ou jogar o jogo da velha.',
      'A QR code identifies the character. The child holds the card near the reader and chooses an activity once the card is confirmed. Nocti offers a number guessing game, a reflex challenge and tic-tac-toe.',
    ),
    architecture: c(
      'O app em React Native consulta uma API Express. O servidor troca mensagens pela porta serial com o ESP32, que lê a etiqueta RFID e acende os LEDs. O site de apresentação roda à parte.',
      'The React Native app talks to an Express API. The server exchanges serial messages with the ESP32, which reads the RFID tag and turns the LEDs on. The presentation website runs separately.',
    ),
    decision: c(
      'AURA quer dizer Aprendizagem com Uso de Realidade Aumentada. O nome veio da proposta inicial. O protótipo apresentado trabalha com QR Code e RFID, sem sobrepor objetos à imagem da câmera.',
      'The name AURA comes from the original proposal for learning with augmented reality. The prototype uses QR codes and RFID without overlaying objects on a camera feed.',
    ),
    outcome: c(
      'O grupo apresentou o protótipo físico no SENAI Suzano. A edição recuperada com apoio de IA também permite simular o leitor e os LEDs para demonstrar o fluxo sem a placa.',
      'Our group presented the physical prototype at SENAI Suzano. The restored edition, developed with AI assistance, can also simulate the reader and LEDs for demonstrations without the board.',
    ),
    lesson: c(
      'O desenho precisa funcionar na carta, na tela e no recorte do protótipo. Comparar os três formatos me fez prestar mais atenção à silhueta e às formas que continuam legíveis em tamanho pequeno.',
      'The drawing has to work on the card, on screen and as a physical cutout. Comparing all three taught me to look for the shapes that stay legible at a small size.',
    ),
  },
  {
    kind: 'case',
    slug: 'hemec',
    number: '02',
    name: 'HEMEC',
    category: c('Manutenção hospitalar', 'Hospital maintenance'),
    areas: ['frontend', 'backend', 'fullstack', 'devops'],
    repo: 'HEMEC',
    firstPhase: { repo: 'Hemc_Backend', stack: ['python', 'fastapi', 'sqlite'] },
    preview: 'https://hemec.vercel.app/',
    description: c(
      'Da primeira falha ao último reparo. Um projeto integrador da graduação para acompanhar o histórico de manutenção de cada equipamento hospitalar.',
      'From the first fault to the latest repair. A college team project that tracks the maintenance history of each piece of hospital equipment.',
    ),
    role: c(
      'Trabalhei na interface React, na integração dos chamados com a API e na preparação da demonstração com Docker e GitHub Actions.',
      'I worked on the React interface, connected service requests to the API and helped package the demo with Docker and GitHub Actions.',
    ),
    stack: ['react', 'java', 'springboot', 'jpa', 'h2', 'docker', 'githubactions', 'javascript', 'sql', 'git', 'vite', 'playwright'],
    problem: c(
      'Um equipamento apresenta uma falha pela segunda vez. Para entender o que aconteceu antes, a equipe precisa cruzar o cadastro, o chamado original e as anotações do técnico.',
      'A piece of equipment fails for a second time. To find out what happened before, the team needs the asset record, the original request and the technician’s notes.',
    ),
    solution: c(
      'Usamos o número de patrimônio como ponto de partida. A ficha abre um chamado já vinculado ao equipamento. A avaliação define a urgência e dá origem à ordem de serviço, que reúne os atendimentos e a duração de cada um.',
      'The asset number is the starting point. The asset page opens a linked request. An assessment sets the priority and leads to a work order with service entries and the time each one took.',
    ),
    architecture: c(
      'A primeira fase usou Python, FastAPI, SQLAlchemy e SQLite. Na segunda, a equipe passou para Java 21 e Spring Boot. O Nginx entrega a interface React e encaminha as chamadas à API. O JPA acessa H2 na demonstração e há um perfil para MySQL.',
      'The first phase used Python, FastAPI, SQLAlchemy and SQLite. The team moved to Java 21 and Spring Boot in the second phase. Nginx serves React and forwards API calls. JPA uses H2 in the demo, with a separate MySQL profile.',
    ),
    decision: c(
      'Para repetir a apresentação, o Docker Compose inicia uma base de exemplo em memória. Reiniciar o backend restaura os registros iniciais. O fluxo de integração contínua sobe os serviços e verifica a interface, a autenticação e o inventário.',
      'For repeatable presentations, Docker Compose starts a sample database in memory. Restarting the backend restores the initial records. Continuous integration starts the services and checks the interface, sign-in and inventory.',
    ),
    outcome: c(
      'A entrega acadêmica permite percorrer inventário, avaliação e ordem de serviço. Há registros de manutenção preventiva e corretiva e do resultado de checklists. A gestão de peças fez parte do escopo estudado. O uso clínico exigiria validação institucional.',
      'The academic demo covers inventory, assessment and work orders, including preventive and corrective service entries and checklist results. Parts management was part of the scope we studied. Clinical use would require institutional validation.',
    ),
    lesson: c(
      'Um estado incorreto na tela pode esconder todo um atendimento. Aprendi a conferir o fluxo do início ao fim, acompanhando o mesmo patrimônio na interface e na API.',
      'An incorrect screen state can hide a service entry. I learned to check the entire workflow by following the same asset through the interface and API.',
    ),
  },
  {
    kind: 'case',
    slug: 'cafeserra',
    number: '03',
    name: 'CaféSerra',
    category: c('Nuvem e DevOps', 'Cloud & DevOps'),
    areas: ['devops'],
    repo: 'cafeserra-devops-g1',
    description: c(
      'Como publicar uma mudança no site de uma cooperativa fictícia de café? Neste trabalho em dupla, separamos a homologação da produção na AWS.',
      'How do you ship a change to a fictional coffee cooperative’s website? For this two-person assignment, we separated staging and production on AWS.',
    ),
    role: c(
      'Contribuí com a imagem Docker, a automação no GitHub Actions e os testes que identificam o ambiente de destino.',
      'I contributed to the Docker image, the GitHub Actions workflow and the tests that identify the target environment.',
    ),
    stack: ['aws', 'docker', 'githubactions', 'nginx', 'hub', 'git'],
    problem: c(
      'A mesma página estática precisava passar por testes e chegar a dois ambientes diferentes. Só conferir se a página abria deixava uma dúvida importante. Qual versão estava respondendo?',
      'The same static page needed to pass tests and reach two different environments. A working page left one important question unanswered. Which version was responding?',
    ),
    solution: c(
      'Ligamos a branch develop à homologação e a main à produção. A página mostra o ambiente configurado na inicialização do contêiner. Assim é possível conferir o destino depois da publicação.',
      'We mapped develop to staging and main to production. The page displays the environment set at container startup, so the destination can be checked after deployment.',
    ),
    architecture: c(
      'O Nginx serve a página dentro de um contêiner. O GitHub Actions constrói e testa a imagem, publica no Docker Hub e atualiza a instância EC2 do ambiente correspondente.',
      'Nginx serves the site inside a container. GitHub Actions builds and tests the image, pushes it to Docker Hub and updates the EC2 instance for the selected environment.',
    ),
    decision: c(
      'Um pull request executa os testes sem publicar. No caminho de entrega, salvamos a imagem aprovada como artefato do workflow. O próximo job recupera essa imagem e a versiona, evitando uma segunda compilação.',
      'A pull request runs the checks without deploying. On the release path we save the tested image as a workflow artifact. The next job restores and tags that image, avoiding a second build.',
    ),
    outcome: c(
      'O pipeline verifica a resposta HTTP e o ambiente depois do deploy. A disponibilidade das instâncias depende da sessão do laboratório AWS Academy. O diagrama acima reproduz o percurso sem consumir recursos do laboratório.',
      'The pipeline checks the HTTP response and the environment after deployment. Instance availability depends on the AWS Academy lab session. The diagram above traces the workflow without using lab resources.',
    ),
    lesson: c(
      'Aprendi a tratar a verificação do destino como parte da entrega. Uma página pode responder com sucesso e ainda estar no ambiente errado.',
      'I learned to treat destination checks as part of delivery. A page can return a successful response and still be running in the wrong environment.',
    ),
  },
]

export const archive: ArchiveProject[] = [
  {
    kind: 'archive',
    slug: 'labs',
    name: 'Web Development Labs',
    category: c('Front-end · Aulas', 'Front-end · Classwork'),
    areas: ['frontend'],
    repo: 'web-development-labs-DevWeb',
    stack: ['html5', 'css3', 'javascript'],
    cover: {
      file: 'labs',
      alt: c('Catálogo Web Development Labs no computador e no celular.', 'Web Development Labs catalog on desktop and mobile.'),
    },
    description: c(
      'Das primeiras páginas aos formulários interativos. Um catálogo reúne 22 exercícios de desenvolvimento web.',
      'From my first pages to interactive forms. A catalog brings together 22 web development exercises.',
    ),
    detail: c(
      'A busca e os filtros ajudam a comparar atividades. Dá para abrir os arquivos originais e acompanhar como a estrutura em HTML ganhou estilos e interações.',
      'Search and filters make it easy to compare assignments. The original files show how HTML pages evolved through styling and interaction.',
    ),
    role: c(
      'Escrevi os exercícios em aula. Depois, com apoio de IA, organizei o catálogo e revisei 12 atividades, preservando as versões originais.',
      'I wrote the exercises in class. Later I used AI to help organize the catalog and revise 12 activities while preserving the originals.',
    ),
  },
  {
    kind: 'archive',
    slug: 'python',
    name: 'Python',
    category: c('Lógica · Exercícios', 'Logic · Exercises'),
    areas: ['logic'],
    repo: 'Lista-de-Exercicios-python',
    stack: ['python', 'jupyter'],
    cover: {
      file: 'python',
      alt: c('Exemplo de média. Os valores 2, 4, 6 e 8 resultam em 5.', 'Mean of a sample. The values 2, 4, 6 and 8 average out to 5.'),
    },
    description: c(
      'Vinte notebooks do primeiro semestre, do cálculo de médias a uma conta bancária simulada.',
      'Twenty first-semester notebooks, from calculating averages to simulating a bank account.',
    ),
    detail: c(
      'Um exercício pede a média de uma sequência. Dá para acumular os valores em um laço ou combinar sum e len. Em outro, o saldo em memória muda a cada depósito ou saque.',
      'One exercise asks for the mean of a sequence. A loop can add the values, or sum and len can do the work together. In another, deposits and withdrawals update a balance in memory.',
    ),
    role: c(
      'Resolvi os exercícios em Python e usei as células dos notebooks para acompanhar as entradas e conferir os resultados.',
      'I solved the exercises in Python and used notebook cells to follow the inputs and check the results.',
    ),
  },
  {
    kind: 'archive',
    slug: 'etegames',
    name: 'ETEGAMES',
    category: c('Back-end · API', 'Back-end · API'),
    areas: ['backend'],
    repo: 'ETEGAMES-PROJETO-Backend',
    stack: ['java', 'springboot', 'h2', 'jpa', 'junit5', 'githubactions'],
    cover: {
      file: 'etegames',
      alt: c('Diagrama da compra na API, da carteira à biblioteca de jogos.', 'Diagram of a purchase through the API, from wallet to game library.'),
    },
    description: c(
      'Uma loja de jogos em forma de API. Cada compra precisa validar o saldo e a biblioteca do jogador.',
      'A game store API. Each purchase needs to check the player’s balance and game library.',
    ),
    detail: c(
      'Com R$ 100 na carteira, uma compra de R$ 59,90 deixa R$ 40,10 e adiciona o jogo à biblioteca. Esse é um cenário de teste do serviço. A capa ilustra a lógica da API.',
      'With R$100 in the wallet, a R$59.90 purchase leaves R$40.10 and adds the game to the library. This is a service test scenario. The cover illustrates the API logic.',
    ),
    role: c(
      'Trabalhei na carteira, nas compras e nos testes automatizados. Os testes também verificam se o serviço recusa uma compra duplicada ou sem saldo suficiente.',
      'I worked on the wallet, purchases and automated tests. The tests also verify that the service rejects duplicate purchases and insufficient funds.',
    ),
  },
  {
    kind: 'archive',
    slug: 'ronaldo',
    name: 'RonaldoV4',
    category: c('Automação · Laboratório', 'Automation · Lab'),
    areas: ['automation'],
    stack: ['plc', 'rockwell', 'st', 'industrial'],
    cover: {
      file: 'ronaldo',
      alt: c('Esquema conceitual da esteira com sensores e separação de peças.', 'Conceptual conveyor diagram with sensors and part sorting.'),
    },
    description: c(
      'Uma estação de laboratório identifica materiais e encaminha cada peça para a saída correspondente.',
      'A lab station identifies materials and routes each part to its destination.',
    ),
    detail: c(
      'A leitura dos sensores determina o próximo passo da sequência. O controlador aciona os atuadores para separar os materiais. A ilustração do cartão mostra o princípio de funcionamento.',
      'Sensor readings determine the next step in the sequence. The controller drives the actuators to sort materials. The card illustration shows the underlying principle.',
    ),
    role: c(
      'Programei o sequenciamento e a classificação em Texto Estruturado para um CLP Rockwell durante as atividades de laboratório.',
      'I programmed the sequencing and sorting logic in Structured Text for a Rockwell PLC during lab sessions.',
    ),
  },
  {
    kind: 'archive',
    slug: 'smart',
    name: 'SMART 4.0',
    category: c('Automação · Equipe', 'Automation · Team'),
    areas: ['automation'],
    repo: 'smart40-expedicao-oee',
    preview: 'https://smart40-expedicao.vercel.app/',
    stack: ['nodered', 'typescript', 'react', 'industrial', 'plc', 'vite'],
    cover: {
      file: 'smart',
      alt: c('Painel de expedição e OEE com dados sintéticos de teste.', 'Dispatch and OEE dashboard with synthetic test data.'),
    },
    description: c(
      'Projeto coletivo de expedição industrial e indicadores de eficiência. Minha participação foi pontual.',
      'A team project on industrial dispatch and efficiency metrics. My involvement was limited.',
    ),
    detail: c(
      'A equipe reuniu eventos da expedição e indicadores de eficiência dos equipamentos (OEE) em um painel. A captura no cartão mostra uma reprodução com dados de teste.',
      'The team brought dispatch events and overall equipment effectiveness (OEE) together in a dashboard. The card screenshot shows a replay using test data.',
    ),
    role: c(
      'Acompanhei parte do trabalho de integração. As tecnologias listadas descrevem a solução do grupo.',
      'I followed part of the integration work. The technologies listed describe the team’s solution.',
    ),
  },
]

export const repository = (slug: string) => profile.github + '/' + slug
export type WorkItem = Project | ArchiveProject
export const catalog: WorkItem[] = [...projects, ...archive]
export const allTechnologies = (work: WorkItem) =>
  work.kind === 'case' && work.firstPhase ? [...work.stack, ...work.firstPhase.stack] : work.stack
export const relatedProjects = (id: SkillId) =>
  catalog.filter((work) => allTechnologies(work).includes(id))

// Referências complementares ficam fora dos oito trabalhos do catálogo.
export const references: { label: Copy; href: string; skills: SkillId[] }[] = [
  {
    label: c('Santoni · com IA', 'Santoni · AI-assisted'),
    href: repository('santoni-portfolio'),
    skills: ['react', 'typescript', 'html5', 'css3', 'threejs', 'gsap', 'vite', 'playwright', 'git'],
  },
  {
    label: c('OFX · referência', 'OFX · reference'),
    href: repository('OFX-Dashboard') + '/blob/main/Teste_Importacao_OFX/app.py',
    skills: ['flask'],
  },
  ...(showStudies ? [{
    label: c('Design gráfico', 'Graphic design'), href: '/artwork?filter=design', skills: ['canva'] as SkillId[],
  }] : []),
  { label: c('Estúdio de arte', 'Art studio'), href: '/artwork', skills: ['drawing', 'character'] },
  { label: c('Minha história', 'My story'), href: '/#about', skills: ['digital'] },
]
