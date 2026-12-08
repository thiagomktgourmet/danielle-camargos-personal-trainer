import type { NomeIcone } from '../components/icones';

export interface InfoServico {
  resumo: string;
  icone: NomeIcone;
  aviso?: string;
  /** Aviso em destaque (bloco visível) ou discreto (nota pequena). */
  avisoTipo?: 'destaque' | 'discreto';
}

/** Conteúdo próprio de cada serviço (cards da home e hubs). Chave = slug do locais.json. */
export const infoServicos: Record<string, InfoServico> = {
  'personal-trainer-presencial': {
    resumo:
      'Treino individual no lugar onde você já está: em casa, no condomínio ou na academia do prédio. A Danielle leva o planejamento, acompanha cada execução de perto e ajusta a carga conforme a sua evolução.',
    icone: 'casa',
  },
  'personal-trainer-para-mulheres': {
    resumo:
      'Programa pensado para o público feminino, respeitando ciclo, rotina e fases da vida. O foco é força, postura e autonomia no treino, com cargas e exercícios adaptados ao seu momento.',
    icone: 'lotus',
  },
  'personal-trainer-para-homens': {
    resumo:
      'Acompanhamento para homens que querem treinar com técnica e regularidade. Periodização clara, atenção à execução e progressão de carga sem atalhos.',
    icone: 'halter',
  },
  'personal-trainer-para-hipertrofia': {
    resumo:
      'Planejamento voltado ao ganho de massa muscular, com volume, intensidade e descanso organizados em ciclos. Cada fase é revista a partir do seu desempenho real nas sessões.',
    icone: 'braco',
  },
  'personal-trainer-para-gestantes': {
    resumo:
      'Exercícios seguros e adaptados a cada trimestre, para manter força, mobilidade e bem-estar durante a gestação. Tudo em diálogo com a equipe que acompanha o seu pré-natal.',
    icone: 'coracao',
    aviso: 'Treino iniciado somente com liberação médica e acompanhamento do pré-natal.',
    avisoTipo: 'destaque',
  },
  'personal-trainer-para-obesos': {
    resumo:
      'Começo no seu ritmo, sem julgamento e com respeito às articulações. A proposta é ganhar condicionamento e confiança aos poucos, com exercícios ajustados ao seu corpo e à sua rotina.',
    icone: 'batimento',
  },
  'personal-trainer-para-montar-treino': {
    resumo:
      'Para quem prefere treinar sozinho, mas quer um plano bem feito. A Danielle avalia seus objetivos e monta uma planilha organizada, com orientações de execução e revisões periódicas.',
    icone: 'prancheta',
  },
  'personal-trainer-mulher': {
    resumo:
      'Para quem procura ser atendida por uma profissional mulher. A Danielle conduz o treino com escuta, discrição e conforto, em casa ou online, para qualquer objetivo.',
    icone: 'pessoa',
  },
  'personal-trainer-para-taf': {
    resumo:
      'Preparação para o Teste de Aptidão Física de concursos, com treino específico para as provas do edital: corrida, barra, flexão e abdominal, conforme o que for exigido.',
    icone: 'cronometro',
  },
  'consultoria-online': {
    resumo:
      'Treino planejado à distância, com acompanhamento pelo WhatsApp. Você recebe o plano, envia seus registros e a Danielle ajusta o programa ao longo das semanas, de onde você estiver.',
    icone: 'celular',
  },
  'personal-para-projeto-fitness': {
    resumo:
      'Acompanhamento para um objetivo com data, como um evento ou uma meta pessoal. O planejamento é dividido em etapas, com avaliações periódicas para ajustar o caminho.',
    icone: 'alvo',
  },
  'personal-trainer-para-reduzir-gordura': {
    resumo:
      'Treino de força e condicionamento organizado para apoiar a redução de gordura corporal de forma sustentável. Sem dietas da moda e sem promessas: constância, técnica e acompanhamento.',
    icone: 'chama',
  },
  'personal-trainer-blu-fit': {
    resumo:
      'Para quem já treina em uma unidade da rede Bluefit e quer acompanhamento individual dentro da própria academia. A Danielle organiza o treino com os equipamentos disponíveis na unidade.',
    icone: 'academia',
    aviso: 'A Danielle é personal autônoma; não há vínculo oficial com a rede Bluefit.',
    avisoTipo: 'discreto',
  },
};

export function infoServico(slug: string): InfoServico {
  const info = infoServicos[slug];
  if (!info) throw new Error(`[servicos] sem resumo para o serviço ${slug}`);
  return info;
}
