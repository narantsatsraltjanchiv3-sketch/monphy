import { expect, test } from 'vitest'
import i18n from '.'
import en from './en.json'
import mn from './mn.json'

/** Every key in the file, as the path the app asks for. */
function paths(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object' ? paths(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  )
}
function names(node: object): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object' ? [key, ...names(value)] : [key],
  )
}

test('no key name contains a dot (the app could not find it and would show the key itself)', () => {
  expect([...names(mn), ...names(en)].filter((n) => n.includes('.'))).toEqual([])
})

test('Mongolian and English have the same keys', () => {
  expect(paths(mn).sort()).toEqual(paths(en).sort())
})

test('the monthly limit message is a real sentence', () => {
  expect(i18n.t('gemini.errors.limitMonthly', { lng: 'mn' })).toMatch(/Энэ сарын/)
  expect(i18n.t('gemini.errors.limitMonthly', { lng: 'en' })).toMatch(/this month/i)
})
