import type { Request, Response } from "express";

import { AppError } from "../../common/errors/app-error";
import { ERROR_CODES } from "../../common/errors/error-codes";

export function getCurrentUser(req: Request, res: Response): void {
    if (!req.user) {
        throw new AppError(
            "Authentication required",
            401,
            ERROR_CODES.AUTHENTICATION_ERROR,
        );
    }

    res.status(200).json({
        success: true,
        data: {
            userId: req.user.userId,
        },
    });
}