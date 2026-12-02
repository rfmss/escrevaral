/* Galeria Literária: curva engajante a partir de 5 min, 15 lugares, data de nascimento do desbloqueio e mesclagem .scrvrl. ES5 estrito. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var E = root.Escr;

  var STORAGE_KEY = 'escrevaral.galeria.v1';
  var IDLE_LIMIT_MS = 60000; /* 60 s sem atividade real pausa o relógio (não conta aba largada aberta) */
  var SAVE_EVERY_SEC = 15;

  /* Curva engajante: 5 min, 1h, 2h, 4h, 7h, 10h, 15h, 20h, 28h, 38h, 50h, 65h, 85h, 110h, 150h */
  var PLACES = [
    {
      id: 'museu-lingua-portuguesa',
      order: 1,
      roman: 'I',
      targetSeconds: 5 * 60,
      name: 'Museu da Língua Portuguesa',
      subtitle: 'Estação da Luz',
      city: 'São Paulo, SP',
      year: '1901',
      ready: true,
      facts: [
        {
          label: 'Portal de 1901',
          text: 'Projetada pelo britânico Charles Henry Driver para a São Paulo Railway, a Estação da Luz recebeu por décadas viajantes, imigrantes e livros vindos do porto de Santos.'
        },
        {
          label: 'Primeira casa-museu do idioma',
          text: 'Inaugurado em 2006 (intervenção de Paulo e Pedro Mendes da Rocha), foi o primeiro museu do mundo dedicado à língua portuguesa e às suas raízes indígenas, africanas e lusitanas.'
        },
        {
          label: 'Renascida em 2021',
          text: 'Após o incêndio de dezembro de 2015, o edifício foi restaurado com rigor e reaberto em 2021, devolvendo ao Brasil a torre do relógio, as mansardas e o terraço para o Parque da Luz.'
        }
      ]
    },
    {
      id: 'casa-cora-coralina',
      order: 2,
      roman: 'II',
      targetSeconds: 1 * 3600,
      name: 'Casa Velha da Ponte',
      subtitle: 'Museu Casa de Cora Coralina',
      city: 'Cidade de Goiás, GO',
      year: 'Séc. XVIII',
      ready: false,
      facts: [
        {
          label: 'Sobre o Rio Vermelho',
          text: 'Construída no século XVIII junto à ponte sobre o Rio Vermelho, foi o lar onde Ana Lins dos Guimarães Peixoto Bretas viveu, fez doces cristalizados e escreveu seus poemas.'
        },
        {
          label: 'Estreia aos 75 anos',
          text: 'Foi desta casa caiada de branco que Cora publicou seu primeiro livro, Poemas dos Becos de Goiás e Estórias Mais (1965), provando que nunca é tarde para nascer como escritora.'
        },
        {
          label: 'Poesia do cotidiano',
          text: 'Os tachos de cobre, o quintal de jabuticabeiras e o som da água sob a ponte moldaram uma das vozes mais queridas e acessíveis da poesia brasileira.'
        }
      ]
    },
    {
      id: 'sobrado-clarice',
      order: 3,
      roman: 'III',
      targetSeconds: 2 * 3600,
      name: 'Sobrado de Clarice Lispector',
      subtitle: 'Praça Maciel Pinheiro',
      city: 'Recife, PE',
      year: 'Séc. XIX',
      ready: false,
      facts: [
        {
          label: 'Infância no Recife',
          text: 'No sobrado amarelo da Praça Maciel Pinheiro, na Boa Vista, Clarice passou parte decisiva da infância entre 1925 e 1935, aprendendo a ler o mundo e o silêncio.'
        },
        {
          label: 'Onde nasceu o desejo de escrever',
          text: 'Ali a menina criava pequenas histórias e as enviava ao suplemento infantil do Diário de Pernambuco — recusadas por “não terem enredo”, já anunciando sua marca literária.'
        },
        {
          label: 'Memória em crônica',
          text: 'O sobrado, os banhos de mar em Olinda e a praça em frente retornaram décadas depois em Felicidade Clandestina e em suas crônicas de maturidade.'
        }
      ]
    },
    {
      id: 'real-gabinete',
      order: 4,
      roman: 'IV',
      targetSeconds: 4 * 3600,
      name: 'Real Gabinete Português de Leitura',
      subtitle: 'Rua Luís de Camões',
      city: 'Rio de Janeiro, RJ',
      year: '1887',
      ready: false,
      facts: [
        {
          label: 'Catedral dos livros',
          text: 'Fundado em 1837 e instalado no edifício neomanuelino inaugurado em 1887, guarda mais de 350 mil volumes — o maior acervo de obras portuguesas fora de Portugal.'
        },
        {
          label: 'Berço da Academia Brasileira de Letras',
          text: 'Antes de ter sede própria, a Academia Brasileira de Letras realizou aqui, sob a presidência de Machado de Assis, suas primeiras sessões solenes.'
        },
        {
          label: 'Luz sobre as estantes',
          text: 'A claraboia de ferro e vidro sobre o salão de três andares de madeira entalhada fez do prédio um dos espaços de leitura mais celebrados do mundo.'
        }
      ]
    },
    {
      id: 'casa-rio-vermelho',
      order: 5,
      roman: 'V',
      targetSeconds: 7 * 3600,
      name: 'Casa do Rio Vermelho',
      subtitle: 'Jorge Amado e Zélia Gattai',
      city: 'Salvador, BA',
      year: '1963',
      ready: false,
      facts: [
        {
          label: 'A casa de portas abertas',
          text: 'Comprada com os direitos de Gabriela, Cravo e Canela, tornou-se em 1963 o lar de Jorge Amado e Zélia Gattai e ponto de encontro de artistas do Brasil e do mundo.'
        },
        {
          label: 'Oficina de grandes romances',
          text: 'Nos escritórios voltados para o jardim tropical nasceram Dona Flor e Seus Dois Maridos, Tenda dos Milagres, Tieta do Agreste e as memórias de Zélia.'
        },
        {
          label: 'Jardim de memória',
          text: 'Sob a mangueira do quintal descansam as cinzas do casal, cercadas por azulejos de Carybé e peças que misturam literatura, fé e cultura popular baiana.'
        }
      ]
    },
    {
      id: 'casa-mario-andrade',
      order: 6,
      roman: 'VI',
      targetSeconds: 10 * 3600,
      name: 'Casa de Mário de Andrade',
      subtitle: 'Rua Lopes Chaves, 546',
      city: 'São Paulo, SP',
      year: '1921',
      ready: false,
      facts: [
        {
          label: 'Quartel-general do Modernismo',
          text: 'Mário mudou-se para a Barra Funda em 1921, às vésperas da Semana de Arte Moderna de 1922, e viveu ali até sua morte em 1945.'
        },
        {
          label: 'Fábrica de cartas e obras',
          text: 'No sobradinho de fachada discreta escreveu Pauliceia Desvairada, Amar, Verbo Intransitivo, parte de Macunaíma e milhares de cartas orientando jovens escritores pelo país.'
        },
        {
          label: 'Estudo da fala brasileira',
          text: 'Entre partituras, discos e fichários de pesquisa folclórica, Mário trabalhou para aproximar a língua literária da fala viva do Brasil.'
        }
      ]
    },
    {
      id: 'casa-guimaraes-rosa',
      order: 7,
      roman: 'VII',
      targetSeconds: 15 * 3600,
      name: 'Museu Casa Guimarães Rosa',
      subtitle: 'Antiga venda da esquina',
      city: 'Cordisburgo, MG',
      year: 'Séc. XX',
      ready: false,
      facts: [
        {
          label: 'Onde nasceu o sertão-mundo',
          text: 'Nesta casa de esquina no interior de Minas nasceu João Guimarães Rosa em 1908; no térreo funcionava a venda do pai, onde o menino ouvia causos de vaqueiros e tropeiros.'
        },
        {
          label: 'Cadernetas de campo',
          text: 'Anos mais tarde, Rosa voltou à região para cavalgar pelos gerais anotando nomes de bichos, plantas e giros sintáticos que floresceriam em Grande Sertão: Veredas.'
        },
        {
          label: 'Invenção da língua',
          text: 'O lugar lembra que a língua portuguesa pode ser reinventada sem perder o chão — unindo erudição, oralidade mineira e música.'
        }
      ]
    },
    {
      id: 'biblioteca-nacional',
      order: 8,
      roman: 'VIII',
      targetSeconds: 20 * 3600,
      name: 'Biblioteca Nacional do Brasil',
      subtitle: 'Avenida Rio Branco',
      city: 'Rio de Janeiro, RJ',
      year: '1910',
      ready: false,
      facts: [
        {
          label: 'Maior acervo da América Latina',
          text: 'Nascida dos cerca de 60 mil itens trazidos pela Família Real em 1808, ocupa desde 1910 o palácio eclético da Cinelândia e reúne hoje milhões de obras.'
        },
        {
          label: 'Guardiã do Depósito Legal',
          text: 'Por lei, exemplares de obras publicadas no país integram sua coleção, preservando a memória editorial e tipográfica brasileira geração após geração.'
        },
        {
          label: 'Registro autoral histórico',
          text: 'Seu Escritório de Direitos Autorais é referência nacional para o registro de obras literárias — horizonte institucional que dialoga com a honestidade do Cartório do Escrevaral.'
        }
      ]
    },
    {
      id: 'pedra-moreninha',
      order: 9,
      roman: 'IX',
      targetSeconds: 28 * 3600,
      name: 'Mirante da Moreninha',
      subtitle: 'Ilha de Paquetá',
      city: 'Rio de Janeiro, RJ',
      year: '1844',
      ready: false,
      facts: [
        {
          label: 'Cenário do primeiro best-seller brasileiro',
          text: 'Publicado em 1844 por Joaquim Manuel de Macedo, A Moreninha ambientou na Ilha de Paquetá a paixão juvenil que inaugurou o romance urbano brasileiro.'
        },
        {
          label: 'A gruta e a pedra',
          text: 'O mirante sobre as pedras voltadas para a Baía de Guanabara eternizou a geografia romântica do livro no imaginário de leitores e adaptações.'
        },
        {
          label: 'O livro que formou público',
          text: 'Com linguagem leve e diálogos vivos, a obra provou no século XIX que havia um público brasileiro ávido por histórias passadas em sua própria paisagem.'
        }
      ]
    },
    {
      id: 'casa-graciliano',
      order: 10,
      roman: 'X',
      targetSeconds: 38 * 3600,
      name: 'Casa de Graciliano Ramos',
      subtitle: 'Museu Casa Graciliano Ramos',
      city: 'Palmeira dos Índios, AL',
      year: '1910',
      ready: false,
      facts: [
        {
          label: 'Onde escreveu Caetés e São Bernardo',
          text: 'Nesta casa de fachada serena no Agreste alagoano, Graciliano viveu de 1910 a 1930, conciliando o balcão da loja, a prefeitura e o ofício rigoroso da escrita.'
        },
        {
          label: 'Relatórios que viraram literatura',
          text: 'Foi dali que redigiu seus célebres relatórios de prefeito ao governador — tão secos, precisos e irônicos que chamaram a atenção do editor Augusto Frederico Schmidt no Rio.'
        },
        {
          label: 'Economia de palavras',
          text: 'A mesa de trabalho conservada na casa simboliza o lema de Graciliano: cortar o excesso até que cada palavra pese exatamente o que deve pesar.'
        }
      ]
    },
    {
      id: 'casa-jose-alencar',
      order: 11,
      roman: 'XI',
      targetSeconds: 50 * 3600,
      name: 'Casa de José de Alencar',
      subtitle: 'Sítio Alagadiço Novo',
      city: 'Fortaleza, CE',
      year: 'Séc. XIX',
      ready: false,
      facts: [
        {
          label: 'Berço de Iracema',
          text: 'Na pequena casa-grande de alpendre sombreado em Messejana nasceu, em 1829, o autor que desenhou um projeto literário para contar o Brasil em todas as suas regiões.'
        },
        {
          label: 'Defesa da língua brasileira',
          text: 'Alencar enfrentou críticas puristas ao defender que o português falado e escrito no Brasil tinha ritmo, vocabulário e cadência próprios.'
        },
        {
          label: 'Engenho e memória',
          text: 'Ao lado da casa, as ruínas do antigo engenho a vapor lembram a paisagem cearense evocada em suas páginas de Como e Por Que Sou Romancista.'
        }
      ]
    },
    {
      id: 'petit-trianon-abl',
      order: 12,
      roman: 'XII',
      targetSeconds: 65 * 3600,
      name: 'Petit Trianon',
      subtitle: 'Academia Brasileira de Letras',
      city: 'Rio de Janeiro, RJ',
      year: '1923',
      ready: false,
      facts: [
        {
          label: 'A Casa de Machado de Assis',
          text: 'Doado pelo governo francês em 1923 (réplica do pavilhão de Versalhes construída para o Centenário da Independência), abriga a Academia fundada em 1897 por Machado e 39 pares.'
        },
        {
          label: 'Quarenta cadeiras da língua',
          text: 'Entre seus salões neoclássicos passaram vozes decisivas das letras nacionais — de Euclides da Cunha e Rachel de Queiroz a Guimarães Rosa, Lygia Fagundes Telles e Ailton Krenak.'
        },
        {
          label: 'Vocabulário e permanência',
          text: 'Sede do Vocabulário Ortográfico da Língua Portuguesa (VOLP), simboliza a continuidade histórica entre tradição, dicionário e renovação literária.'
        }
      ]
    },
    {
      id: 'casa-erico-verissimo',
      order: 13,
      roman: 'XIII',
      targetSeconds: 85 * 3600,
      name: 'Casa de Érico Veríssimo',
      subtitle: 'Museu Fundação Érico Veríssimo',
      city: 'Cruz Alta, RS',
      year: '1883',
      ready: false,
      facts: [
        {
          label: 'Semente de Santa Fé',
          text: 'No casarão de esquina em Cruz Alta nasceu Érico Veríssimo em 1905; as histórias de fronteira ouvidas ali inspiraram a cidade ficcional de Santa Fé em O Tempo e o Vento.'
        },
        {
          label: 'Contador de sagas',
          text: 'Érico aproximou o romance brasileiro do grande público com personagens memoráveis como Ana Terra, Capitão Rodrigo e o olhar humano de Olhai os Lírios do Campo.'
        },
        {
          label: 'Literatura e ofício editorial',
          text: 'Além de romancista, atuou como editor e tradutor na Livraria do Globo, ajudando a formar gerações inteiras de leitores no Sul e no Brasil.'
        }
      ]
    },
    {
      id: 'teatro-amazonas',
      order: 14,
      roman: 'XIV',
      targetSeconds: 110 * 3600,
      name: 'Teatro Amazonas',
      subtitle: 'Largo de São Sebastião',
      city: 'Manaus, AM',
      year: '1896',
      ready: false,
      facts: [
        {
          label: 'Palco no coração da floresta',
          text: 'Inaugurado em 1896 com sua célebre cúpula revestida por 36 mil peças cerâmicas nas cores do Brasil, tornou-se o maior ícone arquitetônico da Amazônia.'
        },
        {
          label: 'Literatura da Amazônia',
          text: 'Seu entorno inspirou e acolheu narrativas de autores amazônicos como Milton Hatoum, Márcio Souza e Thiago de Mello, cruzando memória urbana, rio e floresta.'
        },
        {
          label: 'Encontro de artes da palavra',
          text: 'Do teatro clássico à ópera e às leituras dramáticas, lembra que a literatura brasileira também nasce para ser dita em voz alta.'
        }
      ]
    },
    {
      id: 'casa-castro-alves',
      order: 15,
      roman: 'XV',
      targetSeconds: 150 * 3600,
      name: 'Parque Castro Alves',
      subtitle: 'Fazenda Cabaceiras',
      city: 'Cabaceiras do Paraguaçu, BA',
      year: 'Séc. XIX',
      ready: false,
      facts: [
        {
          label: 'Onde nasceu o Poeta dos Escravos',
          text: 'No casarão sertanejo às margens do Paraguaçu nasceu Antônio Frederico de Castro Alves em 1847 — uma das vozes mais corajosas do século XIX brasileiro.'
        },
        {
          label: 'Poesia como consciência',
          text: 'Com versos de força arrebatadora em O Navio Negreiro e Espumas Flutuantes, Castro Alves colocou a poesia diretamente a serviço da liberdade e da dignidade humana.'
        },
        {
          label: 'Marco final da jornada',
          text: 'Alcançar 150 horas de oficina é celebrar uma obra inteira amadurecida com persistência, autonomia e voz própria no Escrevaral.'
        }
      ]
    }
  ];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function emptyState() {
    return {
      version: 2,
      activeSeconds: 0,
      unlocked: {},
      opened: {},
      lastSeenCount: 0,
      updatedAt: new Date().toISOString()
    };
  }

  function sanitizeState(raw) {
    var base = emptyState();
    if (!raw || typeof raw !== 'object') { return base; }
    var sec = Number(raw.activeSeconds);
    if (!isNaN(sec) && sec >= 0 && sec < 360000000) {
      base.activeSeconds = Math.floor(sec);
    }
    var un = {}, op = {}, i, p, nowIso = new Date().toISOString();
    for (i = 0; i < PLACES.length; i += 1) {
      p = PLACES[i];
      if (raw.unlocked && typeof raw.unlocked[p.id] === 'string') {
        un[p.id] = raw.unlocked[p.id];
      }
      if (base.activeSeconds >= p.targetSeconds && !un[p.id]) {
        un[p.id] = nowIso;
      }
      if (raw.opened && typeof raw.opened[p.id] === 'string' && un[p.id]) {
        op[p.id] = raw.opened[p.id];
      }
    }
    base.unlocked = un;
    base.opened = op;
    var seen = Number(raw.lastSeenCount);
    base.lastSeenCount = (!isNaN(seen) && seen >= 0) ? Math.floor(seen) : Object.keys(un).length;
    if (typeof raw.updatedAt === 'string') { base.updatedAt = raw.updatedAt; }
    return base;
  }

  function parseRaw(str) {
    if (!str || typeof str !== 'string') { return null; }
    try { return JSON.parse(str); } catch (e) { return null; }
  }

  function mergeSerialized(localStr, incomingStr) {
    var a = sanitizeState(parseRaw(localStr));
    var b = sanitizeState(parseRaw(incomingStr));
    var out = {
      version: 2,
      activeSeconds: Math.max(a.activeSeconds, b.activeSeconds),
      unlocked: {},
      opened: {},
      lastSeenCount: Math.max(a.lastSeenCount, b.lastSeenCount),
      updatedAt: new Date().toISOString()
    };
    var i, id;
    for (i = 0; i < PLACES.length; i += 1) {
      id = PLACES[i].id;
      if (a.unlocked[id] && b.unlocked[id]) {
        out.unlocked[id] = a.unlocked[id] < b.unlocked[id] ? a.unlocked[id] : b.unlocked[id];
      } else if (a.unlocked[id]) {
        out.unlocked[id] = a.unlocked[id];
      } else if (b.unlocked[id]) {
        out.unlocked[id] = b.unlocked[id];
      } else if (out.activeSeconds >= PLACES[i].targetSeconds) {
        out.unlocked[id] = out.updatedAt;
      }
      if (out.unlocked[id]) {
        if (a.opened[id] && b.opened[id]) {
          out.opened[id] = a.opened[id] < b.opened[id] ? a.opened[id] : b.opened[id];
        } else if (a.opened[id]) {
          out.opened[id] = a.opened[id];
        } else if (b.opened[id]) {
          out.opened[id] = b.opened[id];
        }
      }
    }
    return JSON.stringify(out);
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    if (h === 0) {
      if (m === 0) { return s > 0 ? (s + ' s') : '0 min'; }
      return m + ' min';
    }
    return m ? (h + 'h ' + m + 'min') : (h + 'h');
  }

  function formatBirthDate(iso) {
    if (!iso || typeof iso !== 'string') { return ''; }
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return ''; }
    var dd = d.getDate();
    var mm = d.getMonth() + 1;
    var yyyy = d.getFullYear();
    return (dd < 10 ? '0' : '') + dd + '/' + (mm < 10 ? '0' : '') + mm + '/' + yyyy;
  }

  function createTracker(storage, onChange) {
    var state = sanitizeState(parseRaw(storage ? storage.getItem(STORAGE_KEY) : null));
    var lastActivity = 0;
    var windowFocused = (typeof document !== 'undefined' && document.hasFocus) ? document.hasFocus() : true;
    var unsavedSec = 0;
    var timer = null;
    var listeners = [];

    if (typeof onChange === 'function') { listeners.push(onChange); }

    function notify() {
      var snap = getSnapshot();
      for (var i = 0; i < listeners.length; i += 1) {
        try { listeners[i](snap); } catch (ignore) {}
      }
    }

    function save() {
      state.updatedAt = new Date().toISOString();
      if (storage && storage.setItem) {
        try { storage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (ignore) {}
      }
    }

    function syncUnlocks() {
      var changed = false, i, p, nowIso = new Date().toISOString();
      for (i = 0; i < PLACES.length; i += 1) {
        p = PLACES[i];
        if (!state.unlocked[p.id] && state.activeSeconds >= p.targetSeconds) {
          state.unlocked[p.id] = nowIso;
          changed = true;
        }
      }
      return changed;
    }

    function getSnapshot() {
      syncUnlocks();
      var count = 0, nextPlace = null, prevTarget = 0, i, p, isUn, unopenedCount = 0;
      for (i = 0; i < PLACES.length; i += 1) {
        p = PLACES[i];
        isUn = !!state.unlocked[p.id];
        if (isUn) {
          count += 1;
          prevTarget = p.targetSeconds;
          if (!state.opened[p.id]) { unopenedCount += 1; }
        } else if (!nextPlace) {
          nextPlace = p;
        }
      }
      var nextRem = nextPlace ? Math.max(0, nextPlace.targetSeconds - state.activeSeconds) : 0;
      var stepSpan = nextPlace ? Math.max(1, nextPlace.targetSeconds - prevTarget) : 1;
      var stepDone = nextPlace ? Math.max(0, state.activeSeconds - prevTarget) : stepSpan;
      var stepPct = Math.min(100, Math.round((stepDone / stepSpan) * 100));
      return {
        activeSeconds: state.activeSeconds,
        formattedTime: formatDuration(state.activeSeconds),
        unlockedCount: count,
        unopenedCount: unopenedCount,
        totalCount: PLACES.length,
        hasNew: unopenedCount > 0 || count > (state.lastSeenCount || 0),
        unlocked: clone(state.unlocked),
        opened: clone(state.opened),
        nextOrder: nextPlace ? nextPlace.order : null,
        nextTargetSeconds: nextPlace ? nextPlace.targetSeconds : null,
        nextRemainingSeconds: nextRem,
        stepPercent: stepPct
      };
    }

    function touch() { lastActivity = new Date().getTime(); }

    function tickOneSecond() {
      if (typeof document !== 'undefined' && document.hidden) { return; }
      if (!windowFocused || !lastActivity) { return; }
      var now = new Date().getTime();
      if (now - lastActivity > IDLE_LIMIT_MS) { return; }
      state.activeSeconds += 1;
      unsavedSec += 1;
      var unlockedNew = syncUnlocks();
      if (unlockedNew || unsavedSec >= SAVE_EVERY_SEC) {
        unsavedSec = 0;
        save();
        notify();
      }
    }

    function start() {
      if (timer || typeof window === 'undefined') { return; }
      save();
      var evs = ['keydown', 'mousedown', 'pointerdown', 'touchstart', 'input', 'wheel', 'scroll'];
      window.addEventListener('focus', function () { windowFocused = true; }, false);
      window.addEventListener('blur', function () { windowFocused = false; save(); }, false);
      var i;
      for (i = 0; i < evs.length; i += 1) { window.addEventListener(evs[i], touch, true); }
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) { save(); } else { touch(); }
        }, false);
      }
      window.addEventListener('pagehide', save, false);
      timer = window.setInterval(tickOneSecond, 1000);
    }

    function markSeen() {
      var snap = getSnapshot();
      if (state.lastSeenCount !== snap.unlockedCount) {
        state.lastSeenCount = snap.unlockedCount;
        save();
        notify();
      }
    }

    function markOpened(placeId) {
      if (!state.unlocked[placeId]) { return getSnapshot(); }
      if (!state.opened[placeId]) {
        state.opened[placeId] = new Date().toISOString();
        save();
        notify();
      }
      return getSnapshot();
    }

    function addSeconds(delta) {
      var d = Math.floor(Number(delta) || 0);
      if (d <= 0) { return getSnapshot(); }
      state.activeSeconds += d;
      syncUnlocks();
      save();
      notify();
      return getSnapshot();
    }

    function reload() {
      state = sanitizeState(parseRaw(storage ? storage.getItem(STORAGE_KEY) : null));
      syncUnlocks();
      notify();
      return getSnapshot();
    }

    function subscribe(fn) {
      if (typeof fn === 'function') { listeners.push(fn); }
    }

    return {
      start: start,
      save: save,
      touch: touch,
      reload: reload,
      markSeen: markSeen,
      markOpened: markOpened,
      addSeconds: addSeconds,
      subscribe: subscribe,
      getSnapshot: getSnapshot
    };
  }

  E.galeriaData = {
    STORAGE_KEY: STORAGE_KEY,
    PLACES: PLACES,
    sanitizeState: sanitizeState,
    mergeSerialized: mergeSerialized,
    formatDuration: formatDuration,
    formatBirthDate: formatBirthDate,
    createTracker: createTracker
  };
}(typeof window !== 'undefined' ? window : this));
