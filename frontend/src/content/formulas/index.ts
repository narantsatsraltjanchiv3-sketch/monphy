import type { Formula, FormulaTopic } from '../types'
import { atomic } from './atomic'
import { electricity } from './electricity'
import { hydrostatics } from './hydrostatics'
import { mechanics } from './mechanics'
import { molecular } from './molecular'
import { optics } from './optics'
import { oscillations } from './oscillations'
import { relativity } from './relativity'
import { statics } from './statics'

/** The 9 formula topics, in display order. */
export const FORMULA_TOPICS: FormulaTopic[] = [
  { id: 'mechanics', icon: 'F', name: { mn: 'Механик', en: 'Mechanics' } },
  {
    id: 'molecular',
    icon: 'pV',
    name: { mn: 'Молекул физик ба термодинамик', en: 'Molecular physics and thermodynamics' },
  },
  {
    id: 'electricity',
    icon: 'I',
    name: { mn: 'Цахилгаан ба соронзон', en: 'Electricity and magnetism' },
  },
  {
    id: 'oscillations',
    icon: 'λ',
    name: { mn: 'Хэлбэлзэл, долгион ба дуу', en: 'Oscillations, waves and sound' },
  },
  { id: 'optics', icon: 'n', name: { mn: 'Оптик', en: 'Optics' } },
  {
    id: 'atomic',
    icon: 'hν',
    name: { mn: 'Атом ба цөмийн физик', en: 'Atomic and nuclear physics' },
  },
  {
    id: 'hydrostatics',
    icon: 'ρ',
    name: { mn: 'Гидростатик ба шингэний механик', en: 'Hydrostatics and fluid mechanics' },
  },
  {
    id: 'statics',
    icon: 'M',
    name: { mn: 'Статик ба эргэлтийн динамик', en: 'Statics and rotational dynamics' },
  },
  {
    id: 'relativity',
    icon: 'c',
    name: { mn: 'Харьцангуйн тусгай онол', en: 'Special relativity' },
  },
]

export const FORMULAS: Formula[] = [
  ...mechanics,
  ...molecular,
  ...electricity,
  ...oscillations,
  ...optics,
  ...atomic,
  ...hydrostatics,
  ...statics,
  ...relativity,
]
