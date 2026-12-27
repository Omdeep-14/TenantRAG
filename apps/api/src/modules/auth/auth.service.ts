
import { AppError } from "../../common/errors/app-error";
import { ERROR_CODES } from "../../common/errors/error-codes";

import { hashPassword, verifyPassword } from "./password";
import { generateAccessToken } from "./token";
import { createUser, findUserByEmail } from "./auth.repository";

import type { RegisterInput, LoginInput } from "./auth.schema";

export async function registerUser(input: RegisterInput) {
    const passwordHash = await hashPassword(input.password);

    const user = await createUser({
        fullName: input.fullName,
        email: input.email,
        passwordHash,
    });

    if (!user) {
        throw new AppError(
            "An account with this email already exists",
            409,
            ERROR_CODES.CONFLICT,
        );
    }

    return user;
}

export async function loginUser(input: LoginInput) {
    const user = await findUserByEmail(input.email);

    if (!user) {
        throw new AppError(
            "Invalid email or password",
            401,
            ERROR_CODES.AUTHENTICATION_ERROR,
        );
    }

    const isPasswordValid = await verifyPassword(
        user.passwordHash,
        input.password,
    );

    if (!isPasswordValid) {
        throw new AppError(
            "Invalid email or password",
            401,
            ERROR_CODES.AUTHENTICATION_ERROR,
        );
    }

    const accessToken = await generateAccessToken(user.id);

    return {
        user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
        },
        accessToken,
        tokenType: "Bearer",
        expiresIn: 900,
    };
}
