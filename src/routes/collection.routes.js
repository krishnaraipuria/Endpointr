import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {createCollection, getCollections, getCollectionById, updateCollection,deleteCollection} from "../controllers/collection.controllers.js"
const router = Router()

router.use(verifyJWT);

router.route("/create").post(createCollection)
router.route("/get").get(getCollections)
router.route("/get/:collectionId").get(getCollectionById)
router.route("/update/:collectionId").patch(updateCollection)
router.route("/delete/:collectionId").delete(deleteCollection)


export default router