import {exportCollection, importCollections} from "../controllers/importExport.controllers.js"
import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);

router.route("/export/:collectionId").get(exportCollection)
router.route("/import").post(importCollections)

export default router