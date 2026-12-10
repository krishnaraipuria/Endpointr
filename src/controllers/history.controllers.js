import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js"
import {RequestHistory} from "../models/requestHistory.models.js"


const getHistory=asyncHandler(async(req,res)=>{
    const {page=1,limit=10}=req.query;
    const skip=(Number(page)-1)*Number(limit);
    const history=await RequestHistory.find({userId:req.user._id}).sort({createdAt:-1}).skip(skip).limit(Number(limit));
    if(!history){
        throw new ApiError(404,"No history found for the user")
    }
    return res.status(200).json(new ApiResponse(200,history,"Request history fetched successfully"))
})

const deleteHistory=asyncHandler(async(req,res)=>{
    const {historyId}=req.params;

    if(!historyId){
        throw new ApiError(400,"historyId is required")
    }
    const history=await RequestHistory.findOneAndDelete({_id:historyId,userId:req.user._id});
    if(!history){
        throw new ApiError(404,"No history found for the user with the given historyId")
    }
    return res.status(200).json(new ApiResponse(200,history,"Request history deleted successfully"))
})

const deleteAllHistory=asyncHandler(async(req,res)=>{

    const history=await RequestHistory.deleteMany({userId:req.user._id});
    if(!history){
        throw new ApiError(404,"No history found for the user")
    }
    return res.status(200).json(new ApiResponse(200,history,"All request history deleted successfully"))
})

export {getHistory,deleteHistory,deleteAllHistory}