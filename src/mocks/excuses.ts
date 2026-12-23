import type { Category } from './categories';
import type { Tone as ToneType } from './tones';

export type Excuse = {
  id: string;
  user_id: string;
  situation: string;
  category: Category;
  tone: ToneType;
  excuse_text: string;
  created_at: string;
};

export const EXCUSES: Excuse[] = [
  {
    id: 'a1111111-1111-1111-1111-111111111111',
    user_id: '11111111-1111-1111-1111-111111111111',
    situation: 'Atraso para entregar um relatório importante no trabalho',
    category: 'Trabalho',
    tone: 'Sério',
    excuse_text: 'Prezados, peço sinceras desculpas pelo atraso na entrega do relatório. Um imprevisto doméstico demandou minha atenção imediata nesta manhã, o que impossibilitou a conclusão dentro do prazo combinado. Estou finalizando o documento e o enviarei ainda hoje. Agradeço a compreensão.',
    created_at: '2026-12-20T08:30:00-03:00',
  },
  {
    id: 'a2222222-2222-2222-2222-222222222222',
    user_id: '11111111-1111-1111-1111-111111111111',
    situation: 'Esquecer o aniversário de um amigo próximo',
    category: 'Amigos',
    tone: 'Engraçado',
    excuse_text: 'Meu querido amigo, confesso que minha memória me falhou e perdi a data do seu aniversário. Minha desculpa? Estava tão ocupado planejando uma surpresa espetacular que acabei me perdendo nos próprios planos. A festa está marcada — e o presente também. Pode me perdoar?',
    created_at: '2026-12-19T14:15:00-03:00',
  },
  {
    id: 'a3333333-3333-3333-3333-333333333333',
    user_id: '11111111-1111-1111-1111-111111111111',
    situation: 'Não comparecer a um jantar em família por indisposição',
    category: 'Família',
    tone: 'Triste',
    excuse_text: 'Família, sinto muito por não poder comparecer ao jantar de hoje. Não me sinto bem e não queria colocar a saúde de ninguém em risco. Meus pensamentos e meu coração estarão com vocês à mesa. Aguardo ansiosamente pelo próximo encontro.',
    created_at: '2026-12-18T19:45:00-03:00',
  },
  {
    id: 'a4444444-4444-4444-4444-444444444444',
    user_id: '11111111-1111-1111-1111-111111111111',
    situation: 'Entregar um projeto depois do prazo combinado com o cliente',
    category: 'Trabalho',
    tone: 'Sério',
    excuse_text: 'Prezado cliente, gostaria de me desculpar formalmente pela entrega do projeto fora do prazo estabelecido. Houve um imprevisto de última hora que demandou revisões adicionais para garantir a qualidade do entregável. O projeto já está finalizado e será enviado em instantes. Valorizo sua confiança e peço desculpas pelo transtorno.',
    created_at: '2026-12-17T11:00:00-03:00',
  },
  {
    id: 'a5555555-5555-5555-5555-555555555555',
    user_id: '11111111-1111-1111-1111-111111111111',
    situation: 'Faltar a um encontro com amigos sem avisar com antecedência',
    category: 'Amigos',
    tone: 'Engraçado',
    excuse_text: 'Pessoal, peço desculpas por ter sumido do encontro. Meu celular decidiu tirar férias inesperadas e ficou sem bateria exatamente quando eu precisava avisar. Quando liguei o aparelho, já era tarde demais. A próxima rodada é por minha conta — podem me desculpar?',
    created_at: '2026-12-16T21:20:00-03:00',
  },
  {
    id: 'b1111111-1111-1111-1111-111111111111',
    user_id: '22222222-2222-2222-2222-222222222222',
    situation: 'Atraso para uma reunião de alinhamento com a equipe',
    category: 'Trabalho',
    tone: 'Engraçado',
    excuse_text: 'Oi pessoal, desculpem o atraso na reunião. O trânsito decidiu fazer uma greve surpresa só para mim hoje. Cheguei o mais rápido que pude e já estou pronto para alinhar tudo. Obrigado pela paciência!',
    created_at: '2026-12-20T09:00:00-03:00',
  },
  {
    id: 'b2222222-2222-2222-2222-222222222222',
    user_id: '22222222-2222-2222-2222-222222222222',
    situation: 'Esquecer de buscar um parente na estação de ônibus',
    category: 'Família',
    tone: 'Triste',
    excuse_text: 'Meu amor, sinto profundamente por não ter conseguido buscá-lo na estação. Um compromisso inadiável me prendeu e não pude sair a tempo. Peço desculpas pelo transtorno e pelo tempo de espera. Vamos nos ver em breve para compensar esse momento.',
    created_at: '2026-12-19T17:30:00-03:00',
  },
  {
    id: 'b3333333-3333-3333-3333-333333333333',
    user_id: '22222222-2222-2222-2222-222222222222',
    situation: 'Não cumprir uma promessa feita a um amigo',
    category: 'Amigos',
    tone: 'Sério',
    excuse_text: 'Meu amigo, peço desculpas por não ter cumprido o que lhe prometi. Não foi por falta de vontade, mas por circunstâncias que escaparam ao meu controle. Gosto da nossa amizade e quero retomar o compromisso assim que possível. Conte comigo para fazer valer.',
    created_at: '2026-12-18T15:10:00-03:00',
  },
  {
    id: 'b4444444-4444-4444-4444-444444444444',
    user_id: '22222222-2222-2222-2222-222222222222',
    situation: 'Apresentar um trabalho escolar depois da data limite',
    category: 'Trabalho',
    tone: 'Engraçado',
    excuse_text: 'Professor, peço desculpas pela entrega atrasada do trabalho. Meu cachorro decidiu que o arquivo digital precisava de uma revisão canina e, bem, o laptop não sobreviveu ao encontro. Recuperei o que pude e entreguei o mais rápido possível. Espero que compreendam.',
    created_at: '2026-12-17T13:45:00-03:00',
  },
  {
    id: 'b5555555-5555-5555-5555-555555555555',
    user_id: '22222222-2222-2222-2222-222222222222',
    situation: 'Cancelar um almoço em família de última hora',
    category: 'Família',
    tone: 'Triste',
    excuse_text: 'Família, sinto muito por cancelar o almoço de hoje em cima da hora. Não me senti bem e não queria colocar ninguém em risco. Tenho saudades de todos e espero nos reunir em breve, quando estiver completamente recuperado.',
    created_at: '2026-12-16T11:20:00-03:00',
  },
];

export function getExcusesByUser(userId: string): Excuse[] {
  return EXCUSES.filter((excuse) => excuse.user_id === userId);
}

export function getExcuseById(id: string): Excuse | undefined {
  return EXCUSES.find((excuse) => excuse.id === id);
}
