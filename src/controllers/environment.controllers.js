import {ApiError} from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiResponse} from "../utils/ApiResponse.js";

import {Environment} from "../models/environment.models.js";
import { encryptionOfCookie as encryptionValue,decryptionOfCookie as decryptionValue} from "../utils/cookie.js";

const response=(enviroment)=>{
    const result=enviroment.toObject();
    result.variables=result.variables.map(variable=>{
        if(variable.sensitive){
            return {
                _id:variable._id,
                key:variable.key,
                value:"********",
                enabled:variable.enabled,
                sensitive:variable.sensitive
            }
        }
        const decryptedValue=decryptionValue(variable.value);
        return {
            _id:variable._id,
            key:variable.key,
            value:decryptedValue,
            enabled:variable.enabled,
            sensitive:variable.sensitive
        }
    })
    return result;
}

const createEnviroment=asyncHandler(async(req,res)=>{
    const {name}=req.body;
    if(!name){
        throw new ApiError(400,"Name is required");
    }
    if(name.trim()===""){
        throw new ApiError(400,"Name cannot be empty");
    }
    const enviroment=await Environment.create(
        {
            name:name,
            userId:req.user._id
        }
    )
    return res.status(201).json(new ApiResponse(201,enviroment,"Environment created successfully"))
})

const AddVariableInEnviroment=asyncHandler(async(req,res)=>{
    const {enviromentId}=req.params;
    const {key,value,enabled=false,sensitive=true}=req.body;
    if(key===undefined || key.trim()===""){
        throw new ApiError(400,"Key is required");
    }
    if(value===undefined || value.trim()===""){
        throw new ApiError(400,"Value is required");
    }
    if(!enviromentId){
        throw new ApiError(400,"Enviroment ID is required");
    }
    if(typeof enabled!=="boolean" || typeof sensitive!=="boolean"){
        throw new ApiError(400,"Enabled and sensitive must be boolean values");
    }
    const enviroment=await Environment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Enviroment not found");
    }
    const existingVariable=enviroment.variables.find(variable=>variable.key===key);
    if(existingVariable){
        throw new ApiError(409,"Variable with the same key already exists");
    }

    const encryptedValue=encryptionValue(value);
    enviroment.variables.push({key:key.trim(),value:encryptedValue,enabled,sensitive});
    await enviroment.save();

    const result=response(enviroment);
    return res.status(200).json(new ApiResponse(200,result,"Variable added successfully"));
})

const UpdateVariable=asyncHandler(async(req,res)=>{
    const {enviromentId,variableId}=req.params;
    const {key,value,enabled,sensitive}=req.body;
    if(!enviromentId){
        throw new ApiError(400,"Environment ID is required");
    }
    const enviroment=await Environment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Environment not found");
    }
    const existingVariable=enviroment.variables.find(variable=>variable._id.toString()===variableId);
    if(!existingVariable){
        throw new ApiError(404,"variable not found");
    }
    if(key!==undefined && key.trim()!==""){
        const duplicateVariable=enviroment.variables.find(variable=>variable.key===key && variable._id.toString()!==variableId);
        if(duplicateVariable){
            throw new ApiError(409,"Variable with the same key already exists");
        }
        existingVariable.key=key.trim();
    }
    if(value!==undefined && value!=="********"){
        existingVariable.value=encryptionValue(value);
    }
    if(enabled!==undefined && typeof enabled==="boolean"){
        existingVariable.enabled=enabled;
    }
    if(sensitive!==undefined && typeof sensitive==="boolean"){
        existingVariable.sensitive=sensitive;
    }
    await enviroment.save();

    const result=response(enviroment);
    return res.status(200).json(new ApiResponse(200,result,"Variable updated successfully"));
})

const showSensitiveVariable=asyncHandler(async(req,res)=>{
    const {enviromentId,variableId}=req.params;
    if(!enviromentId){
        throw new ApiError(400,"Environment ID is required");
    }
    if(!variableId){
        throw new ApiError(400,"Variable ID is required");
    }
    const enviroment=await Environment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Environment not found");
    }
    const variable=enviroment.variables.find(variable=>variable._id.toString()===variableId);
    if(!variable){
        throw new ApiError(404,"Variable not found");
    }
    const decryptedValue=decryptionValue(variable.value);
    return res.status(200).json(new ApiResponse(200,{_id:variable._id,key:variable.key,value:decryptedValue,enabled:variable.enabled,sensitive:variable.sensitive},"Sensitive variable fetched successfully"));
})

const deleteVariable=asyncHandler(async(req,res)=>{
    const {enviromentId,variableId}=req.params;
    if(!enviromentId){
        throw new ApiError(400,"Environment ID is required");
    }
    if(!variableId){
        throw new ApiError(400,"Variable ID is required");
    }
    const enviroment=await Environment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Environment not found");
    }
    const variable=enviroment.variables.find(variable=>variable._id.toString()===variableId);
    if(!variable){
        throw new ApiError(404,"Variable not found");
    }
    const variableIndex=enviroment.variables.findIndex(variable=>variable._id.toString()===variableId);
    if(variableIndex===-1){
        throw new ApiError(404,"Variable not found");
    }
    enviroment.variables.splice(variableIndex,1);
    await enviroment.save();
    const result=response(enviroment);
    return res.status(200).json(new ApiResponse(200,result,"Variable deleted successfully"));
})

const getEnviromentsById=asyncHandler(async(req,res)=>{
    const {enviromentId}=req.params;
    if(!enviromentId){
        throw new ApiError(400,"Environment ID is required");
    }
    const enviroment=await Environment.findOne(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Environment not found");
    }
    const result=response(enviroment);
    return res.status(200).json(new ApiResponse(200,result,"Environment fetched successfully"));
})

const getAllEnviroments=asyncHandler(async(req,res)=>{
    const enviroments=await Environment.find({userId:req.user._id}).sort({createdAt:-1});
    const result=enviroments.map(enviroment=>response(enviroment));

    return res.status(200).json(new ApiResponse(200,result,"All environments fetched successfully"));
})

const getEnviromentsBykey=asyncHandler(async(req,res)=>{
    const {key}=req.params;
    if(!key){
        throw new ApiError(400,"Key is required");
    }
    const enviroments=await Environment.find({userId:req.user._id,"variables.key":key}).sort({createdAt:-1});
    const result=enviroments.map(enviroment=>response(enviroment));
    return res.status(200).json(new ApiResponse(200,result,"Environments fetched successfully"));
})

const deleteEnviroment=asyncHandler(async(req,res)=>{
    const {enviromentId}=req.params;
    if(!enviromentId){
        throw new ApiError(400,"Environment ID is required");
    }
    const enviroment=await Environment.findOneAndDelete(
        {
            userId:req.user._id,
            _id:enviromentId,
        }
    )
    if(!enviroment){
        throw new ApiError(404,"Environment not found");
    }
    return res.status(200).json(new ApiResponse(200,enviroment,"Environment deleted successfully"));
})
export {createEnviroment, AddVariableInEnviroment, UpdateVariable, showSensitiveVariable, deleteVariable,getEnviromentsById,getAllEnviroments,getEnviromentsBykey,deleteEnviroment}