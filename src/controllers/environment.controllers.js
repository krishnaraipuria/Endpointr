import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";

import {Enviroment} from "../models/enviroment.models.js";

const createEnviroment=asyncHandler(async(req,res)=>{
    const {name}=req.body;
    if(!name){
        throw new ApiError(400,"Name is required");
    }
    if(name.trim()===""){
        throw new ApiError(400,"Name cannot be empty");
    }
    const enviroment=await Enviroment.create(
        {
            name:name,
            userId:req.user._id
        }
    )
    return res.status(201).json(new ApiResponse(201,enviroment,"Environment created successfully"))
})

// we cant push apikeys or sensitive data in directly in db; changes required;
const AddVariableInEnviroment=asyncHandler(async(req,res)=>{
    const {enviromentId}=req.params;
    const {key,value}=req.body;
    if(!enviromentId){
        throw new ApiError(400,"Enviroment ID is required");
    }
    const enviroment=await Enviroment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Enviroment not found");
    }
    enviroment.variables.push({key,value});
    await enviroment.save();
    return res.status(200).json(new ApiResponse(200,enviroment,"Variable added successfully"));
})

export {createEnviroment, AddVariableInEnviroment}