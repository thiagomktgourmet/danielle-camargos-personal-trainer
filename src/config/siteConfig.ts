export const siteConfig = {
  name: 'Danielle Camargos Personal Trainer',
  shortName: 'Danielle Camargos',
  url: 'https://daniellecamargos.com.br', // domínio confirmado (mesmo valor de astro.config.mjs `site`)
  locale: 'pt-BR',
  telefone: {
    // Número confirmado pelo dono (9 dígitos). Trocar só aqui.
    display: '(61) 99212-1630',
    e164: '+5561992121630',
    schema: '+55-61-99212-1630',
  },
  whatsapp: {
    numero: '5561992121630',
    url: 'https://wa.me/5561992121630',
    mensagemPadrao: 'Olá, Danielle! Vim pelo site e quero agendar uma avaliação.',
  },
  email: 'daniellecamargos.personal@gmail.com',
  instagram: 'https://www.instagram.com/danicamargospersonal/',
  googleBusiness: 'https://share.google/TuxMFpzSGM5zZ2z0b',
  horario: {
    display: 'Segunda a sexta, das 8h às 20h',
    schema: [{ dias: ['Monday','Tuesday','Wednesday','Thursday','Friday'], abre: '08:00', fecha: '20:00' }],
  },
  area: {
    display: 'Brasília – DF',
    cidade: 'Brasília',
    uf: 'DF',
    pais: 'BR',
    atendimento: 'Atendimento a domicílio e consultoria online',
    // Sem endereço físico. Nunca adicionar streetAddress.
  },
  ogDefault: '/og-default.jpg',
} as const;

export const whatsappLink = (texto = siteConfig.whatsapp.mensagemPadrao) =>
  `${siteConfig.whatsapp.url}?text=${encodeURIComponent(texto)}`;
