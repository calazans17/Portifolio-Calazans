const projects = [
  {
    id: 'pimp', title: 'Pimp', type: 'personal',
    summary: 'Interface neural por voz em desenvolvimento, projetada para interpretar comandos, consultar informações e acionar funções.',
    stack: ['Godot 4', 'GDScript', 'Áudio'],
    details: [
      'Implementei uma máquina de estados, expressões animadas e um sistema de comportamento que leva em conta energia e curiosidade.',
      'Criei interações com objetos do quarto, persistência local de necessidades e captura e reprodução de áudio do microfone.',
      'A arquitetura proposta separa o cliente Godot de um Core responsável por interpretar intenções, consultar fontes conectadas e acionar funções conforme permissões. Essas integrações estão no roadmap.',
      'Validei o protótipo local com 72 verificações de lógica e integração no Godot.'
    ],
    url: 'https://github.com/calazans17/PIMP-RP', link: 'Ver no GitHub'
  },
  {
    id: 'meta', title: 'Meta Financeira', type: 'personal',
    summary: 'Aplicativo compartilhado para registrar aportes e acompanhar o progresso de uma meta financeira.',
    stack: ['Flutter', 'Dart', 'Supabase'],
    details: [
      'Desenvolvi a experiência em pixel art para registrar contribuições, ver o histórico e acompanhar o progresso por pessoa e da meta compartilhada.',
      'Usei Supabase para sincronizar aportes em tempo real e PostgreSQL com Row Level Security e PIN validado por hash.',
      'Armazenei os valores em centavos para preservar a precisão monetária.'
    ]
  },
  {
    id: 'inventario', title: 'Somos Inventário', type: 'personal',
    summary: 'Portal editorial de games e cultura pop com painel de redação e publicação automatizada.',
    stack: ['Astro', 'Supabase', 'GitHub Actions'],
    image: 'inventario.webp', alt: 'Capa de uma matéria sobre The Game Awards no Somos Inventário',
    details: [
      'Desenvolvi o portal e o painel de redação, da arquitetura ao deploy.',
      'Implementei gestão de matérias e validações editoriais para apoiar o atendimento às políticas do Google AdSense.',
      'Automatizei a publicação com GitHub Actions e GitHub Pages e configurei monitoramento de busca e audiência.'
    ],
    url: 'https://somosinventario.com.br/', link: 'Visitar portal'
  },
  {
    id: 'bi', title: 'BI da Rede Phoenix', type: 'work',
    summary: 'Integrações e pipelines de dados para a operação de uma rede de postos de combustível.',
    stack: ['Laravel', 'MySQL', 'ClickHouse', 'Docker'],
    details: [
      'Trabalho nos workers em PHP/Laravel, executados em Docker, que sincronizam a API do WebPosto com MySQL e ClickHouse, com rotinas dedicadas a caixa, vendas e Livro de Movimentação de Combustíveis (LMC).',
      'As cargas incrementais rodam a cada 10 minutos. Como a API não informa quando um registro foi alterado, também trabalhamos com reprocessamento diário e uma rotina separada para reconciliar registros excluídos.',
      'Adaptei as rotinas de integração com Trílogo e NF Mineira às particularidades de cada API. Também contribuí para a internacionalização do BI em inglês e espanhol, escrevo testes com PHPUnit e participo dos deploys via GitHub Actions.',
      'O projeto é interno. O gráfico do portfólio é uma ilustração com dados fictícios.'
    ]
  },
  {
    id: 'choulli', title: 'Choulli Cosméticos', type: 'work',
    summary: 'Loja digital de cosméticos artesanais com catálogo, páginas de produto e checkout.',
    stack: ['Shopify', 'E-commerce'],
    image: 'choulli-home.webp', alt: 'Página inicial da loja Choulli Cosméticos',
    details: [
      'A loja foi montada em Shopify para uma boutique de skincare e perfumaria artesanal. A página inicial apresenta a marca e leva o visitante às coleções e aos produtos.',
      'O fluxo de compra passa pelo catálogo, pelas fichas de produto e pelo carrinho, com pagamentos via Mercado Pago.'
    ],
    url: 'https://choullicosmeticos.com/', link: 'Visitar loja'
  },
  {
    id: 'tecshare', title: 'TecShare', type: 'work',
    summary: 'Site institucional desenvolvido em equipe durante minha experiência na Tecnol.',
    stack: ['Laravel', 'Vue.js', 'Tailwind CSS', 'Docker'],
    image: 'tecshare-home.webp', alt: 'Página inicial da TecShare com destaque para Tecnologia SDA',
    details: [
      'Participei do desenvolvimento do site institucional de ponta a ponta na Tecnol. Trabalhei com as rotas em Laravel e com a interface em Vue.js e Tailwind CSS, em ambiente Docker.',
      'Na Tecnol, meu fluxo de trabalho também incluía revisão de código, validação com QA e deploys em homologação e produção via GitHub Actions.'
    ],
    url: 'https://tecshare.com.br/', link: 'Visitar site'
  },
  {
    id: 'shopee', title: 'Robo-Shopee', type: 'personal',
    summary: 'Automação para buscar ofertas, gerar links de afiliado e distribuir posts pelo WhatsApp.',
    stack: ['Node.js', 'Express', 'GraphQL', 'PM2'],
    details: [
      'Integrei a API GraphQL de Afiliados da Shopee para coletar ofertas e gerar links rastreáveis.',
      'Desenvolvi um painel web para agendar envios via WhatsApp, com execução contínua gerenciada pelo PM2.'
    ],
    url: 'https://github.com/calazans17/Robo-Shopee', link: 'Ver no GitHub'
  },
  {
    id: 'tanques', title: 'Telemetria de combustível', type: 'work',
    summary: 'Leitura em tempo real do nível dos tanques de 32 postos para apoiar o setor de Compras.',
    stack: ['Go', 'C#', 'Veeder-Root'],
    details: [
      'Participei do desenvolvimento da solução em Go que lê, em tempo real, os níveis dos tanques de 32 postos por meio de medidores Veeder-Root. Compras usa esses dados para decidir a reposição e cruza estoque com vendas para identificar perdas.',
      'Também contribuí para um agente em C# instalado nas máquinas dos postos. Ele mapeia a rede local para localizar os medidores e coleta métricas das máquinas, como CPU e memória.',
      'O painel acompanha o volume, a capacidade, o espaço livre, a autonomia estimada e alertas de água por tanque.'
    ]
  }
];

