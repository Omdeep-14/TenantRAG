import { SignJWT,jwtVerify,errors as joseErrors } from "jose";
import {env} from "../../config/env"
import { AppError } from "../../common/errors/app-error";
import { ERROR_CODES } from "../../common/errors/error-codes";

const secret = new TextEncoder().encode(env.JWT_SECRET);

const ISSUER = "tenant-rag-api"
const AUDIENCE = "tenant-rag-client"

export interface AccessTokenPaylaod{
    userId:string
}

export async function generateAccessToken(
    userId:string
):Promise<string>{
    return new SignJWT({}).setProtectedHeader({alg:"HS256"}).setSubject(userId).setIssuedAt().setIssuer(ISSUER).setAudience(AUDIENCE).setExpirationTime("15m").sign(secret)
}

export async function verifyAccessToken(
    token:string,
):Promise<AccessTokenPaylaod>{
    try {
        const {payload} = await jwtVerify(token,secret,{
        algorithms:["HS256"],
        issuer:ISSUER,
        audience:AUDIENCE
    })

    if (typeof payload.sub!=="string"){
        throw new AppError(
            "INvalid access token",
            401,
            ERROR_CODES.AUTHENTICATION_ERROR
        )
    }

    return {
        userId:payload.sub,
    }
    } catch (error) {
        if(error instanceof AppError){
            throw error
        }

        if (error instanceof joseErrors.JOSEError){
            throw new AppError(
                "Invalid or expired access token",
                401,
                ERROR_CODES.AUTHENTICATION_ERROR
            )
        }

        throw error
        
    }
}