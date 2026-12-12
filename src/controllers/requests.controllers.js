import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Request} from "../models/requests.models.js"
import {Folder} from "../models/folder.models.js";
import {Collection} from "../models/collection.models.js";


const addRequestInCollections=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    let {name,description}=req.body;
    if(!name){
        name="New Request"
    }
    const user=req.user?._id;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const NewRequest=await Request.create({
        collectionId:collectionId,
        name:name,
        description:description,
    })
    res.status(201).json(new ApiResponse(201,NewRequest, "Request added successfully"))
})

const UpdateRequest=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    let{name,description,method,url,headers,body,params}=req.body;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!requestId){
        throw new ApiError(400, "RequestId is required")
    }
    const request=await Request.findByIdAndUpdate(
        requestId,
        {
            name:name,
            description:description,
            url:url,
            method:method,
            headers:headers,
            body:body,
            params:params
        }
    )
    if(!request){
        throw new ApiError(404, "Request not found")
    }
    res.status(200).json(new ApiResponse(200,request, "Request updated successfully"))
})
const deleteRequest=asyncHandler(async(req,res)=>{
    const {requestId,collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!requestId){
        throw new ApiError(400, "RequestId is required")
    }
    const request=await Request.findByIdAndDelete(requestId);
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
    if(!requestId){
        throw new ApiError(400, "RequestId is required")
    }
    const request=await Request.findById(requestId);
    if(!request){
        throw new ApiError(404, "Request not found")
    }
    res.status(200).json(new ApiResponse(200,request, "Request fetched successfully"))
})

const getAllRequestsByCollectionId=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    const requests=await Request.find({collectionId:collectionId});
    if(!requests){
        throw new ApiError(404, "Requests not found")
    }
    res.status(200).json(new ApiResponse(200,requests, "Requests fetched successfully"))
})

const AddNewrequestToFolder=asyncHandler(async(req,res)=>{
    const {folderId,collectionId}=req.params;
    let {name,description}=req.body;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!folderId){
        throw new ApiError(400, "FolderId is required")
    }
    const isExistingCollection=await Collection.findById(collectionId);
    if(!isExistingCollection){
        throw new ApiError(404, "Collection not found")
    }

    const isExistingFolder=await Folder.findById(folderId);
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
            folderId:folderId
        }
    )
    res.status(201).json(new ApiResponse(201,NewRequest, "Request added to folder successfully"))
})

export {addRequestInCollections,UpdateRequest,deleteRequest,getRequestById,getAllRequestsByCollectionId,AddNewrequestToFolder}