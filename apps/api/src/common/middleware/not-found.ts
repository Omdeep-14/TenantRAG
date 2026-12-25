import { RequestHandler } from "express";
import { AppError } from "../errors/app-error";
import { ERROR_CODES } from "../errors/error-codes";
import { Request,Response,NextFunction } from "express";

export const notFound:RequestHandler=(req:Request,res:Response,next:NextFunction)=>{
    next(
        new AppError(
            `Route ${req.method} ${req.originalUrl} not found`,
            404,
            ERROR_CODES.NOT_FOUND
        )
    )
}