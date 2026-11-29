const projects = [
  {
    id: 'pimp', title: 'Pimp', type: 'personal',
    summary: 'Interface neural por voz em desenvolvimento, projetada para interpretar comandos, consultar informações e acionar funções.',
    stack: ['Godot 4', 'GDScript', 'Áudio'],
    sections: [
      ['Interação e estados', 'Implementei em Godot 4 e GDScript o ciclo de captura e reprodução de áudio e uma máquina de estados para o personagem. O protótipo diferencia a atividade do personagem da expressão visual e mantém a animação mesmo sem interação.'],
      ['Autonomia local', 'Separei a decisão de comportamento da execução visual. Energia e curiosidade influenciam a escolha de ações, como explorar o quarto, dormir na cama ou brincar. As necessidades são persistidas localmente em JSON.'],
      ['Arquitetura planejada', 'O cliente Godot cuida da interação. O Core previsto deve interpretar intenções, consultar fontes e acionar funções conforme permissões. O protótipo já valida comportamento e áudio local. A suíte Godot passou em 72 verificações.']
    ],
    url: 'https://github.com/calazans17/PIMP-RP', link: 'Ver no GitHub'
  },
  {
    id: 'meta', title: 'Meta Financeira', type: 'personal',
    summary: 'Aplicativo compartilhado para registrar aportes e acompanhar o progresso de uma meta financeira.',
    stack: ['Flutter', 'Dart', 'Supabase'],
    image: 'meta-financeira-demo.png', alt: 'Demonstração do Meta Financeira com painel de progresso e desafio dos depósitos, ambos com dados fictícios',
    sections: [
      ['Experiência compartilhada', 'Desenvolvi em Flutter uma interface em pixel art para duas pessoas registrarem aportes e acompanharem o histórico e o progresso individual e total.'],
      ['Sincronização', 'Usei Supabase para propagar alterações em tempo real e PostgreSQL para armazenar aportes em centavos, preservando a precisão dos valores.'],
      ['Controle de acesso', 'Implementei autenticação por PIN validado por hash e políticas de Row Level Security nas tabelas do Supabase.']
    ]
  },
  {
    id: 'inventario', title: 'Somos Inventário', type: 'personal',
    summary: 'Portal editorial de games e cultura pop com painel de redação e publicação automatizada.',
    stack: ['Astro', 'Supabase', 'GitHub Actions'],
    image: 'inventario.webp', alt: 'Capa de uma matéria sobre The Game Awards no Somos Inventário',
    sections: [
      ['Portal e painel editorial', 'Desenvolvi sozinho o site em Astro e o fluxo de redação, da arquitetura ao deploy. Usei Supabase para persistência em PostgreSQL, autenticação do painel e armazenamento das mídias.'],
      ['Qualidade editorial', 'Implementei criação, edição e exclusão de matérias, além de validação de tamanho mínimo, checagem de originalidade e alertas para a redatora.'],
      ['Portal em produção', 'O Somos Inventário está no ar, com publicação automatizada via GitHub Actions e GitHub Pages. O portal reúne destaques editoriais, matérias em alta e busca pelo acervo.'],
      ['Monitoramento de busca e audiência', 'Configurei SEO técnico e acompanho com a equipe os gráficos e dados do Google Search Console, como indexação, impressões e cliques na busca. No Google Analytics, monitoramos o tráfego, as páginas mais acessadas e o engajamento para entender como o público encontra e usa o portal.']
    ],
    url: 'https://somosinventario.com.br/', link: 'Visitar portal'
  },
  {
    id: 'bi', title: 'BI da Rede Phoenix', type: 'work',
    summary: 'Integrações e pipelines de dados para a operação de uma rede de postos de combustível.',
    stack: ['Laravel', 'MySQL', 'ClickHouse', 'Docker'],
    sections: [
      ['Pipeline de dados', 'Atuo nos workers PHP/Laravel executados em Docker que sincronizam o WebPosto com MySQL e ClickHouse. As rotinas são separadas por caixa, vendas e Livro de Movimentação de Combustíveis (LMC).'],
      ['Atualizações e reconciliação', 'As cargas incrementais rodam a cada 10 minutos. Como a API não fornece data de alteração por registro, o fluxo também inclui reprocessamento diário e reconciliação de exclusões.'],
      ['Integrações e manutenção', 'Adaptei as rotinas de Trílogo e NF Mineira às limitações de cada API. Contribuí para a internacionalização em inglês e espanhol, escrevo testes com PHPUnit e participo dos deploys via GitHub Actions.']
    ]
  },
  {
    id: 'choulli', title: 'Choulli Cosméticos', type: 'work',
    summary: 'Loja digital de cosméticos artesanais com catálogo, páginas de produto e checkout.',
    stack: ['Shopify', 'E-commerce'],
    image: 'choulli-home.webp', alt: 'Página inicial da loja Choulli Cosméticos',
    sections: [
      ['Integração com a API da Shopify', 'Implementei com a equipe a integração que consulta automaticamente os dados da loja na Shopify para alimentar a vitrine com informações de produtos gerenciadas na plataforma, reduzindo a necessidade de atualizar o catálogo manualmente.'],
      ['Vitrine e descoberta', 'A loja Shopify apresenta a marca, organiza o catálogo por coleção e leva o visitante da vitrine à ficha de produto.'],
      ['Fluxo de compra', 'As páginas de produto conectam o catálogo ao carrinho, e o checkout usa Mercado Pago. A captura mostra a página inicial pública.']
    ],
    url: 'https://choullicosmeticos.com/', link: 'Visitar loja'
  },
  {
    id: 'tecshare', title: 'TecShare', type: 'work',
    summary: 'Site institucional desenvolvido em equipe durante minha experiência na Tecnol.',
    stack: ['Laravel', 'Vue.js', 'Tailwind CSS', 'Docker'],
    image: 'tecshare-home.webp', alt: 'Página inicial da TecShare com destaque para Tecnologia SDA',
    sections: [
      ['Minha contribuição', 'Participei do desenvolvimento do site institucional na Tecnol, trabalhando nas rotas em Laravel e na interface em Vue.js e Tailwind CSS, em ambiente Docker.'],
      ['Acessibilidade na interface', 'O site oferece modo de alto contraste e controles para aumentar ou restaurar o tamanho do texto. O widget VLibras permite acessar conteúdo em Língua Brasileira de Sinais (Libras) por meio de um avatar.'],
      ['Experiência pública', 'A página inicial apresenta a Tecnologia SDA e encaminha o visitante para informações institucionais e páginas de produto. A ficha usa uma captura da página pública.'],
      ['Fluxo de entrega', 'Na Tecnol, participei de revisão de código, validação com QA e deploys em homologação e produção via GitHub Actions.']
    ],
    url: 'https://tecshare.com.br/', link: 'Visitar site'
  },
  {
    id: 'shopee', title: 'Robo-Shopee', type: 'personal',
    summary: 'Automação para buscar ofertas, gerar links de afiliado e distribuir posts pelo WhatsApp.',
    stack: ['Node.js', 'Express', 'GraphQL', 'Baileys', 'node-cron', 'PM2'],
    sections: [
      ['Cliente da API de Afiliados', 'Implementei o cliente GraphQL em Node.js com requisições assinadas em SHA-256. A consulta busca ofertas de produtos, permite filtrar por palavra-chave e obtém links de afiliado rastreáveis.'],
      ['Painel de revisão', 'Criei uma API REST em Express e uma interface em HTML, CSS e JavaScript para buscar ofertas, editar legendas, escolher quais itens serão publicados e enviar a seleção em lote.'],
      ['Agendamento e mensagens', 'Usei node-cron para agendar publicações no fuso America/Sao_Paulo. O bot formata o preço em reais e monta a mensagem com imagem, legenda e link. O envio ao grupo de WhatsApp usa Baileys.'],
      ['Operação e validação', 'Configurei reconexão automática da sessão do WhatsApp sem duplicar o agendamento, logging com Pino e gerenciamento do processo com PM2. O modo de teste permite revisar as mensagens antes de enviá-las.']
    ],
    url: 'https://github.com/calazans17/Robo-Shopee', link: 'Ver no GitHub'
  },
  {
    id: 'tanques', title: 'Telemetria de combustível', type: 'work',
    summary: 'Leitura em tempo real do nível dos tanques de 32 postos para apoiar o setor de Compras.',
    stack: ['Go', 'C#', 'Veeder-Root'],
    sections: [
      ['Leitura em campo', 'Participei da implementação em Go que lê em tempo real os níveis de combustível dos tanques de 32 postos, usando medidores Veeder-Root.'],
      ['Descoberta de equipamentos', 'Contribuí para um agente em C# instalado nas máquinas dos postos. O agente mapeia a rede local para localizar medidores e coleta métricas de CPU e memória.'],
      ['Apoio à operação', 'Compras usa a leitura para definir reposição e cruzar estoque com vendas. O painel acompanha volume, capacidade, espaço livre, autonomia estimada e alertas de água. A visualização do portfólio usa dados fictícios.']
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

function renderArt(project) {
  const art = project.image
    ? '<img class="cover" src="assets/' + project.image + '" alt="' + project.alt + '" loading="lazy">'
    : illustrations[project.id];
  return '<div class="art ' + project.id + '">' + art + '</div>';
}
grid.innerHTML = projects.map(project => {
  return '<article class="card" data-type="' + project.type + '">' + renderArt(project)
    + '<div class="card-copy"><p class="category">' + label(project.type) + '</p><h3>' + project.title
    + '</h3><p class="summary">' + project.summary + '</p>' + tags(project.stack)
    + '<button type="button" class="details" data-project="' + project.id + '" aria-haspopup="dialog" aria-label="Detalhes de ' + project.title + '">Ver projeto ↗</button></div></article>';
}).join('');

function renderScreenshots(screenshots, galleryClass, label) {
  return '<div class="' + galleryClass + '" aria-label="' + label + '">' + screenshots.map(([file, caption]) =>
    '<figure><a href="assets/' + file + '" target="_blank" rel="noopener noreferrer" aria-label="Ampliar: ' + caption + '">'
    + '<img src="assets/' + file + '" alt="' + caption + '"></a><figcaption>' + caption + '</figcaption></figure>'
  ).join('') + '</div>';
}
function renderCaseVisual(project) {
  if (project.id === 'tecshare') {
    return renderScreenshots([
      ['tecshare-contraste.png', 'Modo de alto contraste e controles de tamanho do texto'],
      ['tecshare-vlibras.png', 'Widget VLibras com avatar de tradução']
    ], 'tecshare-gallery', 'Recursos de acessibilidade da TecShare');
  }
  if (project.id === 'shopee') {
    return '<ol class="shopee-flow" aria-label="Fluxo da automação"><li>API Shopee</li><li>Seleção e formatação</li><li>Envio no WhatsApp</li></ol>';
  }
  if (project.id === 'choulli') {
    return renderScreenshots([
      ['choulli-vitrine.png', 'Vitrine de produtos'],
      ['choulli-ritual.png', 'Seção Ritual Choulli'],
      ['choulli-colecao.png', 'Chamada para a coleção e rodapé']
    ], 'choulli-gallery', 'Telas da loja Choulli');
  }
  if (project.id === 'inventario') {
    const screenshots = [
      ['inventario-home.jpg', 'Página inicial e destaque editorial'],
      ['inventario-em-alta.jpg', 'Ranking de matérias em alta'],
      ['inventario-busca.jpg', 'Busca de matérias no acervo']
    ];
    return renderScreenshots(screenshots, 'inventory-gallery', 'Telas do portal no celular');
  }
  if (project.id === 'pimp') {
    const expressions = [['pimpolho.png', 'Feliz'], ['pimp-focused.png', 'Focado'], ['pimp-sleepy.png', 'Sonolento']];
    return '<div class="pimp-gallery" aria-label="Expressões do personagem">' + expressions.map(([name, label]) =>
      '<figure><img src="assets/' + name + '" alt=""><figcaption>' + label + '</figcaption></figure>'
    ).join('') + '</div>';
  }
  return renderArt(project);
}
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
    + renderCaseVisual(project)
    + '<div class="case-sections">' + project.sections.map(([heading, body]) =>
      '<section><h3>' + heading + '</h3><p>' + body + '</p></section>'
    ).join('') + '</div>'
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