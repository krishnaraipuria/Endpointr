import {Router} from "express"
import {createEnviroment, AddVariableInEnviroment, UpdateVariable, showSensitiveVariable, deleteVariable,getEnviromentsById,getAllEnviroments} from "../controllers/environment.controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);

router.route("/create").post(createEnviroment)
router.route("/add-variable/:enviromentId").post(AddVariableInEnviroment)
router.route("/update-variable/:enviromentId").patch(UpdateVariable)
router.route("/show-sensitive-variable/:enviromentId").get(showSensitiveVariable)
router.route("/delete-variable/:enviromentId").delete(deleteVariable)
router.route("/get-environment/:enviromentId").get(getEnviromentsById)
router.route("/get-all").get(getAllEnviroments)

export default router