function renderTankPreview() {
  const tanks = [
    { fuel: 'Gasolina', volume: '9.600', capacity: '16.000', level: 60, color: '#f4ae51' },
    { fuel: 'Etanol', volume: '6.800', capacity: '10.000', level: 68, color: '#6edac1' },
    { fuel: 'Diesel', volume: '4.000', capacity: '8.000', level: 50, color: '#a991ec' }
  ];
  return '<figure class="tank-preview"><figcaption><span>Nível dos tanques</span><span>Dados fictícios</span></figcaption>'
    + '<div class="tank-grid">' + tanks.map(tank =>
      '<div class="tank-reading"><strong>' + tank.fuel + '</strong>'
      + '<div class="tank-gauge" aria-hidden="true"><i style="--level:' + tank.level + '%;--fuel:' + tank.color + '"></i></div>'
      + '<span>' + tank.volume + ' L</span><small>de ' + tank.capacity + ' L</small></div>'
    ).join('') + '</div></figure>';
}
const illustrations = {
  pimp: '<img src="assets/pimpolho.png" alt="Sprite sorridente do Pimp" loading="lazy">',
  meta: '<div class="meta-avatars"><img src="assets/pedro-original.png" alt="" loading="lazy"><img src="assets/dupla-original.png" alt="" loading="lazy"></div><div class="meter" aria-hidden="true"><i></i></div><span class="art-label">ILUSTRAÇÃO</span>',
  shopee: '<span class="bot-art" aria-hidden="true">&gt;_</span>',
  bi: '<div class="dashboard" aria-hidden="true">BI / OPERAÇÕES<div class="bars"><i style="--bar:35%"></i><i style="--bar:54%"></i><i style="--bar:43%"></i><i style="--bar:77%"></i><i style="--bar:61%"></i><i style="--bar:89%"></i><i style="--bar:75%"></i></div></div><span class="art-label">DADOS FICTÍCIOS</span>',
  tanques: renderTankPreview(),
};

const grid = document.querySelector('#project-grid');
const caseDialog = document.querySelector('#case');
const caseContent = document.querySelector('#case-content');
const filters = [...document.querySelectorAll('[data-filter]')];
const tags = stack => '<ul class="tags">' + stack.map(tech => '<li>' + tech + '</li>').join('') + '</ul>';
const label = type => type === 'personal' ? 'Projeto autoral' : 'Projeto profissional';

grid.innerHTML = projects.map(project => {
  const art = project.image
    ? '<img class="cover" src="assets/' + project.image + '" alt="' + project.alt + '" loading="lazy">'
    : illustrations[project.id];
  return '<article class="card" data-type="' + project.type + '"><div class="art ' + project.id + '">' + art
    + '</div><div class="card-copy"><p class="category">' + label(project.type) + '</p><h3>' + project.title
    + '</h3><p class="summary">' + project.summary + '</p>' + tags(project.stack)
    + '<button type="button" class="details" data-project="' + project.id + '" aria-haspopup="dialog" aria-label="Detalhes de ' + project.title + '">Ver projeto ↗</button></div></article>';
}).join('');

