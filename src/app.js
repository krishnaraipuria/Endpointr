import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import { errorHandler } from "./middlewares/error.middleware.js";
import session from "express-session";

const app=express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit:"50kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized: false,
}))

import healthcheckRouter from "./routes/healthcheck.routes.js"
import userRouter from "./routes/user.routes.js"
import requestRouter from "./routes/request.routes.js"
import historyRouter from "./routes/history.routes.js"
import collectionRouter from "./routes/collection.routes.js"
import requestsRouter from "./routes/requests.routes.js"
import cookieRouter from "./routes/cookie.routes.js"
import folderRouter from "./routes/folders.routes.js"
import enviromentRouter from "./routes/enviroment.routes.js"
import importExportRouter from "./routes/importExport.routes.js"

app.use("/api/v1/healthcheck", healthcheckRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/request", requestRouter)
app.use("/api/v1/history", historyRouter)
app.use("/api/v1/collections", collectionRouter)
app.use("/api/v1/requests", requestsRouter)
app.use("/api/v1/cookies", cookieRouter)
app.use("/api/v1/folders", folderRouter)
app.use("/api/v1/environments", enviromentRouter)
app.use("/api/v1/import-export", importExportRouter)

app.use(errorHandler);

export {app}