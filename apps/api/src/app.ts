import express from "express"
import { Request,Response } from "express"
import { errorHandler } from "./common/errors/error-handler"
import { notFound } from "./common/middleware/not-found"
import authRoutes from "./modules/auth/auth.routes";
import cookieParser from "cookie-parser"


const app = express()


app.use(express.json())
app.use(cookieParser())

app.use("/api/v1/auth", authRoutes);





app.get("/health",(req:Request,res:Response)=>{
    res.status(200).json({
        success:true,
        message:"tenant-rag-api"
    })
})

app.use(notFound)

app.use(errorHandler)

export default app