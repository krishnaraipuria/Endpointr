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
const loginUser=asyncHandler( async (req,res)=>{
    const {username,email,password}=req.body;
    if(!username && !email){
        throw new ApiError(400,"username or password is required");
    }
    
    const user = await User.findOne({
        $or: [{username}, {email}]
    })

    if(!user){
        throw new ApiError(404,"User does not exist")
    }

    const ispasswordvalid=await user.isPasswordCorrect(password);

    if(!ispasswordvalid){
        throw new ApiError(401,"Password incorrect!!")
    }

    
    const {accesstoken,refreshtoken}=await generateAccessAndrefreshAccess(user._id)
    //console.log(accesstoken)
    const loggedInuser= await User.findById(user._id).select(
        "-password -refreshToken"
    )

    const options ={
        httpOnly: true,
        secure:true
    }
    return res.status(200).cookie("accesstoken",accesstoken,options)
    .cookie("refreshtoken",refreshtoken,options)
    .json(
        new ApiResponse(200,{
            user:loggedInuser,accesstoken,refreshtoken

        },
            "User logged in Successfully!!"
        )
    )
})


const logoutUser= asyncHandler(async(req,res)=>{
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset:{
                refreshToken:1
            }
        },
        {
            new:true
        }
    )

    const options={
        httpOnly:true,
        secure:true
    }

    return res.status(200)
    .clearCookie("accesstoken",options)
    .clearCookie("refreshtoken",options)
    .json(
        new ApiResponse(200,{},"User logged Out!!!")
    )
})

const oauthLogin=asyncHandler(async(req,res)=>{
    const user=req.user; 
    if(!user){
        throw new ApiError(401,"OAuth authentication failed!!")
    }
    const {accesstoken,refreshtoken}=await generateAccessAndrefreshAccess(user._id)
    user.refreshToken=refreshtoken
    await user.save({validateBeforeSave:false});

    const options={
        httpOnly:true,
        secure:true
    }
    return res.status(200).cookie("accesstoken",accesstoken,options)
    .cookie("refreshtoken",refreshtoken,options)
    .redirect(process.env.FRONTEND_URL+"/dashboard");
})
const refreshAccessToken=asyncHandler(async(req,res)=>{
    
    const incomingRefreshToken=req.cookies.refreshtoken || req.body.refreshtoken
    // console.log(incomingRefreshToken)
    if(!incomingRefreshToken){
        throw new ApiError(401,"unauthorized request")
    }
    try {
        const decodedtoken=jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET)
    
        const user=await User.findById(decodedtoken?._id)
        if(!user){
            throw new ApiError(401,"Invalid refresh token!!")
        }
    
    
        if(incomingRefreshToken!==user?.refreshToken){
            throw new ApiError(401,"Refresh token is expired!!")
        }
        const options={
            httpOnly:true,
            secure:true
        }
    
        const {accesstoken,refreshtoken}=await generateAccessAndrefreshAccess(user._id)
        return res.status(200)
        .cookie("accesstoken",accesstoken,options)
        .cookie("refreshtoken",refreshtoken,options)
        .json(
            new ApiResponse(
                200,
                {accesstoken,refreshtoken},
                "Access token refreshed"
            )
        )
    } catch (error) {
        throw new ApiError(401,error?.message || "Invalid refersh token!!")
    }
})

export {registerUser,loginUser,logoutUser,refreshAccessToken,oauthLogin}
