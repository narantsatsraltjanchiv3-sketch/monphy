/** AWS only: read MonPhy's Gemini key from SSM Parameter Store (SecureString). Importing this file turns it on. */
import { GetParameterCommand, SSMClient } from '@aws-sdk/client-ssm'
import { setKeyLoader } from './gemini'

let ssm: SSMClient | null = null
setKeyLoader(async (name) => {
  ssm ??= new SSMClient({})
  const out = await ssm.send(new GetParameterCommand({ Name: name, WithDecryption: true }))
  return out.Parameter?.Value
})
