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

// Semana enviada pelo usuário em 21/12/2026 (segunda 21/12 a sábado 26/12; domingo 20/12 não veio
// na lista e sexta 25/12 é Natal, ambos fechados). Milena (quinta 24/12) ainda não tem cadastro;
// fica de fora até chegarem foto e área.
// O futuro /admin poderá fornecer este mesmo formato, sem alterar o componente.
export const weeklySchedule: Schedule = {
  weekStart: '2026-12-20',
  status: 'confirmed',
  closedDays: ['2026-12-20', '2026-12-25'],
  appointments: {
    '2026-12-21': ['ariane-matos', 'giselle-skarlet', 'bruna-bastos', 'alexandre-torres', 'joceane-ramos'],
    '2026-12-22': ['layane-barros', 'giselle-skarlet', 'fabio-lisandro', 'maria-paula', 'itala-freire', 'ermita-galdina', 'joceane-ramos'],
    '2026-12-23': ['silvania-melo', 'giselle-skarlet', 'ludmila-magalhaes', 'ademy-landim', 'joceane-ramos', 'edilma-carvalho'],
    '2026-12-24': ['edilma-carvalho', 'itala-freire', 'giselle-skarlet', 'maria-paula', 'ludmila-magalhaes'],
    '2026-12-26': ['carolline-carvalho', 'joceane-ramos', 'ludmila-magalhaes', 'silvania-melo', 'giselle-skarlet'],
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
