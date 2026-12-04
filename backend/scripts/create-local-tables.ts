/** Create the MonPhy tables in DynamoDB Local (safe to run many times). */
import { CreateTableCommand, DynamoDBClient, ListTablesCommand } from '@aws-sdk/client-dynamodb'
import { env } from '../src/lib/env'
import { tableDefinitions } from './tables'

const endpoint = env.dynamoEndpoint || 'http://localhost:8000'
const client = new DynamoDBClient({ endpoint, region: 'local', credentials: { accessKeyId: 'local', secretAccessKey: 'local' } })

const existing = new Set((await client.send(new ListTablesCommand({}))).TableNames ?? [])
for (const def of tableDefinitions({ images: env.imagesTable, formulas: env.formulasTable, progress: env.progressTable, usage: env.usageTable })) {
  if (existing.has(def.TableName!)) console.log(`✓ ${def.TableName} already exists`)
  else {
    await client.send(new CreateTableCommand(def))
    console.log(`+ created ${def.TableName}`)
  }
}
