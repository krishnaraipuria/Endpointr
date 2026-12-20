import {Router} from "express"
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {addRequestInCollections,UpdateRequest,deleteRequest,getRequestById,getAllRequestsByCollectionId,AddNewrequestToFolder,revealRequestAuth,showSensitiveAuth} from "../controllers/requests.controllers.js"

const router = Router()

router.use(verifyJWT);
router.route("/get/:collectionId/:requestId").get(getRequestById)

router.route("/add/:collectionId").post(addRequestInCollections)
router.route("/update/:collectionId/:requestId").patch(UpdateRequest)
router.route("/delete/:collectionId/:requestId").delete(deleteRequest)
router.route("/getAll/:collectionId").get(getAllRequestsByCollectionId)

router.route("/add/:collectionId/:folderId").post(AddNewrequestToFolder)
router.route("/reveal-auth/:collectionId/:requestId").get(revealRequestAuth)
router.route("/:collectionId/requests/:requestId/auth/reveal").post(showSensitiveAuth)
export default router