import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Collection} from "../models/collection.models.js";
import {Folder} from "../models/folder.models.js";
import { Request } from "../models/requests.models.js";
import {executeHttpRequest} from "../services/requestExecution.service.js";

const createFolder=asyncHandler(async(req,res)=>{
    const {name,description}=req.body;
    const {collectionId}=req.params;
    const {parentFolderId}=req.body;
    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    });
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    if(parentFolderId){
        const parentFolder=await Folder.findOne({
            _id:parentFolderId,
            collectionId:collectionId
        });
        if(!parentFolder){
            throw new ApiError(404,"Parent folder not found");
        }
        if(parentFolder.collectionId.toString()!==collectionId){
            throw new ApiError(400,"Parent folder does not belong to the specified collection");
        }
    }
    const folder=await Folder.create(
        {
            name:name||"New Folder",
            description:description||"",
            parentFolderId:parentFolderId||null,
            collectionId:collectionId
        }
    )
    if(!folder){
        throw new ApiError(500,"Failed to create folder");
    }
    return res.status(201).json(new ApiResponse(201,folder,"Folder created successfully"));
})


const getFoldersByCollection=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    const collection=await Collection.findOne({
        _id:collectionId,
        userId:req.user._id
    });
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    const folders=await Folder.find({collectionId:collectionId});
    return res.status(200).json(
        new ApiResponse(200,folders,"Folders retrieved successfully")
    )
})

const getFolderById=asyncHandler(async(req,res)=>{
    const {folderId}=req.params;
    if(!folderId){
        throw new ApiError(400,"Folder ID is required");
    }
    const folder=await Folder.findById(folderId);
    if(!folder){
        throw new ApiError(404,"Folder not found");
    }
    return res.status(200).json(
        new ApiResponse(200,folder,"Folder retrieved successfully")
    )
})

const deleteFolder=asyncHandler(async(req,res)=>{
    const {folderId}=req.params;
    if(!folderId){
        throw new ApiError(400,"Folder ID is required");
    }
    const folder=await Folder.findById(folderId);
    if(!folder){
        throw new ApiError(404,"Folder not found");
    }
    await Request.deleteMany({folderId:folderId});
    await Folder.deleteMany({parentFolderId:folderId});
    await folder.deleteOne();
    return res.status(200).json(
        new ApiResponse(200,null,"Folder and its subfolders and requests deleted successfully")
    )
})


const moveRequestToFolder=asyncHandler(async(req,res)=>{
    const {requestId,folderId}=req.params;
    if(!requestId){
        throw new ApiError(400,"Request ID is required");
    }
    if(!folderId){
        throw new ApiError(400,"Folder ID is required");
    }
    const existingRequest=await Request.findById(requestId);
    if(!existingRequest){
        throw new ApiError(404,"Request not found");
    }

    const folder=await Folder.findById(folderId);
    if(!folder){
        throw new ApiError(404,"Folder not found");
    }

    existingRequest.folderId=folderId;
    await existingRequest.save();

    return res.status(200).json(
        new ApiResponse(200,existingRequest,"Request moved to folder successfully")
    )
})

const updateFolder=asyncHandler(async(req,res)=>{
    const {folderId}=req.params;
    const {name,description}=req.body;
    if(!folderId){
        throw new ApiError(400,"Folder ID is required");
    }
    const folder=await Folder.findById(folderId);
    if(!folder){
        throw new ApiError(404,"Folder not found");
    }
    if(name!==undefined && name.trim()!==""){
        folder.name=name;
    }
    if(description!==undefined && description.trim()!==""){
        folder.description=description;
    }
    await folder.save();
    return res.status(200).json(
        new ApiResponse(200,folder,"Folder updated successfully")
    )
})

const moveFolderintoAnother=asyncHandler(async(req,res)=>{
    const {folderId,targetFolderId}=req.params;
    if(!folderId){
        throw new ApiError(400,"Folder ID is required");
    }
    if(!targetFolderId){
        throw new ApiError(400,"Target Folder ID is required");
    }

    if(folderId===targetFolderId){
        throw new ApiError(400,"Cannot move a folder into itself");
    }

    const folder=await Folder.findById(folderId);
    if(!folder){
        throw new ApiError(404,"Folder not found");
    }
    const targetFolder=await Folder.findById(targetFolderId);
    if(!targetFolder){
        throw new ApiError(404,"Target folder not found");
    }
    if(folder.collectionId.toString()!==targetFolder.collectionId.toString()){
        throw new ApiError(400,"Folders belong to different collections");
    }

    let currentFolder=targetFolder;
    while(currentFolder?.parentFolderId){
        if(currentFolder.parentFolderId.toString()===folderId){
            throw new ApiError(400,"Circular nesting is not allowed");
        }
        currentFolder=await Folder.findById(currentFolder.parentFolderId);
    }

    folder.parentFolderId=targetFolderId;
    await folder.save();

    return res.status(200).json(
        new ApiResponse(200,folder,"Folder moved successfully")
    )
})

const duplicateRequest=asyncHandler(async(req,res)=>{
    const {requestId}=req.params;
    if(!requestId){
        throw new ApiError(400,"Request ID is required");
    }
    const request=await Request.findById(requestId);
    if(!request){
        throw new ApiError(404,"Request not found");
    }
    const collection=await Collection.findOne(
        {
            _id:request.collectionId,
            userId:req.user._id
        }
    )

    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    const duplicatedRequest=await Request.create(
        {
            name:request.name+" (Copy)",
            description:request.description,
            method:request.method,
            url:request.url,
            headers:request.headers,
            body:request.body,
            params:request.params,
            collectionId:request.collectionId,
            folderId:request.folderId,
            auth:request.auth
        }
    )
    return res.status(201).json(
        new ApiResponse(201,duplicatedRequest,"Request duplicated successfully")
    )
})

const getCollectionStructure=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    const collection=await Collection.findOne(
        {
            _id:collectionId,
            userId:req.user._id
        }
    );
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    const folders=await Folder.find({collectionId:collectionId});
    const requests=await Request.find({collectionId:collectionId});
    return res.status(200).json(
        new ApiResponse(200,{collection,folders,requests},"Collection structure retrieved successfully")
    )
})

const executeSavedRequest=asyncHandler(async(req,res)=>{
    const {requestId}=req.params;
    if(!requestId){
        throw new ApiError(400,"Request ID is required");
    }
    const request=await Request.findById(requestId);
    if(!request){
        throw new ApiError(404,"Request not found");
    }
    const response=await executeHttpRequest(
        {
            userId:req.user._id,
            method:request.method,
            url:request.url,
            headers:request.headers,
            body:request.body,
            params:request.params,
            auth:request.auth
        }
    );
    return res.status(200).json(
        new ApiResponse(200,{
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            data: response.data,
            responseTime: response.responseTime
        },"Request executed successfully")
    )
})

export {createFolder,getFoldersByCollection,getFolderById,deleteFolder,moveRequestToFolder,updateFolder,moveFolderintoAnother,duplicateRequest,getCollectionStructure,executeSavedRequest}