import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Collection} from "../models/collection.models.js";
import {Folder} from "../models/folder.models.js";
import { Request } from "../models/requests.models.js";

const createFolder=asyncHandler(async(req,res)=>{
    const {name,description}=req.body;
    const {collectionId}=req.params;
    const {parentFolderId}=req.body;
    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    const collection=await Collection.findById(collectionId);
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    if(parentFolderId){
        const parentFolder=await Folder.findById(parentFolderId);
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
    const collection=await Collection.findById(collectionId);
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

export {createFolder,getFoldersByCollection,getFolderById,deleteFolder,moveRequestToFolder,updateFolder}