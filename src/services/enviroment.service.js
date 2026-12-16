import {ApiError} from "../utils/ApiError.js";
import {Environment} from "../models/environment.models.js";
import { encryptionOfCookie as encryptionValue,decryptionOfCookie as decryptionValue} from "../utils/cookie.js";

const resolvePlaceholders=({userId, enabledPlaceholders, url})=>{
    if(!userId){
        throw new ApiError(400,"User ID is required");
    }
    if(!enabledPlaceholders || Object.keys(enabledPlaceholders).length===0){
        return url;
    }
    return url.replace((/\{\{([^{}]+)\}\}/g),(match,key)=>{
        return enabledPlaceholders[key.trim()];
    })
}

const getEnabledVariables=async({userId})=>{
    const enviroments=await Environment.find({userId:userId});
    if(!enviroments || enviroments.length===0){
        return null;
    }
    const enabledVariables=Object.create(null);
    enviroments.forEach(enviroment=>{
        enviroment.variables.forEach(variable=>{
            if(variable.enabled){
                const decryptedValue=decryptionValue(variable.value);
                enabledVariables[variable.key]=decryptedValue;
            }
        })
    })
    return enabledVariables;
}
const findAllKeyPlaceholders=async({userId,url})=>{
    if(!userId){
        throw new ApiError(400,"User ID is required");
    }
    if(!url || url.trim()==="" || typeof url!=="string"){
        throw new ApiError(400,"URL is required");
    }
    const placeholderRegex=/\{\{([^{}]+)\}\}/g;
    const placeholders=[];
    let match;
    while((match=placeholderRegex.exec(url))!==null){
        placeholders.push(match[1].trim());
    }
    if(placeholders.length===0){
        return url;
    }
    const enabledVariables= await getEnabledVariables({userId:userId});
    if(!enabledVariables){
        throw new ApiError(400,"No enabled variables found for the user");
    }
    const enabledPlaceholders=Object.create(null);
    placeholders.forEach(placeholder=>{
        if(enabledVariables[placeholder]){
            enabledPlaceholders[placeholder]=enabledVariables[placeholder];
        }
        else{
            throw new ApiError(400,`No enabled variable found for the placeholder: ${placeholder}`);
        }
    })
    if(Object.keys(enabledPlaceholders).length===0){
        return url;
    }
    const resolveVariables=resolvePlaceholders({userId:userId,enabledPlaceholders:enabledPlaceholders,url:url});
    return resolveVariables;
}

export {findAllKeyPlaceholders}