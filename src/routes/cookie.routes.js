import { addCookie,getAllCookies,getCookieByDomain,updateCookie,deleteCookie,deleteAllCookies,deleteCookiesByDomain,deleteCookieById} from "../controllers/cookie.controllers.js";
import {Router} from "express"
import {verifyJWT} from "../middlewares/auth.middleware.js";

const router = Router()

router.use(verifyJWT);

router.route("/add").post(
    addCookie
)
router.route("/getAll").get(
    getAllCookies
)

router.route("/getByDomain").get(getCookieByDomain)
router.route("/update").patch(updateCookie)
router.route("/delete").delete(deleteCookie)
router.route("/deleteAll").delete(deleteAllCookies)
router.route("/deleteByDomain").delete(deleteCookiesByDomain)
router.route("/deleteById/:cookieId").delete(deleteCookieById)

export default router