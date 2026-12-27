import {sql} from "drizzle-orm"
import { db } from "./index"

export type TenantTransaction = Parameters<Parameters<typeof db.transaction>[0]>[0]

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function withTenantTransaction<T>(
    tenantId:string,
    callback: (tx:TenantTransaction) => Promise<T>
):Promise<T> {
    if (!UUID_REGEX.test(tenantId)){
        throw new Error("Invalid tenant ID")
    }

    return db.transaction(async (tx)=>{
        await tx.execute(
            sql`SELECT set_config('app.tenant_id',${tenantId},true)`
        );

        return callback(tx);
    })
}