import { sql } from "drizzle-orm";
import { db } from "./index";

async function testConnection() {
    try {
        const result = await db.execute(
            sql`SELECT current_database(), current_user, version()`
        );

        console.log("Database connection successful!");
        console.log(result);
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exitCode = 1;
    }
}

testConnection();