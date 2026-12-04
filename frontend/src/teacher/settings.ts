import { useCallback, useState } from 'react'
import {
  ANSWER_STYLES,
  TEACHER_GRADES,
  type AnswerStyle,
  type Difficulty,
  type TeacherGrade,
} from './prompt'

const KEY = 'monphy.teacher.settings'
type Settings = { grade: TeacherGrade; difficulty: Difficulty; style: AnswerStyle }
const DEFAULTS: Settings = { grade: 9, difficulty: 'medium', style: 'steps' }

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
      style: ANSWER_STYLES.includes(s.style as AnswerStyle)
        ? (s.style as AnswerStyle)
        : DEFAULTS.style,
    }
  } catch {
    return DEFAULTS
  }
}

/** Grade, difficulty and answer style for the AI Teacher, remembered on this device. */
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
