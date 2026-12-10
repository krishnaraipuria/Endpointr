import {Router} from "express"
import {executeRequest} from "../controllers/request.controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);

router.route("/execute").post(
    executeRequest
)

export default router