import {Router} from 'express';
import {createFolder,getFoldersByCollection,getFolderById,deleteFolder,moveRequestToFolder,updateFolder} from "../controllers/folders.controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();

router.use(verifyJWT);

router.route('/createfolder/:collectionId').post(createFolder);
router.route('/:collectionId').get(getFoldersByCollection);
router.route('/folder/:folderId').get(getFolderById)
router.route('/folder/:folderId').delete(deleteFolder);
router.route('/move/:requestId/:folderId').put(moveRequestToFolder);
router.route('/folder/:folderId').patch(updateFolder);

export default router;