import {ApiError} from "../utils/ApiError.js";
import {Collection} from "../models/collection.models.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Request} from "../models/requests.models.js"
import {Folder} from "../models/folder.models.js"

const createCollection=asyncHandler(async(req,res)=>{
    let {name, description}=req.body;

    const userId=req.user._id;
    if(!name){
        name="New Collection"
    }
    if(!userId){
        throw new ApiError(400, "User ID is required");
    }
    const collection=await Collection.create({
        name,
        description,
        userId:userId
    })
    res.status(201).json(new ApiResponse(201,collection, "Collection created successfully"))
})

const getCollections=asyncHandler(async(req,res)=>{
    const userId=req.user._id;
    if(!userId){
        throw new ApiError(400, "User ID is required");
    }
    const collections=await Collection.find({userId}).sort({createdAt:-1});
    res.status(200).json(new ApiResponse(200,collections, "Collections fetched successfully"))
})

const getCollectionById=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    const userId=req.user._id;
    if(!collectionId){
        throw new ApiError(400, "Collection ID is required");
    }
    if(!userId){
        throw new ApiError(400, "User ID is required");
    }
    const collection=await Collection.findOne({_id:collectionId, userId});
    if(!collection){
        throw new ApiError(404, "Collection not found");
    }
    res.status(200).json(new ApiResponse(200,collection, "Collection fetched successfully"))
})

const updateCollection=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    const userId=req.user._id;
    let {name, description}=req.body;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!userId){
        throw new ApiError(400, "User ID is required");
    }
    const collection=await Collection.findOne({_id:collectionId, userId});
    if(!collection){
        throw new ApiError(404, "Collection not found");
    }
    if(!name){
        name=collection.name;
    }
    if(!description){
        description=collection.description;
    }
    const updatedCollection=await Collection.findByIdAndUpdate(
        collectionId,
        {name, description},
        {new: true}
    );
    res.status(200).json(new ApiResponse(200, updatedCollection, "Collection updated successfully"));
})

const deleteCollection=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    const userId=req.user._id;
    if(!collectionId){
        throw new ApiError(400, "CollectionId is required")
    }
    if(!userId){
        throw new ApiError(400, "User ID is required");
    }
    const collection=await Collection.findOne({_id:collectionId, userId});
    if(!collection){
        throw new ApiError(404, "Collection not found");
    }
    await Collection.findByIdAndDelete(collectionId);
    await Request.deleteMany({collectionId:collectionId});
    await Folder.deleteMany({collectionId:collectionId});
    res.status(200).json(new ApiResponse(200, {}, "Collection deleted successfully"));
})


export {createCollection, getCollections, getCollectionById, updateCollection,deleteCollection};