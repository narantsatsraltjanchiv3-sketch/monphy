import { useCallback, useState } from 'react'
import { TEACHER_GRADES, type Difficulty, type TeacherGrade } from './prompt'

const KEY = 'monphy.teacher.settings'
type Settings = { grade: TeacherGrade; difficulty: Difficulty }
const DEFAULTS: Settings = { grade: 9, difficulty: 'medium' }

function read(): Settings {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>
    return {
      grade: TEACHER_GRADES.includes(s.grade as TeacherGrade)
        ? (s.grade as TeacherGrade)
        : DEFAULTS.grade,
      difficulty:
        s.difficulty === 'easy' || s.difficulty === 'hard' || s.difficulty === 'medium'
          ? s.difficulty
          : DEFAULTS.difficulty,
    }
  } catch {
    return DEFAULTS
  }
}

/** Grade and difficulty for the AI Teacher, remembered on this device. */
export function useTeacherSettings() {
  const [settings, setSettings] = useState(read)
  const change = useCallback((patch: Partial<Settings>) => {
    setSettings((s) => {
      const next = { ...s, ...patch }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])
  return { ...settings, change }
}
