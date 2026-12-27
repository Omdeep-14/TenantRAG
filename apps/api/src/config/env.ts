import "dotenv/config"
import { AppError } from "../common/errors/app-error"
import { ERROR_CODES } from "../common/errors/error-codes"

function getRequiredEnv(key:string):string {
    const value = process.env[key]
    
    if(!value){
        throw new AppError(
            "Env value not found",
            404,
            ERROR_CODES.NOT_FOUND
            
        )
    }

    return value

}

const port = process.env.PORT
const jwtsecret= getRequiredEnv("JWT_SECRET")

if (Buffer.byteLength(jwtsecret, "utf8") < 32) {
    throw new Error("JWT_SECRET must be at least 32 bytes");
}

export const env = {
        NODE_ENV : process.env.NODE_ENV ?? "developmetn",
        PORT:port || 8000,
        DATABASE_URL:getRequiredEnv("DATABASE_URL"),
        JWT_SECRET:jwtsecret
        
    }