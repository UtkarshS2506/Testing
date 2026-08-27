import { AuditWorker } from "./workers"
import type { Service } from '@cloudflare/workers-types'


export type AppEnv = {
  Bindings: {
    my_local_db: D1Database
    SECRET_KEY: string
    AUDIT_SERVICE: Service<AuditWorker>
    EV_TOKEN: KVNamespace
  }
  Variables: {
    userPayload: {
      id: number
      email: string
      name?: string
    }
  }
}
export type Action = 
  | "USER_LOGIN" 
  | "USER_SIGNUP" 
  | "LOGIN_FAILED" 
  | "SIGNUP_FAILED";