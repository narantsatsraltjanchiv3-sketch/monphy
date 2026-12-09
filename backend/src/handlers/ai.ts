/**
 * MonPhy AI (Lambda function URL with response streaming, so answers appear word by word).
 * API Gateway can't stream, so this one function has its own URL. It checks the Google token
 * itself (same check as the API authorizer). All the logic is in ../ai/service.ts.
 */
import type { LambdaFunctionURLEvent } from 'aws-lambda'
import type { Writable } from 'node:stream'
import '../store/dynamo'
import '../ai/ssmKey'
import { handleAi, type Sink } from '../ai/service'

type ResponseStream = Writable & { setContentType?(type: string): void }
declare const awslambda: {
  streamifyResponse(fn: (event: LambdaFunctionURLEvent, stream: ResponseStream) => Promise<void>): unknown
  HttpResponseStream: { from(stream: ResponseStream, meta: { statusCode: number; headers: Record<string, string> }): ResponseStream }
}

export const handler = awslambda.streamifyResponse(async (event, responseStream) => {
  let out: ResponseStream = responseStream
  const sink: Sink = {
    start: (statusCode, headers) => {
      out = awslambda.HttpResponseStream.from(responseStream, { statusCode, headers })
    },
    write: (text) => {
      out.write(text)
    },
    end: () => {
      out.end()
    },
  }
  if (event.requestContext?.http?.method !== 'POST') {
    sink.start(405, { 'content-type': 'application/json' })
    sink.write('{"error":"method_not_allowed"}')
    return sink.end()
  }
  const body = event.isBase64Encoded && event.body ? Buffer.from(event.body, 'base64').toString('utf8') : event.body
  await handleAi({ authorization: event.headers?.authorization, body }, sink)
})
