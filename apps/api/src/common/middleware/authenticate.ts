import type { RequestHandler } from "express";

import { AppError } from "../errors/app-error";
import { ERROR_CODES } from "../errors/error-codes";
import { verifyAccessToken } from "../../modules/auth/token";

export const authenticate: RequestHandler = async (
    req,
    _res,
    next,
) => {
    const token = req.cookies?.access_token;

    if (!token || typeof token !== "string") {
        throw new AppError(
            "Authentication required",
            401,
            ERROR_CODES.AUTHENTICATION_ERROR,
        );
    }

    req.user = await verifyAccessToken(token);

    next();
};