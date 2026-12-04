/** Calls the real handlers against DynamoDB Local (skips Google sign-in), to check the data end to end. */
import { handler as formulas } from '../src/handlers/formulas'
import { handler as images } from '../src/handlers/images'
import { handler as progress } from '../src/handlers/progress'
import type { AuthedEvent } from '../src/handlers/types'

const ev = (method: string, query?: Record<string, string>, body?: string) =>
  ({ queryStringParameters: query, body, requestContext: { http: { method }, authorizer: { lambda: { sub: 'smoke-user', email: 's@x' } } } }) as unknown as AuthedEvent
const data = async (p: Promise<unknown>) => {
  const r = (await p) as { statusCode: number; body: string }
  return { status: r.statusCode, body: JSON.parse(r.body) }
}
const all = await data(images(ev('GET')))
console.log('GET /images           ', all.status, `${all.body.topics.length} topics, ${all.body.images.length} images`)
const g7 = await data(images(ev('GET', { grade: '7', topic: 'motion' })))
console.log('GET /images?grade=7&topic=motion', g7.status, g7.body.images.map((i: { id: string }) => i.id).join(', '))
const f = await data(formulas(ev('GET')))
console.log('GET /formulas         ', f.status, `${f.body.topics.length} topics, ${f.body.formulas.length} formulas, first: ${f.body.formulas[0].id}`)
const fo = await data(formulas(ev('GET', { topic: 'optics' })))
console.log('GET /formulas?topic=optics', fo.status, `${fo.body.formulas.length} formulas`)
const put = await data(progress(ev('PUT', undefined, JSON.stringify({ favorites: ['optics-thin-lens'], lastOpened: { kind: 'formula', id: 'optics-thin-lens' } }))))
const get = await data(progress(ev('GET')))
console.log('PUT+GET /progress     ', put.status, get.status, JSON.stringify(get.body.favorites), get.body.lastOpened?.kind)
const key = await data(progress(ev('PUT', undefined, JSON.stringify({ favorites: ['AIzaSyC1234567890abcdefghijklmnopqrst'] }))))
console.log('PUT with a Gemini key ', key.status, key.body.message)
