import { copy as c, type Copy } from './profile'

export const categories = {
  frontend: c('Front-end', 'Front-end'),
  backend: c('Programação & Back-end', 'Programming & Back-end'),
  data: c('Dados', 'Data'),
  devops: c('Cloud & DevOps', 'Cloud & DevOps'),
  automation: c('Automação', 'Automation'),
  creative: c('Criatividade', 'Creative'),
}
export type Category = keyof typeof categories

const contexts = {
  coursework: c('Projeto acadêmico', 'Coursework'),
  team: c('Projeto em equipe', 'Team project'),
  lab: c('Laboratório', 'Lab work'),
  study: c('Estudo', 'Study'),
  personal: c('Trabalho autoral', 'Personal work'),
  assisted: c('Portfólio com apoio de IA', 'AI-assisted portfolio'),
}

function skill(
  name: string | Copy,
  category: Category,
  accent: string,
  context: keyof typeof contexts,
  description: Copy,
) {
  return {
    name: typeof name === 'string' ? c(name, name) : name,
    category, accent, context: contexts[context], description,
  }
}

// A ordem é editorial. Os cinco primeiros dão acesso direto a interfaces, APIs e infraestrutura.
export const skills = {
  react: skill('React', 'frontend', '#55dfff', 'team', c(
    'No HEMEC, liguei a ficha do equipamento à abertura de chamados. O formulário já recebe o patrimônio selecionado no inventário.',
    'In HEMEC, I connected asset records to service requests. The form opens with the asset selected in the inventory.',
  )),
  java: skill('Java', 'backend', '#ff926e', 'coursework', c(
    'No ETEGAMES, trabalhei nas regras da carteira e da compra. Os testes cobrem saldo insuficiente e jogos que já estão na biblioteca.',
    'I worked on the wallet and purchase rules in ETEGAMES. The tests cover insufficient funds and games already in the library.',
  )),
  c: skill('C', 'backend', '#659ad2', 'coursework', c(
    'No primeiro semestre de ADS na Faculdade SENAI Mariano Ferraz, aprendi lógica de programação em C. Usei condicionais e laços de repetição para resolver problemas com algoritmos.',
    'In my first semester of Systems Analysis and Development at Faculdade SENAI Mariano Ferraz, I learned programming fundamentals in C, using conditionals and loops to solve problems with algorithms.',
  )),
  php: skill('PHP', 'backend', '#8993be', 'coursework', c(
    'Utilizei PHP com frequência no terceiro semestre do curso técnico de Desenvolvimento de Sistemas, antes da graduação em ADS. Desenvolvi aplicações web dinâmicas e trabalhei com a comunicação entre interfaces, servidores e bancos de dados.',
    'I used PHP regularly during the third semester of my technical program in Systems Development, before starting my degree. I built dynamic web applications and worked on communication between user interfaces, servers and databases.',
  )),
  python: skill('Python', 'backend', '#ffdb69', 'coursework', c(
    'Dos laços de repetição nos notebooks à primeira API do HEMEC, usei Python para praticar lógica e trabalhar com rotas e registros.',
    'From loops in notebooks to the first HEMEC API, I used Python to practice logic and work with routes and records.',
  )),
  docker: skill('Docker', 'devops', '#61bcff', 'team', c(
    'Preparei a demonstração do HEMEC com Compose. No CaféSerra, ajudei a empacotar o site e o Nginx na mesma imagem.',
    'I helped set up the HEMEC demo with Compose. In CaféSerra I helped package the site and Nginx in the same image.',
  )),
  aws: skill('AWS', 'devops', '#ffbd66', 'lab', c(
    'No laboratório AWS Academy, o CaféSerra usava instâncias EC2 separadas. Contribuí com testes para conferir qual ambiente respondia após cada entrega.',
    'CaféSerra used separate EC2 instances in the AWS Academy lab. I helped test which environment responded after each deployment.',
  )),
  typescript: skill('TypeScript', 'frontend', '#77b4ff', 'assisted', c(
    'Neste site, os tipos ligam tecnologias, projetos e traduções. O compilador aponta associações inválidas antes da publicação.',
    'Types connect tools, projects and translations on this site. The compiler flags invalid references before release.',
  )),
  javascript: skill('JavaScript', 'frontend', '#f7df59', 'coursework', c(
    'Nos exercícios de web, usei JavaScript para ler campos e atualizar a página. No HEMEC, a interface React consome a API de manutenção.',
    'I used JavaScript to read inputs and update pages in web exercises. In HEMEC the React interface calls the maintenance API.',
  )),
  springboot: skill('Spring Boot', 'backend', '#93df8b', 'coursework', c(
    'No ETEGAMES, o serviço de compra verifica a carteira antes de registrar o jogo. No HEMEC, a equipe usou Spring Boot na segunda versão da API.',
    'In ETEGAMES the purchase service checks the wallet before recording a game. Our team used Spring Boot for the second HEMEC API.',
  )),
  html5: skill('HTML5', 'frontend', '#ff916f', 'coursework', c(
    'Estruturei exercícios com páginas, links e formulários. O catálogo de Web Development Labs preserva os arquivos escritos em aula.',
    'I built pages, links and forms in class. The Web Development Labs catalog preserves the original exercise files.',
  )),
  css3: skill('CSS3', 'frontend', '#78acff', 'coursework', c(
    'Em Web Development Labs, experimentei composição, tipografia e espaçamento em páginas de aula. Aqui, o CSS também controla os temas.',
    'I explored layout, type and spacing in Web Development Labs. CSS also controls the two themes on this site.',
  )),
  git: skill('Git', 'devops', '#ff876d', 'team', c(
    'No CaféSerra, usamos as branches develop e main para separar o que ia para homologação e o que seguia para produção.',
    'In CaféSerra, we used the develop and main branches to separate staging from production deployments.',
  )),
  githubactions: skill('GitHub Actions', 'devops', '#83bcff', 'team', c(
    'Ajudei a automatizar testes do HEMEC e a entrega do CaféSerra. Nesse fluxo, a imagem aprovada nos testes segue para publicação.',
    'I helped automate HEMEC checks and CaféSerra delivery. The workflow publishes the same image that passed the tests.',
  )),
  fastapi: skill('FastAPI', 'backend', '#5cddc6', 'team', c(
    'Na primeira fase do HEMEC, a equipe criou rotas para equipamentos e chamados com FastAPI e persistência via SQLAlchemy.',
    'In the first phase of HEMEC, our team used FastAPI for equipment and request routes, with SQLAlchemy for persistence.',
  )),
  flask: skill('Flask', 'backend', '#c6cce6', 'study', c(
    'Estudo como uma aplicação Python separa rotas em módulos. O painel OFX é uma referência de leitura para entender os blueprints do Flask.',
    'I study how Python applications split routes into modules. The OFX dashboard is a code reading example for Flask blueprints.',
  )),
  excel: skill('Microsoft Excel', 'data', '#65db9d', 'coursework', c(
    'Utilizei o Excel durante a disciplina de Ciência de Dados para trabalhar com planilhas e interpretar informações em exercícios acadêmicos.',
    'I used Excel in my Data Science course to work with spreadsheets and interpret information in class exercises.',
  )),
  sql: skill('SQL', 'data', '#91d3ff', 'coursework', c(
    'No HEMEC, estudei como relacionar patrimônio, chamados e ordens de serviço para recuperar o histórico de manutenção.',
    'In HEMEC, I studied how to link assets, requests and work orders to retrieve maintenance history.',
  )),
  sqlite: skill('SQLite', 'data', '#72caff', 'team', c(
    'Na fase em Python do HEMEC, a equipe usou SQLite para guardar os registros localmente, em um arquivo.',
    'In the Python phase of HEMEC, the team used SQLite to keep records in a local file.',
  )),
  h2: skill('H2', 'data', '#96c4ff', 'coursework', c(
    'A demonstração do HEMEC usa um banco em memória. Ao reiniciar a API, a equipe pode repetir o fluxo com os mesmos dados de exemplo.',
    'The HEMEC demo uses an in-memory database. Restarting the API restores the sample data so the team can repeat the workflow.',
  )),
  jpa: skill('JPA', 'data', '#b9baff', 'coursework', c(
    'No ETEGAMES, o serviço de compra usa repositórios Java para consultar o saldo e persistir as mudanças na carteira e na biblioteca.',
    'In ETEGAMES, the purchase service uses Java repositories to check the balance and save wallet and library changes.',
  )),
  threejs: skill('Three.js', 'frontend', '#cbbeff', 'assisted', c(
    'Um único canvas viaja da capa para esta seção. Aqui, cada escolha muda a luz e a disposição dos fragmentos do cristal.',
    'A single canvas moves from the cover to this section. Each selection changes the lighting and arrangement of the crystal pieces.',
  )),
  gsap: skill('GSAP', 'frontend', '#adf580', 'assisted', c(
    'O ScrollTrigger acompanha a rolagem e revela títulos e imagens. As animações respeitam a pausa e a preferência por movimento reduzido.',
    'ScrollTrigger reveals headings and images as you scroll. Animations respect pause and reduced motion preferences.',
  )),
  vite: skill('Vite', 'devops', '#c19aff', 'assisted', c(
    'O Vite gera o código do navegador e o renderizador que prepara o HTML de cada rota deste portfólio.',
    'Vite builds the browser code and the renderer that prepares HTML for each route in this portfolio.',
  )),
  playwright: skill('Playwright', 'devops', '#9aeba5', 'assisted', c(
    'Os testes deste portfólio navegam por teclado, conferem filtros e simulam a perda do contexto WebGL no navegador.',
    'Tests for this site navigate by keyboard, check filters and simulate losing the WebGL context in the browser.',
  )),
  plc: skill(c('CLP', 'PLC'), 'automation', '#82d0ff', 'lab', c(
    'No RonaldoV4, programei a sequência da estação em Texto Estruturado. O controlador usa as leituras dos sensores para decidir a próxima ação.',
    'In RonaldoV4, I programmed the station sequence in Structured Text. The controller uses sensor readings to decide the next action.',
  )),
  rockwell: skill('Rockwell', 'automation', '#ffa0b0', 'lab', c(
    'Trabalhei com um controlador Rockwell no laboratório para coordenar sensores e atuadores durante a classificação de peças.',
    'I worked with a Rockwell controller in the lab to coordinate sensors and actuators while sorting parts.',
  )),
  st: skill('Structured Text (ST)', 'automation', '#87d8ff', 'lab', c(
    'Nas aulas de Automação Industrial do SENAI, usei Structured Text no RSLogix 5000 para programar um CLP Rockwell. No RonaldoV4, implementei e validei na estação física o sequenciamento, a temporização, a leitura de sensores, o controle de atuadores e a classificação de peças por material.',
    'In my Industrial Automation classes at SENAI, I used Structured Text in RSLogix 5000 to program a Rockwell PLC. For RonaldoV4, I implemented and tested sequencing, timing, sensor readings, actuator control and material sorting on a physical station.',
  )),
  nodered: skill('Node-RED', 'automation', '#ff97a0', 'team', c(
    'Tive contato com fluxos de integração no SMART 4.0. Minha participação na equipe foi pontual.',
    'SMART 4.0 introduced me to integration flows. I had a limited role on the team.',
  )),
  industrial: skill(c('Integração industrial', 'Industrial integration'), 'automation', '#8ebeff', 'lab', c(
    'No RonaldoV4, associei a leitura dos sensores ao acionamento que encaminha cada material para sua saída.',
    'In RonaldoV4, I linked sensor readings to the actuator sequence that routes each material to its destination.',
  )),
  canva: skill('Canva', 'creative', '#46deeb', 'study', c(
    'Utilizo o Canva em estudos de composição gráfica, tipografia, identidade visual e materiais de apresentação.',
    'I use Canva to study graphic composition, typography, visual identity and presentation materials.',
  )),
  drawing: skill(c('Ilustração tradicional', 'Traditional illustration'), 'creative', '#d5acff', 'personal', c(
    'Desenhei a coruja de quimono e faixa japonesa para minha mãe usar em atividades na educação infantil.',
    'I drew the owl in a kimono and Japanese headband for my mother to use in preschool activities.',
  )),
  digital: skill(c('Ilustração digital', 'Digital illustration'), 'creative', '#eea1f6', 'study', c(
    'Além do papel, exploro desenho digital em estudos pessoais. A ilustração provisória da capa deste site foi gerada por IA.',
    'Alongside drawing on paper, I explore digital illustration in personal studies. The temporary cover artwork on this site was AI-generated.',
  )),
  character: skill(c('Criação de personagens', 'Character design'), 'creative', '#ffa5dc', 'personal', c(
    'Criei a coruja Nocti para o AURA. O desenho precisava funcionar na carta, na tela e no protótipo. A modelagem 3D teve apoio de IA.',
    'I created Nocti the owl for AURA. The drawing had to work on a card, on screen and on the prototype. AI assisted the 3D modeling.',
  )),
  identity: skill(c('Identidade visual', 'Visual identity'), 'creative', '#bc9cff', 'personal', c(
    'Planejei a identidade visual do AURA, conectando as cartas físicas e as atividades digitais pela linguagem dos personagens.',
    'I planned AURA’s visual identity, using the characters to connect physical cards with digital activities.',
  )),
}

export type SkillId = keyof typeof skills
export const skillIds = Object.keys(skills) as SkillId[]
export const categoryIds = Object.keys(categories) as Category[]

// Ferramentas do projeto coletivo também aparecem no catálogo, sem alegar domínio individual.
const tool = (name: string, accent: string) => ({ name: c(name, name), accent })
export const technologies = {
  ...skills,
  native: tool('React Native', '#55dfff'),
  expo: tool('Expo', '#dcdfff'),
  node: tool('Node.js', '#95d17d'),
  express: tool('Express', '#c2c5de'),
  esp32: tool('ESP32', '#ff987d'),
  rfid: tool('RFID', '#bcbaff'),
  nginx: tool('Nginx', '#83e6a1'),
  hub: tool('Docker Hub', '#61bcff'),
  jupyter: tool('Jupyter', '#ffac71'),
  junit5: tool('JUnit 5', '#94dcac'),
}
export type TechnologyId = keyof typeof technologies
