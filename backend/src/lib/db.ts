import { DynamoDBClient } from '@aws-sdk/client-dynamodb'
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb'
import { env } from './env'

let client: DynamoDBDocumentClient | null = null

/** One shared client per Lambda container (reused between requests). */
export function db(): DynamoDBDocumentClient {
  if (!client) {
    const local = env.dynamoEndpoint
    const base = new DynamoDBClient(
      local ? { endpoint: local, region: process.env.AWS_REGION || 'local', credentials: { accessKeyId: 'local', secretAccessKey: 'local' } } : {},
    )
    client = DynamoDBDocumentClient.from(base, { marshallOptions: { removeUndefinedValues: true } })
  }
  return client
}
