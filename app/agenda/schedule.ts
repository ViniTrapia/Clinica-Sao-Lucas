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

// Semana enviada pelo usuário em 11/12/2026 (segunda 14/12 a sábado 19/12; domingo 13/12 sem atendimento).
// Thaline, Rodrigo e Milena (segunda 14/12; Milena também na quinta 17/12) ainda não têm
// cadastro; ficam de fora até chegarem foto e área.
// O futuro /admin poderá fornecer este mesmo formato, sem alterar o componente.
export const weeklySchedule: Schedule = {
  weekStart: '2026-12-13',
  status: 'confirmed',
  closedDays: ['2026-12-13'],
  appointments: {
    '2026-12-14': ['ariane-matos', 'giselle-skarlet', 'ilka-gominho', 'marcelo-amaral'],
    '2026-12-15': ['louise-torres', 'giselle-skarlet', 'layane-barros', 'maria-paula', 'itala-freire', 'ermita-galdina'],
    '2026-12-16': ['alexandre-torres', 'giselle-skarlet', 'silvania-melo', 'ludmila-magalhaes', 'mamografia', 'karina-hirose'],
    '2026-12-17': ['alexandre-torres', 'ariane-matos', 'giselle-skarlet', 'maria-paula', 'itala-freire', 'arielly-ferraz', 'reynaldo-martinez', 'luiz-claudio', 'dhiego-ramalho', 'vivianne-araujo'],
    '2026-12-18': ['edilma-carvalho', 'ludmila-magalhaes', 'silvania-melo', 'giselle-skarlet'],
    '2026-12-19': ['carolline-carvalho', 'ludmila-magalhaes', 'silvania-melo', 'giselle-skarlet', 'eloisa-mello', 'alexandre-torres'],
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
