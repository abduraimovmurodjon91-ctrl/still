import { rateLimit } from "express-rate-limit";
import { HttpError } from "../utils/httpError.js";
import { Request } from "express";

type LimiterOptions = {
    windowMs:number,
    limit:number,
    message:string,
    skipSuccessfulRequests?:boolean,
    skip?: (req:Request) => boolean
}

function createLimiter({message, ...options}:LimiterOptions) {
    return rateLimit({
        ...options,
        standardHeaders: "draft-7",
        legacyHeaders: false,
        handler: (_req, _res, next) => next(new HttpError(429, message))
    })
}


export const globalLimiter = createLimiter({
    windowMs:15 * 60 * 1000,
    limit:300,
    message:"Too many attemps, please try again later",
    skip: (req) => req.path.startsWith("/health")
})


export const authLimiter = createLimiter({
    windowMs:15 * 60 * 1000,
    limit:10,
    message: "Too many attemps, please try again later",
    skipSuccessfulRequests:true
})