import { copy as c, profile, type Copy } from './profile'

export type Project = {
  slug: 'aura' | 'hemec' | 'cafeserra'
  name: string
  number: string
  category: Copy
  repo: string
  preview?: string
  description: Copy
  role: Copy
  stack: string[]
  problem: Copy
  solution: Copy
  architecture: Copy
  decision: Copy
  outcome: Copy
  lesson: Copy
}

export const projects: Project[] = [
  {
    slug: 'aura',
    number: '01',
    name: 'AURA',
    category: c('Educação e IoT', 'Education & IoT'),
    repo: 'aura-project',
    description: c(
      'Uma carta de papel, um leitor e nove jogos educativos. No meu TCC do curso técnico, cada personagem apresenta um jeito diferente de aprender.',
      'A paper card, a reader and nine educational games. In my technical course capstone, each character introduces a different way to learn.',
    ),
    role: c(
      'Planejei a identidade visual e desenhei a Nocti, a coruja do projeto. A modelagem 3D teve apoio de IA.',
      'I planned the visual identity and designed Nocti, the project’s owl. AI assisted with the 3D modeling.',
    ),
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'ESP32', 'RFID'],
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
    slug: 'hemec',
    number: '02',
    name: 'HEMEC',
    category: c('Manutenção hospitalar', 'Hospital maintenance'),
    repo: 'HEMEC',
    preview: 'https://hemec.vercel.app/',
    description: c(
      'Da primeira falha ao último reparo. Um projeto integrador da graduação para acompanhar o histórico de manutenção de cada equipamento hospitalar.',
      'From the first fault to the latest repair. A college team project that tracks the maintenance history of each piece of hospital equipment.',
    ),
    role: c(
      'Trabalhei na interface React, na integração dos chamados com a API e na preparação da demonstração com Docker e GitHub Actions.',
      'I worked on the React interface, connected service requests to the API and helped package the demo with Docker and GitHub Actions.',
    ),
    stack: ['React', 'Java', 'Spring Boot', 'JPA', 'H2', 'Docker', 'GitHub Actions'],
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
    slug: 'cafeserra',
    number: '03',
    name: 'CaféSerra',
    category: c('Nuvem e DevOps', 'Cloud & DevOps'),
    repo: 'cafeserra-devops-g1',
    description: c(
      'Como publicar uma mudança no site de uma cooperativa fictícia de café? Neste trabalho em dupla, separamos a homologação da produção na AWS.',
      'How do you ship a change to a fictional coffee cooperative’s website? For this two-person assignment, we separated staging and production on AWS.',
    ),
    role: c(
      'Contribuí com a imagem Docker, a automação no GitHub Actions e os testes que identificam o ambiente de destino.',
      'I contributed to the Docker image, the GitHub Actions workflow and the tests that identify the target environment.',
    ),
    stack: ['AWS EC2', 'Docker', 'GitHub Actions', 'Nginx', 'Docker Hub'],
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

export const archive = [
  [
    'Web Development Labs',
    'web-development-labs-DevWeb',
    'HTML / CSS / JS',
    c(
      'Exercícios de aula e um catálogo com busca, filtros e versões originais.',
      'Class exercises and a searchable catalog with filters and original versions.',
    ),
  ],
  [
    'Python',
    'Lista-de-Exercicios-python',
    'Python / Jupyter',
    c(
      'Da média calculada com laços à simulação de uma conta bancária.',
      'From averaging numbers in a loop to a simulated bank account.',
    ),
  ],
  [
    'ETEGAMES',
    'ETEGAMES-PROJETO-Backend',
    'Java / Spring Boot',
    c(
      'API didática de uma loja de jogos com carteira e compras simuladas.',
      'An educational game store API with a wallet and simulated purchases.',
    ),
  ],
  [
    'RonaldoV4',
    '',
    'CLP / Rockwell',
    c(
      'Lógica de automação industrial para sequenciar e classificar peças com CLP Rockwell.',
      'Industrial automation logic for sequencing and sorting parts with a Rockwell PLC.',
    ),
  ],
  [
    'SMART 4.0',
    'smart40-expedicao-oee',
    'TypeScript / Node-RED',
    c(
      'Trabalho coletivo sobre expedição de peças e indicadores de eficiência industrial. Minha participação foi pontual.',
      'A group assignment on dispatching parts and monitoring industrial efficiency. My role was limited.',
    ),
  ],
] as const

export const repository = (slug: string) => profile.github + '/' + slug
