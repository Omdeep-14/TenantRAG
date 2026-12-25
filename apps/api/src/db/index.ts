import postgres from "postgres";
import {drizzle} from "drizzle-orm/postgres-js"
import { env } from "../config/env";

const queryClient = postgres(env.DATABASE_URL,{
    max:10,
    idle_timeout:20,
    connect_timeout:10
})

export const db =  drizzle({client:queryClient})

export async function closeDatabaseConnections():Promise<void>{
    await queryClient.end()
}