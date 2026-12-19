import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";
import {Collection} from "../models/collection.models.js";
import {exportCollection as exportCollectionService} from "../services/export.service.js";
import {importCollection as importCollectionService} from "../services/import.service.js";
import {Environment} from "../models/environment.models.js";

const exportCollection=asyncHandler(async(req,res)=>{
    const {collectionId}=req.params;
    const {environmentId}=req.query;
    if(!collectionId){
        throw new ApiError(400,"Collection ID is required");
    }
    if(environmentId){
        const EnvironmentData=await Environment.findOne({ _id: environmentId, userId: req.user._id });
        if(!EnvironmentData){
            throw new ApiError(404,"Environment not found");
        }
    }
    const collection=await Collection.findOne({ _id: collectionId, userId: req.user._id });
    if(!collection){
        throw new ApiError(404,"Collection not found");
    }
    const exportedData=await exportCollectionService({collectionId:collectionId,environmentId:environmentId,userId:req.user._id});
    return res.status(200).json(new ApiResponse(200,exportedData,"Collection exported successfully"));
})

// valid only postman format v2.1 for now;
const importCollections=asyncHandler(async(req,res)=>{
    const {collectionsJSON}=req.body;
    if(!collectionsJSON){
        throw new ApiError(400,"Collections JSON is required");
    }
    if(typeof collectionsJSON !== "string"){
        throw new ApiError(400,"Collections JSON must be a string");
    }
    let parsedData;
    try {
        parsedData=JSON.parse(collectionsJSON);
    } catch (error) {
        throw new ApiError(400,"Invalid JSON format");
    }
    if(!parsedData || typeof parsedData!=="object" ||
    Array.isArray(parsedData) || !Object.keys(parsedData).length){
        throw new ApiError(400,"Invalid or empty collection");
    }

    if(!parsedData.info?.name || !Array.isArray(parsedData.item)){
        throw new ApiError(400,"Invalid Postman collection format");
    }
    const {collection,warnings}=await importCollectionService({collectionsJSON:parsedData,userId:req.user._id});
    return res.status(200).json(new ApiResponse(200,{collection,warnings},warnings.length>0?"Collections imported with warnings":"Collections imported successfully"));
})
export {exportCollection, importCollections}