export type MediaItem = { src: string; alt: string; label: string; ratio: '1:1' | '2:3' | '3:2' | '3:4' }
export type ProductItem = MediaItem & { eyebrow: string; title: string; description: string }

export const pageContent = {
  urgencyBar: { enabled: true, text: 'Edição atualizada 2027 — 370 projetos para você começar!' },
  hero: {
    image: '/images/370-projetos-mockup.webp',
    imageAlt: 'Mockup dos 370 projetos com canos de PVC para casa e pets, com módulos e bônus em diferentes dispositivos',
    headline: 'Descubra como canos de PVC podem se transformar em uma nova fonte de renda: 370 projetos para casa e pets na edição 2027!',
    body: 'Aprenda a fabricar diferentes produtos com projetos detalhados, medidas e lista de materiais, e comece a colocar suas primeiras criações em prática em até 7 dias.',
    ctaLabel: 'Quero acessar os 370 projetos',
    securityImage: '/images/selos-seguranca-compra.svg',
    securityImageAlt: 'Selos de compra segura, satisfação garantida e privacidade protegida',
  },
  results: {
    title: 'Veja o que estão dizendo sobre os projetos',
    items: [
      { src: '/images/depoimento-patricia-lima.webp', alt: 'Conversa enviada por Patrícia Lima sobre a casinha de PVC que fez para o cachorro', label: 'Depoimento de Patrícia Lima', ratio: '2:3' as const },
      { src: '/images/depoimento-marcos-almeida.webp', alt: 'Conversa enviada por Marcos Almeida sobre projetos de PVC para casa', label: 'Depoimento de Marcos Almeida', ratio: '2:3' as const },
      { src: '/images/depoimento-fernanda-martins.webp', alt: 'Conversa enviada por Fernanda Martins sobre um organizador de lavanderia feito com PVC', label: 'Depoimento de Fernanda Martins', ratio: '2:3' as const },
      { src: '/images/depoimento-rafael-souza.webp', alt: 'Conversa enviada por Rafael Souza sobre um suporte multiuso feito com PVC', label: 'Depoimento de Rafael Souza', ratio: '2:3' as const },
      { src: '/images/depoimento-carlos-silva.webp', alt: 'Conversa enviada por Carlos Silva sobre um suporte de plantas feito com PVC', label: 'Depoimento de Carlos Silva', ratio: '2:3' as const },
      { src: '/images/depoimento-andre-nascimento.webp', alt: 'Conversa enviada por André Nascimento sobre um suporte para bicicletas feito com PVC', label: 'Depoimento de André Nascimento', ratio: '2:3' as const },
    ],
  },
  modulesSection: { title: 'Tudo o que você precisa para começar a fabricar seus próprios produtos!' },
  modules: [
    { src: '/images/modulo-01-projetos-para-casa.webp', alt: 'Módulo 01: projetos de móveis e decoração para casa com canos de PVC', label: 'Módulo 01: projetos para casa', ratio: '1:1' as const, eyebrow: 'Módulo 01', title: 'Projetos para casa', description: 'Descubra diferentes possibilidades de fabricação utilizando canos de PVC. Tenha ideias de produtos funcionais e decorativos que podem ser utilizados em ambientes domésticos ou oferecidos para venda.' },
    { src: '/images/modulo-02-projetos-de-organizacao.webp', alt: 'Módulo 02: projetos de organização e utilidades feitos com canos de PVC', label: 'Módulo 02: projetos de organização', ratio: '1:1' as const, eyebrow: 'Módulo 02', title: 'Projetos de organização e utilidades', description: 'Conheça projetos de peças práticas para organização e utilização no dia a dia. Encontre ideias para transformar tubos de PVC em produtos úteis e funcionais.' },
    { src: '/images/modulo-03-projetos-para-pets.webp', alt: 'Módulo 03: projetos para pets feitos com canos de PVC', label: 'Módulo 03: projetos para pets', ratio: '1:1' as const, eyebrow: 'Módulo 03', title: 'Projetos para pets', description: 'Explore projetos voltados ao universo dos animais de estimação. Descubra ideias de acessórios e produtos para pets que podem ampliar suas possibilidades de fabricação e comercialização.' },
  ],
  bonusesSection: { title: 'E na oferta completa você ainda recebe 3 bônus exclusivos!' },
  bonuses: [
    { src: '/images/bonus-01-projetos-exclusivos-pets.webp', alt: 'Bônus 01: projetos exclusivos para pets', label: 'Bônus 01: projetos exclusivos para pets', ratio: '1:1' as const, eyebrow: 'Bônus 01', title: 'Projetos exclusivos para pets', description: 'Tenha acesso a ideias complementares de acessórios e estruturas para animais de estimação. Amplie suas possibilidades de fabricação e explore produtos voltados ao mercado pet.', value: 'R$ 19,90' },
    { src: '/images/bonus-02-guia-acabamento-montagem.webp', alt: 'Bônus 02: guia de acabamento e montagem', label: 'Bônus 02: guia de acabamento e montagem', ratio: '1:1' as const, eyebrow: 'Bônus 02', title: 'Guia de acabamento e montagem', description: 'Aprenda orientações complementares sobre cortes, encaixes, montagem e acabamento para deixar suas criações mais organizadas e bem apresentadas.', value: 'R$ 17,90' },
    { src: '/images/bonus-03-guia-precificar-vender.webp', alt: 'Bônus 03: guia para precificar e vender', label: 'Bônus 03: guia para precificar e vender', ratio: '1:1' as const, eyebrow: 'Bônus 03', title: 'Guia para precificar e vender', description: 'Aprenda a organizar os custos dos materiais, considerar seu trabalho e definir preços de venda para seus produtos de maneira mais consciente.', value: 'R$ 19,90' },
  ],
  offersSection: { title: 'Escolha sua oferta e comece a explorar as possibilidades!', paymentSecurityImage: '/images/metodos-pagamento-seguranca.svg', paymentSecurityAlt: 'Métodos de pagamento e selos de compra segura, satisfação garantida e privacidade protegida' },
  offers: {
    simple: { title: '370 projetos com canos de PVC', items: ['370 projetos para casa e pets', 'Medidas e lista de materiais', 'Instruções de montagem', 'Acesso vitalício ao material'], previousPrice: 'R$ 97,00', installmentCount: 1, installmentValue: 'R$ 27,90', cashValue: '', ctaLabel: 'Quero a oferta simples' },
    complete: { badge: 'Mais vendido', title: '370 projetos + 3 bônus exclusivos', items: [{ label: 'Os 370 projetos com canos de PVC' }, { label: 'Acesso vitalício' }, { label: 'Bônus 01 — Projetos Exclusivos para Pets', value: 'R$ 19,90' }, { label: 'Bônus 02 — Guia de Acabamento e Montagem', value: 'R$ 17,90' }, { label: 'Bônus 03 — Guia para Precificar e Vender', value: 'R$ 19,90' }], previousPrice: 'R$ 194,00', installmentCount: 1, installmentValue: 'R$ 37,90', cashValue: '', ctaLabel: 'Quero a oferta completa' },
    popup: { eyebrow: 'Espera! Temos uma condição especial para você!', message: 'Você escolheu a oferta simples, mas antes de finalizar, queremos apresentar uma oportunidade especial. Por apenas R$ 5,00 adicionais, você pode levar os 370 projetos, ter acesso vitalício e ainda receber os 3 bônus exclusivos. É mais conteúdo e mais possibilidades por uma diferença muito pequena!', title: 'Por apenas R$ 5,00 a mais, você pode levar a oferta completa!', previousPrice: 'R$ 37,90', installmentCount: 1, installmentValue: 'R$ 32,90', cashValue: '', ctaLabel: 'Quero aproveitar a oferta completa', secondaryLabel: 'Não, quero ficar com a oferta simples' },
  },
  guarantee: { image: '/images/selo-garantia-7-dias.svg', imageAlt: 'Selo visual da garantia de 7 dias', days: 7, title: 'Você tem 7 dias para conhecer o material sem risco!', body: 'Sabemos que comprar algo pela internet exige confiança. Por isso, sua compra conta com 7 dias de garantia. Você poderá acessar o material, conhecer os projetos e avaliar se ele atende às suas expectativas. Se dentro desse período você decidir que o material não é para você, poderá solicitar o reembolso conforme as condições da garantia. Você não precisa ficar com uma compra que não atendeu às suas expectativas.' },
  faqSection: { title: 'Perguntas frequentes' },
  faq: [
    { question: 'Preciso ter experiência para começar a fabricar os produtos?', answer: 'Não necessariamente! Os projetos foram organizados para ajudar você a entender o que precisa para fabricar cada peça, incluindo medidas, materiais e instruções de montagem. Mesmo começando do zero, você pode utilizar o material como referência.' },
    { question: 'O que vou encontrar nos 370 projetos?', answer: 'Você encontrará diferentes ideias de fabricação com canos de PVC, incluindo projetos para casa, utilidades, organização e produtos para pets.' },
    { question: 'Preciso comprar ferramentas ou materiais para fabricar os produtos?', answer: 'A fabricação exige os materiais e ferramentas indicados para cada projeto. A lista de materiais ajuda você a identificar o que precisa antes de começar.' },
    { question: 'Posso utilizar os projetos para fabricar produtos e vender?', answer: 'Sim! Você pode utilizar as ideias como referência para fabricar produtos e explorar oportunidades de comercialização. Os resultados dependerão dos produtos escolhidos, dos custos, da qualidade da fabricação e da procura dos compradores.' },
    { question: 'Como funciona o acesso e a garantia?', answer: 'Após a confirmação do pagamento, você recebe as orientações de acesso ao material. A compra possui garantia de 7 dias, conforme as condições apresentadas no momento da aquisição.' },
  ],
  footer: { brand: '370 Projetos com Canos de PVC', copyright: '© 2026 370 Projetos com Canos de PVC' },
}
