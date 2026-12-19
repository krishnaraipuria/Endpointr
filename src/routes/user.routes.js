import {Router} from "express"
import {registerUser,loginUser,logoutUser,refreshAccessToken,oauthLogin} from "../controllers/user.controllers.js"
import passport from "../config/passport.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
const router = Router()


router.route("/register").post(
    registerUser
)

router.route("/login").post(
    loginUser
)

router.route("/logout").post(
    verifyJWT,
    logoutUser
)

router.route("/refresh-token").post(
    refreshAccessToken
)

router.route("/auth/google").get(
    passport.authenticate("google",{
        scope:["profile","email"],
        session:false
    })
)

router.route("/auth/google/callback").get(
    passport.authenticate("google",{
        session:false,
        failureRedirect:process.env.FRONTEND_URL+"/login"
    }),
    oauthLogin
)
export default router