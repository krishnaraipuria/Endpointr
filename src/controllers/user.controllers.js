import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import { User } from "../models/user.models.js";
import {ApiResponse} from "../utils/ApiResponse.js"
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const generateAccessAndrefreshAccess= async(userId)=>{
        try{
            const user=await User.findById(userId)
            const accesstoken=await user.generateAccessToken()
            const refreshtoken=await user.generateRefreshToken()

            user.refreshToken=refreshtoken
            await user.save({validateBeforeSave: false})

            return {accesstoken,refreshtoken}
        }catch(error){
            throw new ApiError(500, "something went worng while generating refresh and access token")
        }
   }

const registerUser=asyncHandler(async(req,res)=>{
    const {fullname,email, username,password }=req.body
    const fields=[fullname,email, username,password];

    if(fields.some((field)=> !field || field.trim()===""))
        {
            throw new ApiError(400,"ALL fields are required!")
        }
    
    const Isexisteduser= await User.findOne({
        $or: [{username},{email}]
    })
    if(Isexisteduser){
        throw new ApiError(409, "User with email or username already exist")
    }

    const user= await User.create({
        username: username.toLowerCase(),
        email,
        fullname,
        password,
    })

    const createdUser= await User.findById(user._id).select(
        "-password -refreshToken"
    )
    if(!createdUser){
        throw new ApiError(500,"something wrong while registering the user")
    }

    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered successfully")
    )
})

export {registerUser}
