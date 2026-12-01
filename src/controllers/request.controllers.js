import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import {executeHttpRequest} from "../services/requestExecution.service.js"
import {ApiResponse} from "../utils/ApiResponse.js"

const executeRequest=asyncHandler(async(req,res)=>{
    const {method,url,headers,body,params}=req.body;
    if(!method || !url){
        throw new ApiError(400,"Method and url are required")
    }
    if(!["GET","POST","PUT","PATCH","DELETE","OPTIONS","HEAD"].includes(method.toUpperCase())){
        throw new ApiError(400,"Invalid method")
    }
    const normalizedMethod=method.toUpperCase();
    
    const response=await executeHttpRequest({
        method:normalizedMethod,
        url,
        headers,
        body,
        params
    })
    const data=await response.json();
    return res.status(200).json(
        new ApiResponse(200,data,"Request executed successfully")
    )
})

export {executeRequest}