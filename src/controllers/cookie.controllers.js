import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Cookie} from "../models/cookie.models.js"
import { encryptionOfCookie,decryptionOfCookie} from "../utils/cookie.js";

const addCookie=asyncHandler(async(req,res)=>{
    const {name,value,domain,path,expiresAt,secure,httpOnly,sameSite,hostOnly}=req.body;
    if(!name || typeof value !== "string" || !domain){
        throw new ApiError(400,"Required fields are missing");
    }
    if(sameSite && !["strict","lax","none"].includes(sameSite)){
        throw new ApiError(400,"Invalid sameSite value. Allowed values are 'strict','lax', or'none'");
    }
    const existingCookie=await Cookie.findOne({userId:req.user._id,name:name,domain:domain});
    if(existingCookie){
        throw new ApiError(409,"Cookie with the same name and domain already exists kindly use update api to update the cookie");
    }
    const encryptedValue=encryptionOfCookie(value);
    const newCookie=await Cookie.create({
        userId:req.user._id,
        name,
        value:encryptedValue,
        domain,
        path,
        expiresAt,
        secure,
        httpOnly,
        sameSite,
        hostOnly
    });
    newCookie.value=value;
    return res.status(201).json(new ApiResponse(201,newCookie,"Cookie added successfully"));
})

const getAllCookies=asyncHandler(async(req,res)=>{
    const cookies=await Cookie.find({userId:req.user._id});
    for(const cookie of cookies){
        cookie.value=decryptionOfCookie(cookie.value);
    }
    return res.status(200).json(new ApiResponse(200,cookies,"Cookies retrieved successfully"));
})
const getCookieByDomain=asyncHandler(async(req,res)=>{
    const {domain}=req.query;
    if(!domain){
        throw new ApiError(400,"Domain is required");
    }
    const cookies=await Cookie.find({userId:req.user._id,domain:domain});
    if(cookies.length===0){
        throw new ApiError(404,"No cookies found for the specified domain");
    }
    for(const cookie of cookies){
        cookie.value=decryptionOfCookie(cookie.value);
    }
    return res.status(200).json(new ApiResponse(200,cookies,"Cookies retrieved successfully"));
})

const updateCookie=asyncHandler(async(req,res)=>{
    const {name,value,domain,path,expiresAt,secure,httpOnly,sameSite,hostOnly}=req.body;
    if(!name || !domain){
        throw new ApiError(400,"Required fields are missing");
    }
    const cookie=await Cookie.findOne({userId:req.user._id,name:name,domain:domain});
    if(!cookie){
        throw new ApiError(404,"Cookie not found");
    }
    if(value!==undefined){
        cookie.value=encryptionOfCookie(value);
    }
    if(path!==undefined){
        cookie.path=path;
    }
    if(expiresAt!==undefined){
        cookie.expiresAt=expiresAt;
    }
    if(secure!==undefined){
        cookie.secure=secure;
    }
    if(httpOnly!==undefined){
        cookie.httpOnly=httpOnly;
    }
    if(sameSite!==undefined){
        cookie.sameSite=sameSite;
    }
    if(hostOnly!==undefined){
        cookie.hostOnly=hostOnly;
    }
    await cookie.save();
    cookie.value=value!==undefined?value:decryptionOfCookie(cookie.value);
    return res.status(200).json(new ApiResponse(200,cookie,"Cookie updated successfully"));
})

const deleteCookie=asyncHandler(async(req,res)=>{
    const {name,domain}=req.body;
    if(!name || !domain){
        throw new ApiError(400,"Required fields are missing");
    }
    const cookie=await Cookie.findOneAndDelete({userId:req.user._id,name:name,domain:domain});
    if(!cookie){
        throw new ApiError(404,"Cookie not found");
    }
    cookie.value=decryptionOfCookie(cookie.value);
    return res.status(200).json(new ApiResponse(200,cookie,"Cookie deleted successfully"));
})

const deleteAllCookies=asyncHandler(async(req,res)=>{
    const userId=req.user._id;
    const result=await Cookie.deleteMany({userId:userId});
    return res.status(200).json(new ApiResponse(200,result,"All cookies deleted successfully"));
})

const deleteCookiesByDomain=asyncHandler(async(req,res)=>{
    const {domain}=req.query;
    if(!domain){
        throw new ApiError(400,"Domain is required");
    }
    const result=await Cookie.deleteMany({userId:req.user._id,domain:domain});
    return res.status(200).json(new ApiResponse(200,result,"Cookies deleted successfully for the specified domain"));
})

const deleteCookieById=asyncHandler(async(req,res)=>{
    const {cookieId}=req.params;
    if(!cookieId){
        throw new ApiError(400,"Cookie ID is required");
    }
    const cookie=await Cookie.findOneAndDelete({_id:cookieId,userId:req.user._id});
    if(!cookie){
        throw new ApiError(404,"Cookie not found");
    }
    return res.status(200).json(new ApiResponse(200,cookie,"Cookie deleted successfully"));
})

export { addCookie,getAllCookies,getCookieByDomain,updateCookie,deleteCookie,deleteAllCookies,deleteCookiesByDomain,deleteCookieById};