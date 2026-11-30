/**
 * How other screens open the AI Teacher with something attached:
 *   navigate('/teacher', { state: teacherState({ kind: 'image', imageId }) })
 */
export type TeacherLaunch =
  { kind: 'image'; imageId: string } | { kind: 'formula'; formulaId: string }

export const teacherState = (attach: TeacherLaunch) => ({ attach })

export function readTeacherLaunch(state: unknown): TeacherLaunch | null {
  const a = (state as { attach?: TeacherLaunch } | null)?.attach
  if (a?.kind === 'image' && typeof a.imageId === 'string') return a
  if (a?.kind === 'formula' && typeof a.formulaId === 'string') return a
  return null
}
