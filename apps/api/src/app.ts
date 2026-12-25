import express from "express"
import { Request,Response } from "express"
import { errorHandler } from "./common/errors/error-handler"
import { notFound } from "./common/middleware/not-found"


const app = express()


app.use(express.json())





app.get("/health",(req:Request,res:Response)=>{
    res.status(200).json({
        success:true,
        message:"tenant-rag-api"
    })
})

app.use(notFound)

app.use(errorHandler)

export default app