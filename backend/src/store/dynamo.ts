/**
 * AWS: MonPhy AI counters and plans in DynamoDB (Usage table: userId + sk).
 * Importing this file makes it the usage store (AWS Lambda handlers, the local server, scripts, tests).
 */
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb'
import { DeleteCommand, GetCommand, PutCommand, QueryCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { setUsageStore, type UsageStore } from './usageStore'

export const dynamoUsageStore: UsageStore = {
  async get(userId, sk) {
    const out = await db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk } }))
    return out?.Item ?? null
  },

  async put(userId, sk, fields) {
    await db().send(new PutCommand({ TableName: env.usageTable, Item: { userId, sk, ...fields } }))
  },

  async increment(userId, sk, limit, expiresAt) {
    try {
      const out = await db().send(
        new UpdateCommand({
          TableName: env.usageTable,
          Key: { userId, sk },
          UpdateExpression: expiresAt ? 'ADD #n :one SET expiresAt = :exp' : 'ADD #n :one',
          ConditionExpression: 'attribute_not_exists(#n) OR #n < :limit',
          ExpressionAttributeNames: { '#n': 'n' },
          ExpressionAttributeValues: { ':one': 1, ':limit': limit, ...(expiresAt ? { ':exp': expiresAt } : {}) },
          ReturnValues: 'UPDATED_NEW',
        }),
      )
      return Number(out.Attributes?.n ?? 1)
    } catch (e) {
      if (e instanceof ConditionalCheckFailedException || (e as { name?: string })?.name === 'ConditionalCheckFailedException') return null
      throw e
    }
  },

  async decrement(userId, sk) {
    await db()
      .send(
        new UpdateCommand({
          TableName: env.usageTable,
          Key: { userId, sk },
          UpdateExpression: 'ADD #n :minus',
          ConditionExpression: '#n > :zero',
          ExpressionAttributeNames: { '#n': 'n' },
          ExpressionAttributeValues: { ':minus': -1, ':zero': 0 },
        }),
      )
      .catch(() => undefined) // a lost refund only costs the student one question; never fail the request
  },

  async add(userId, sk, amount, expiresAt) {
    await db()
      .send(
        new UpdateCommand({
          TableName: env.usageTable,
          Key: { userId, sk },
          UpdateExpression: 'ADD #n :c SET expiresAt = :exp',
          ExpressionAttributeNames: { '#n': 'n' },
          ExpressionAttributeValues: { ':c': amount, ':exp': expiresAt },
        }),
      )
      .catch(() => undefined)
  },

  async deleteAll(userId) {
    let start: Record<string, unknown> | undefined
    do {
      const out = await db().send(
        new QueryCommand({
          TableName: env.usageTable,
          KeyConditionExpression: 'userId = :u',
          ExpressionAttributeValues: { ':u': userId },
          ProjectionExpression: 'sk',
          ExclusiveStartKey: start,
        }),
      )
      await Promise.all((out.Items ?? []).map((it) => db().send(new DeleteCommand({ TableName: env.usageTable, Key: { userId, sk: it.sk } }))))
      start = out.LastEvaluatedKey
    } while (start)
  },
}

setUsageStore(dynamoUsageStore)
