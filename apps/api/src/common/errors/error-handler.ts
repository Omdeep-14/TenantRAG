import { ErrorRequestHandler } from "express";
import { AppError } from "./app-error";
import { ERROR_CODES } from "./error-codes";

export const errorHandler:ErrorRequestHandler=(err,req,res,next)=>{
    let error:AppError;

    if(err instanceof AppError){
        error=err
    }else{
        console.error("Unexpected Error",err)

        error = new AppError(
            "Internal Server error",
            500,
            ERROR_CODES.INTERNAL_SERVER_ERROR,
            false
        )
    }

    res.status(error.statusCode).json({
        sucess:false,
        error:{
            code:error.code,
            message: error.isOperational || process.env.NODE_ENV == "production" ? error.message : "Internal server error"
        }
    })
}

