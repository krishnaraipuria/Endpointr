import passport from 'passport';
import { User } from "../models/user.models.js";
import {Strategy as GoogleStrategy} from "passport-google-oauth20";
import crypto from "crypto";

// structured 
passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET,
    callbackURL:process.env.GOOGLE_CALLBACK_URL,
    state:true
  },async(accessToken, refreshToken, profile, cb)=>{
    try{
        let user=await User.findOne({googleId:profile.id});

        if(user){
            return done(null,user);
        }
        const email=profile.emails?[0]?.value?.toLowerCase():null;
        if(!email || !profile._json || !profile._json.email_verified){
            return done(null,false,{message:"Email not verified by Google. Please verify your email and try again."});
        }
        const existingUser=await User.findOne({email:email});
        if(existingUser){
            return done(null,false,{message:"Email already exists. Please login and link your Google account."});
        }
        let username=email.split("@")[0];
        while(await User.exists({username:username})){
            username=email.split("@")[0]+crypto.randomBytes(4).toString("hex");
        }
        const newUser=new User({
            username:username,
            fullname:profile.displayName || username,
            email:email,
            googleId:profile.id
        });
        await newUser.save();

        return done(null,newUser);
    }catch(error){
        return done(error,null);
    }
}));

export default passport;