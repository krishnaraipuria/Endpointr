import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {executeHttpRequest} from "../services/requestExecution.service.js"
import {ApiResponse} from "../utils/ApiResponse.js";
import {saveInHistory} from "../services/requestHistory.service.js";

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
        userId:req.user._id,
        method:normalizedMethod,
        url,
        headers,
        body,
        params
    })
    if(!response){
        throw new ApiError(500,"Failed to execute the request")
    }
    const data=response.data;
    const history = await saveInHistory({
    userId: req.user._id,
    method: normalizedMethod,
    url,
    sendData: {
        headers: headers || {},
        params: params || {},
        body: body ?? null
    },
    responseData: response.data,
    timeTaken: response.responseTime,
    statusCode: response.status
    });
    if(!history){
        throw new ApiError(500,"Failed to save request history")
    }
    return res.status(200).json( new ApiResponse(200, {
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            data: response.data,
            responseTime: response.responseTime
        }, "Request executed successfully")
    );
})

export {executeRequest}