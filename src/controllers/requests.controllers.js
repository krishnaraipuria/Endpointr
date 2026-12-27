import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Request} from "../models/requests.models.js"
import {Folder} from "../models/folder.models.js";
import {Collection} from "../models/collection.models.js";
import {encryptAuth,decryptAuth,maskAuth,mergeAuth} from "../utils/requestAuth.js";

const addRequestInCollections=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    let {name,description,tests=[]}=req.body;
    if(!name){
        name="New Request"
    }
    const user=req.user?._id;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    })
    if(!collection){
        throw new ApiError(404, "Collection not found")
    }
    if(!Array.isArray(tests)){
        throw new ApiError(400,"Tests must be an array");
    }
    const NewRequest=await Request.create({
        collectionId:collectionId,
        name:name,
        description:description,
        tests:tests
    })
    res.status(201).json(new ApiResponse(201,NewRequest, "Request added successfully"))
})

const UpdateRequest=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    let {name,description,method,url,headers,body,params,auth,tests}=req.body;

    if(!collectionId){
        throw new ApiError(400,"CollectionId is required")
    }
    if(!requestId){
        throw new ApiError(400,"RequestId is required")
    }
    if(tests!==undefined && !Array.isArray(tests)){
        throw new ApiError(400,"Tests must be an array");
    }

    const collection=await Collection.findOne({ 
        _id:collectionId,
        userId:req.user._id
    });

    if(!collection){
        throw new ApiError(404,"Collection not found");
    }

    const existingRequest=await Request.findOne({
        _id:requestId,
        collectionId:collectionId
    });

    if(!existingRequest){
        throw new ApiError(404,"Request not found");
    }

    const request=await Request.findOneAndUpdate( 
        {
            _id:requestId,
            collectionId:collectionId
        },
        {
            name:name,
            description:description,
            url:url,
            method:method,
            headers:headers,
            body:body,
            params:params,
            ...(tests!==undefined && {tests:tests}),
            ...(auth!==undefined && {
                auth:encryptAuth(mergeAuth(auth,existingRequest.auth))
            })
        },
        {
            new:true,
            runValidators:true
        }
    )

    if(!request){
        throw new ApiError(404,"Request not found")
    }

    const safeRequest={
        ...request.toObject(),
        auth:maskAuth(request.auth)
    }

    return res.status(200).json(
        new ApiResponse(200,safeRequest,"Request updated successfully")
    )
})
const deleteRequest=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    })
    if(!collection){
        throw new ApiError(404, "Collection not found")
    }
    if(!requestId){
        throw new ApiError(400, "RequestId is required")
    }
    const request=await Request.findOneAndDelete({
        _id:requestId,
        collectionId:collectionId
    });
    if(!request){
        throw new ApiError(404, "Request not found")
    }
    res.status(200).json(new ApiResponse(200,request, "Request deleted successfully"))
})

const getRequestById=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    })
    if(!collection){
        throw new ApiError(404, "Collection not found")
    }
    if(!requestId){
        throw new ApiError(400, "RequestId is required")
    }
    const request=await Request.findOne({
        _id:requestId,
        collectionId:collectionId
    });
    if(!request){
        throw new ApiError(404, "Request not found")
    }
    const safeRequest={
        ...request.toObject(),
        auth:maskAuth(request.auth)
    }
    return res.status(200).json(new ApiResponse(200,safeRequest, "Request fetched successfully"))
})

const getAllRequestsByCollectionId=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    });
    if(!collection){
        throw new ApiError(404, "Collection not found")
    }
    const requests=await Request.find({collectionId:collectionId});
    if(!requests){
        throw new ApiError(404, "Requests not found")
    }    
    const safeRequests=requests.map(request=>{
        return {
            ...request.toObject(),
            auth:maskAuth(request.auth)
       }
    })
    return res.status(200).json(new ApiResponse(200,safeRequests, "Requests fetched successfully"))
})

const AddNewrequestToFolder=asyncHandler(async(req,res)=>{
    const {folderId,collectionId}=req.params;
    let {name,description,tests=[]}=req.body;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!folderId){
        throw new ApiError(400, "FolderId is required")
    }
    if(!Array.isArray(tests)){
        throw new ApiError(400,"Tests must be an array");
    }
    const isExistingCollection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    });
    if(!isExistingCollection){
        throw new ApiError(404, "Collection not found")
    }

    const isExistingFolder=await Folder.findOne({
        _id:folderId,
        collectionId:collectionId
    });
    if(!isExistingFolder){
        throw new ApiError(404, "Folder not found")
    }
    if(!name){
        name="New Request"
    }
    const NewRequest=await Request.create(
        {
            name:name,
            description:description,
            collectionId:collectionId,
            folderId:folderId,
            tests:tests
        }
    )
    res.status(201).json(new ApiResponse(201,NewRequest, "Request added to folder successfully"))
})

const revealRequestAuth=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    if(!collectionId || !requestId){
        throw new ApiError(400,"CollectionId and RequestId are required");
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    })
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }

    const request=await Request.findOne({
        _id:requestId,
        collectionId:collectionId
    })

    if(!request){
        throw new ApiError(404,"Request not found");
    }

    const auth=decryptAuth(request.auth);

    return res.status(200)
        .set("Cache-Control","no-store")
        .json(new ApiResponse(200,auth,"Authentication retrieved successfully"));
})

const showSensitiveAuth=asyncHandler(async(req,res)=>{
    const {collectionId,requestId}=req.params;

    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    if(!requestId){
        throw new ApiError(400,"Request ID is required");
    }

    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    });

    if(!collection){
        throw new ApiError(404,"Collection not found");
    }

    const request=await Request.findOne({
        _id:requestId,
        collectionId:collectionId
    });

    if(!request){
        throw new ApiError(404,"Request not found");
    }

    const auth=decryptAuth(request.auth);

    return res.status(200)
        .set("Cache-Control","no-store")
        .json(new ApiResponse(
            200,auth,"Authentication fetched successfully"
        ));
})
export {addRequestInCollections,UpdateRequest,deleteRequest,getRequestById,getAllRequestsByCollectionId,AddNewrequestToFolder,revealRequestAuth,showSensitiveAuth}