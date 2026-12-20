import {Router} from "express"
import {createEnviroment, AddVariableInEnviroment, UpdateVariable, showSensitiveVariable, deleteVariable,getEnviromentsById,getAllEnviroments,getEnviromentsBykey,deleteEnviroment} from "../controllers/environment.controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);

router.route("/create").post(createEnviroment)
router.route("/add-variable/:enviromentId").post(AddVariableInEnviroment)
router.route("/update-variable/:enviromentId/:variableId").patch(UpdateVariable)
router.route("/show-sensitive-variable/:enviromentId/:variableId").get(showSensitiveVariable)
router.route("/delete-variable/:enviromentId/:variableId").delete(deleteVariable)
router.route("/get-environment/:enviromentId").get(getEnviromentsById)
router.route("/get-all").get(getAllEnviroments)
router.route("/get-by-key/:key").get(getEnviromentsBykey)

router.route("/delete/:enviromentId").delete(deleteEnviroment)
export default router