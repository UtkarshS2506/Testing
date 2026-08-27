import { WorkerEntrypoint } from "cloudflare:workers"
import { drizzle } from 'drizzle-orm/d1'
import { audit } from "./db/schema"


export type AuditLogParams = {
    userId: number
    action: 'USER_LOGIN' | 'USER_SIGNUP' | 'LOGIN_FAILED' | 'SIGNUP_FAILED'
    ip?: string
}

export class AuditWorker extends WorkerEntrypoint<Env>{
    async logEvent(params: AuditLogParams): Promise<boolean>{
        const {userId, action, ip} = params;
        console.log(userId, action, ip)
        const db = drizzle(this.env.my_local_db);
        const log = await db.insert(audit).values({
            userId: userId,
            action: action,
            ip : ip
        })
        if(!log) return false;
        return true;
    }
}

export default AuditWorker