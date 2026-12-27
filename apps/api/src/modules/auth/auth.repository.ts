
import { eq } from "drizzle-orm";
import { db } from "../../db";
import { users } from "../../db/schema/core";

export async function findUserByEmail(email: string) {
    const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    return user ?? null;
}

export async function createUser(data: {
    fullName: string;
    email: string;
    passwordHash: string;
}) {
    const [user] = await db
        .insert(users)
        .values(data)
        .onConflictDoNothing({
            target: users.email,
        })
        .returning({
            id: users.id,
            fullName: users.fullName,
            email: users.email,
            createdAt: users.createdAt,
        });

    return user ?? null;
}
