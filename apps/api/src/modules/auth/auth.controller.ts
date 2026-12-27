import type { Request, Response } from "express";
import { registerUser, loginUser } from "./auth.service";
import { env } from "../../config/env";

export async function register(req: Request, res: Response): Promise<void> {
    const user = await registerUser(req.body);

    res.status(201).json({
        success: true,
        data: user,
    });
}

export async function login(req: Request, res: Response): Promise<void> {
    const result = await loginUser(req.body);

    res.cookie("access_token", result.accessToken, {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: result.expiresIn * 1000,
    });

    res.status(200).json({
        success: true,
        data: {
            user: result.user,
            tokenType: result.tokenType,
            expiresIn: result.expiresIn,
        },
    });
}

export async function logout(
    _req: Request,
    res: Response,
): Promise<void> {
    res.clearCookie("access_token", {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
}