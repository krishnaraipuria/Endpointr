import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {executeHttpRequest} from "../services/requestExecution.service.js"
import {ApiResponse} from "../utils/ApiResponse.js";
import {saveInHistory} from "../services/requestHistory.service.js";
import {
    findAllKeyPlaceholders,
    resolveAuthPlaceholders,
    resolveRequestPlaceholders
} from "../services/enviroment.service.js"

import {Request} from "../models/requests.models.js"; 
import {Collection} from "../models/collection.models.js"; 
import {decryptAuth,mergeAuth} from "../utils/requestAuth.js"; 

import {executeTests} from "../services/testExecution.service.js";

const executeRequest=asyncHandler(async(req,res)=>{
    const {method,url,headers,body,params,requestId,useSavedAuth=false,tests=[]}=req.body;
    const {enviromentId}=req.body;
    let {auth}=req.body;

    if(!method || !url){
        throw new ApiError(400,"Method and url are required");
    }
    if(!Array.isArray(tests)){
        throw new ApiError(400,"Tests must be an array");
    }
    if(typeof method!=="string" ||
        !["GET","POST","PUT","PATCH","DELETE","OPTIONS","HEAD"]
        .includes(method.toUpperCase())){
        throw new ApiError(400,"Invalid method");
    }

    const normalizedMethod=method.toUpperCase();

    if(typeof url!=="string" || url.trim()===""){
        throw new ApiError(400,"Invalid URL");
    }
    if(typeof useSavedAuth!=="boolean"){
        throw new ApiError(400,"Invalid useSavedAuth value");
    }

    if(useSavedAuth){
        if(!requestId){
            throw new ApiError(400,"Request ID is required");
        }

        const request=await Request.findById(requestId);

        if(!request){
            throw new ApiError(404,"Request not found");
        }

        const collection=await Collection.findOne({
            _id:request.collectionId,
            userId:req.user._id
        });

        if(!collection){
            throw new ApiError(404,"Request not found");
        }

        auth=auth!==undefined
            ?mergeAuth(auth,request.auth)
            :decryptAuth(request.auth);
    }
    const newUrl=await findAllKeyPlaceholders({userId:req.user._id,url:url,environmentId:enviromentId});
    const resolvedHeaders=await resolveRequestPlaceholders({
        userId:req.user._id,
        environmentId:enviromentId,
        value:headers
    });
    const resolvedBody=await resolveRequestPlaceholders({
        userId:req.user._id,
        environmentId:enviromentId,
        value:body
    });
    const resolvedParams=await resolveRequestPlaceholders({
        userId:req.user._id,
        environmentId:enviromentId,
        value:params
    });
    const resolvedAuth=await resolveAuthPlaceholders({
        userId:req.user._id,
        environmentId:enviromentId,
        auth:auth
    });

    const response=await executeHttpRequest({
        userId:req.user._id,
        method:normalizedMethod,
        url:newUrl,
        headers:resolvedHeaders,
        body:resolvedBody,
        params:resolvedParams,
        auth:resolvedAuth
    });

    if(!response){
        throw new ApiError(500,"Failed to execute the request");
    }
    const testResults=tests.length>0 ? executeTests(tests,response) : null;

    const history=await saveInHistory({
        userId:req.user._id,
        method:normalizedMethod,
        url:newUrl,
        sendData:{
            headers:resolvedHeaders || {},
            params:resolvedParams || {},
            body:resolvedBody ?? null
        },
        responseData:response.data,
        timeTaken:response.responseTime,
        statusCode:response.status,
        testResults:testResults
    });

    if(!history){
        throw new ApiError(500,"Failed to save request history");
    }

    return res.status(200).json(new ApiResponse(200,{
        status:response.status,
        statusText:response.statusText,
        url:newUrl,
        headers:response.headers,
        data:response.data,
        responseTime:response.responseTime,
        testResults:testResults
    },"Request executed successfully"));
})

export {executeRequest}