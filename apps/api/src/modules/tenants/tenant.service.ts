import { memberships } from "../../db/schema/core";
import { type TenantTransaction ,withTenantTransaction} from "../../db/tenant-transaction";
import {eq,and} from "drizzle-orm"

export async function verifyTenantMembership(
    tenantId:string,
    userId:string,
){
    return withTenantTransaction(tenantId,async(tx: TenantTransaction)=>{
        return findMembership(tx,tenantId,userId)
    })
}

async function findMembership(
    tx:TenantTransaction,
    teanantId:string,
    userId:string,
){
    const [membership]= await tx.select({
        id:memberships.id,
        teanantId:memberships.tenantId,
        userId: memberships.userId,
        role: memberships.role,
    }).from(memberships).where(
        and(
            eq(memberships.tenantId,teanantId),
            eq(memberships.userId,userId)
        )
    ).limit(1);

    return membership ?? null;
}

