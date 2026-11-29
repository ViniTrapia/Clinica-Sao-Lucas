/** Grupo de especialidades exibido no painel do profissional (título opcional, como na arte de divulgação). */
export type SpecialtyGroup = { title?: string; items: string[] };
export type Professional = { id: string; name: string; area?: string; photo?: string; heroPhoto?: string; bio?: string; summary?: string; specialties?: SpecialtyGroup[]; inactive?: boolean };
export type Schedule = {
  weekStart: string;
  status: 'reference' | 'confirmed';
  appointments: Record<string, (string | { professionalId: string; note?: string })[]>;
  /** Datas (AAAA-MM-DD) sem atendimento; exibidas como "Sem atendimento" em vez de "a confirmar". */
  closedDays?: string[];
};

// Semana enviada pelo usuário em 28/11/2026 (segunda 30/11 a sábado 05/12; domingo 29/11 sem atendimento).
// "INOVAR" (segunda a sexta) é o Laboratório Inovar, cadastrado como `inovar`.
// Thalinne, Rodrigo e Milena Carvalho (segunda 30/11; Milena também na quinta 03/12) ainda não têm
// cadastro; ficam de fora até chegarem foto e área.
// O futuro /admin poderá fornecer este mesmo formato, sem alterar o componente.
export const weeklySchedule: Schedule = {
  weekStart: '2026-11-29',
  status: 'confirmed',
  closedDays: ['2026-11-29'],
  appointments: {
    '2026-11-30': ['ilka-gominho', 'ariane-matos', 'giselle-skarlet', 'inovar'],
    '2026-12-01': ['robson-oliveira', 'louise-torres', 'giselle-skarlet', 'itala-freire', 'maria-paula', 'ermita-galdina', 'inovar'],
    '2026-12-02': ['karina-hirose', 'alexandre-torres', 'giselle-skarlet', 'silvania-melo', 'ludmila-magalhaes', 'inovar'],
    '2026-12-03': ['alexandre-torres', 'vivianne-araujo', 'ariane-matos', 'maria-paula', 'itala-freire', 'inovar'],
    '2026-12-04': ['louise-torres', 'edilma-carvalho', 'flora-carolina', 'ludmila-magalhaes', 'silvania-melo', 'giselle-skarlet', 'maria-paula', 'inovar'],
    '2026-12-05': ['renata-filgueira', 'carolline-carvalho', 'ludmila-magalhaes', 'silvania-melo', 'giselle-skarlet', 'samuel-caetano'],
  },
};

export function getWeekDays(schedule: Schedule, professionals: Professional[]) {
  const start = new Date(`${schedule.weekStart}T12:00:00Z`);
  if (Number.isNaN(start.getTime()) || start.toISOString().slice(0, 10) !== schedule.weekStart) return [];
  const catalog = new Map(professionals.map(person => [person.id, person]));
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const iso = date.toISOString().slice(0, 10);
    return {
      iso,
      weekday: date.toLocaleDateString('pt-BR', { weekday: 'long', timeZone: 'UTC' }),
      label: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'UTC' }),
      closed: schedule.closedDays?.includes(iso) ?? false,
      people: [...new Set(schedule.appointments[iso] ?? [])].flatMap(entry => {
        const id = typeof entry === 'string' ? entry : entry.professionalId;
        const note = typeof entry === 'string' ? undefined : entry.note;
        const person = catalog.get(id);
        return person ? [{ ...person, note }] : [];
      }),
    };
  });
}