function filterProjects(selected) {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.filter === selected)));
  let visible = 0;
  grid.querySelectorAll('.card').forEach(card => {
    card.hidden = selected !== 'all' && selected !== card.dataset.type;
    if (!card.hidden) visible++;
  });
  document.querySelector('#filter-status').textContent = visible + ' projetos exibidos.';
}

filters.forEach(filter => filter.addEventListener('click', () => filterProjects(filter.dataset.filter)));
grid.addEventListener('click', event => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger) return;
  const project = projects.find(item => item.id === trigger.dataset.project);
  caseContent.innerHTML = '<p class="category">' + label(project.type) + '</p><h2 id="case-title">' + project.title
    + '</h2><p>' + project.summary + '</p>' + tags(project.stack)
    + '<ul>' + project.details.map(detail => '<li>' + detail + '</li>').join('') + '</ul>'
    + (project.id === 'tanques' ? renderTankPreview() : '')
    + (project.url ? '<a class="button primary" href="' + project.url + '" target="_blank" rel="noopener noreferrer">' + project.link + ' ↗</a>' : '');
  caseDialog.showModal();
});

caseDialog.querySelector('.close').addEventListener('click', () => caseDialog.close());
caseDialog.addEventListener('click', event => {
  if (event.target === caseDialog) caseDialog.close();
});
document.querySelector('#year').textContent = new Date().getFullYear();

function drawLandscape() {
  const canvas = document.querySelector('#landscape');
  const ctx = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  let seed = 72641;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };

  const sky = ['#33233f', '#3c2749', '#4b3055', '#54365d', '#603b64', '#754665', '#935273', '#a95f77', '#bc6e7f'];
  sky.forEach((color, index) => rect(0, index * 15, w, 15, color));
  for (let i = 0; i < 108; i++) {
    const x = Math.floor(random() * w);
    const y = Math.floor(random() * 116);
    rect(x, y, i % 11 === 0 ? 2 : 1, 1, i % 5 ? '#a774a1' : '#ffd2ac');
    if (i % 11 === 0) rect(x + 1, y - 1, 1, 3, '#ffcaad');
  }
  for (let y = -27; y <= 27; y++) {
    const radius = Math.floor(Math.sqrt(27 * 27 - y * y));
    rect(207 - radius, 52 + y, radius * 2 + 1, 1, y < 6 ? '#ffd5a9' : y < 17 ? '#f9ba9b' : '#ef9e94');
  }
  for (const [x, y, length] of [[20,73,55],[145,69,35],[204,67,50],[225,72,48],[48,97,68],[160,99,80]]) {
    rect(x, y, length, 2, '#93617e');
    rect(x + 9, y + 2, length - 13, 1, '#bc7789');
  }
  function ridge(points, color) {
    let segment = 0;
    for (let x = 0; x < w; x++) {
      while (segment < points.length - 2 && x >= points[segment + 1][0]) segment++;
      const [a, start] = points[segment];
      const [b, end] = points[segment + 1];
      const y = Math.round(start + (end - start) * (x - a) / (b - a));
      rect(x, y, 1, h - y, color);
    }
  }
  ridge([[0,121],[27,100],[52,91],[69,110],[93,104],[119,125],[157,85],[176,76],[198,106],[210,101],[251,122],[275,95],[288,99]], '#62446c');
  ridge([[0,120],[31,109],[48,108],[72,132],[110,125],[142,113],[169,124],[188,120],[222,134],[255,115],[273,103],[288,106]], '#493752');
  ridge([[0,135],[20,125],[46,140],[82,133],[117,140],[140,136],[180,144],[200,134],[232,141],[266,127],[288,121]], '#382b43');
  for (let i = 0; i < 40; i++) {
    const x = Math.floor(random() * w), y = 130 + Math.floor(random() * 23);
    rect(x, y, 2, 1, i % 3 ? '#866175' : '#efad8d');
  }

  ridge([[0,153],[23,149],[54,151],[79,146],[116,147],[130,145],[194,145],[217,149],[248,148],[288,152]], '#251e32');
  rect(0, 163, w, 11, '#201a2c');
  for (let i = 0; i < 80; i++) {
    const x = Math.floor(random() * w), y = 153 + Math.floor(random() * 21);
    rect(x, y, 2 + Math.floor(random() * 8), 1, i % 5 ? '#382c44' : '#665168');
  }
  for (const [x, y, size] of [[14,150,23],[28,151,18],[266,151,25],[280,153,32],[251,152,14]]) {
    rect(x, y - size, 2, size, '#211a2a');
    for (let level = 4; level < size - 2; level += 4) {
      const span = Math.max(2, Math.floor(level * .35));
      rect(x - span, y - size + level, span * 2 + 2, 2, '#261d32');
      rect(x - span + 1, y - size + level - 1, span * 2, 1, '#46354d');
    }
  }
}
drawLandscape();