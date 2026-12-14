import {Router} from 'express';
import {createFolder,getFoldersByCollection,getFolderById,deleteFolder,moveRequestToFolder,updateFolder,moveFolderintoAnother,duplicateRequest,getCollectionStructure,executeSavedRequest} from "../controllers/folders.controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router();

router.use(verifyJWT);

router.route('/createfolder/:collectionId').post(createFolder);
router.route('/:collectionId').get(getFoldersByCollection);
router.route('/folder/:folderId').get(getFolderById)
router.route('/folder/:folderId').delete(deleteFolder);
router.route('/move/:requestId/:folderId').put(moveRequestToFolder);
router.route('/folder/:folderId').patch(updateFolder);

router.route('/move-folder/:folderId/:targetFolderId').put(moveFolderintoAnother);
router.route('/duplicate-request/:requestId').post(duplicateRequest);
router.route('/collection-structure/:collectionId').get(getCollectionStructure);
router.route('/execute-request/:requestId').get(executeSavedRequest);

export default router;