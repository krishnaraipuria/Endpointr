import {getHistory,deleteHistory,deleteAllHistory} from "../controllers/history.controllers.js"
import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);


router.route("/get").get(getHistory)
router.route("/delete/:historyId").delete(deleteHistory)
router.route("/delete-all").delete(deleteAllHistory)

export default router