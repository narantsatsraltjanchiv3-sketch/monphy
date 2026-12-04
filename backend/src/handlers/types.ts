import type { APIGatewayProxyEventV2WithLambdaAuthorizer } from 'aws-lambda'
import type { AuthContext } from './authorizer'

export type AuthedEvent = APIGatewayProxyEventV2WithLambdaAuthorizer<AuthContext>

/** The user id comes ONLY from the verified token (authorizer context), never from the request. */
export const userIdOf = (e: AuthedEvent) => e.requestContext?.authorizer?.lambda?.sub || null
