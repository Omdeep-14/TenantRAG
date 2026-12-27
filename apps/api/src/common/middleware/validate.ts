import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../errors/app-error";
import { ERROR_CODES } from "../errors/error-codes";

export function validate(schema:ZodType):RequestHandler{
    return (req, _res,next) =>{
        const result = schema.safeParse(req.body);

        if (!result.success){
            next(
                new AppError(
                    "Request Validation Failed",
                    400,
                    ERROR_CODES.VALIDATION_ERROR
                )
            )

            return
        }

        req.body = result.data
        next()
    }
}