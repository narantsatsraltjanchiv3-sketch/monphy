/**
 * The SQL that loads MonPhy content into D1, built from the frontend content files (one source of truth,
 * like scripts/seed.ts for DynamoDB). Image files are not uploaded anywhere: they are part of the built
 * frontend (frontend/public/images → static assets), so each row keeps its own src.
 * Rows that are gone from the content are removed (the tables are rebuilt in one go).
 */
import { FORMULA_TOPICS, FORMULAS } from '../../../frontend/src/content/formulas'
import { IMAGES, TOPICS } from '../../../frontend/src/content/images'

const lit = (v: string | number) => (typeof v === 'number' ? String(v) : `'${v.replace(/'/g, "''")}'`)
const row = (table: string, cols: string[], values: (string | number)[]) => `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${values.map(lit).join(', ')});`

export function imageItems(): Record<string, unknown>[] {
  return [
    ...TOPICS.map((t, order) => ({ grade: t.grade, sk: `TOPIC#${t.id}`, name: t.name, order })),
    ...IMAGES.map((img, order) => ({
      grade: img.grade,
      sk: `IMAGE#${img.id}`,
      topicId: img.topicId,
      title: img.title,
      description: img.description,
      width: img.width,
      height: img.height,
      tags: img.tags,
      src: img.src,
      order,
    })),
  ]
}

export function formulaItems(): Record<string, unknown>[] {
  return [
    ...FORMULA_TOPICS.map((t, order) => ({ topicId: t.id, sk: '#TOPIC', name: t.name, icon: t.icon, description: t.description, order })),
    ...FORMULAS.map((f, order) => ({
      topicId: f.topicId,
      sk: `F#${f.id}`,
      name: f.name,
      latex: f.latex,
      latexEn: f.latexEn,
      variables: f.variables,
      usage: f.usage,
      example: f.example,
      grades: f.grades,
      order,
    })),
  ]
}

export function seedSql(): string {
  const images = imageItems().map((i) => row('images', ['grade', 'sk', 'data'], [i.grade as number, i.sk as string, JSON.stringify(i)]))
  const formulas = formulaItems().map((i) => row('formulas', ['topic_id', 'sk', 'data'], [i.topicId as string, i.sk as string, JSON.stringify(i)]))
  return ['DELETE FROM images;', ...images, 'DELETE FROM formulas;', ...formulas, ''].join('\n')
}
