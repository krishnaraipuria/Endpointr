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

const getEnabledVariables=async({userId,environmentId})=>{
    if(!environmentId){
        throw new ApiError(400,"No environment selected");
    }

    const environment=await Environment.findOne({
        _id:environmentId,
        userId:userId
    });

    if(!environment){
        throw new ApiError(404,"Environment not found");
    }
    const enabledVariables=Object.create(null);

    environment.variables.forEach(variable=>{
        if(variable.enabled){
            enabledVariables[variable.key]=decryptionValue(variable.value);
        }
    });
    return enabledVariables;
}
const findAllKeyPlaceholders=async({userId,url,environmentId})=>{
    if(!userId){
        throw new ApiError(400,"User ID is required");
    }

    if(typeof url!=="string"){
        throw new ApiError(400,"Invalid placeholder input");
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
    const enabledVariables=await getEnabledVariables({userId:userId,environmentId:environmentId});
    if(!enabledVariables){
        throw new ApiError(400,"No enabled variables found for the user");
    }
    const enabledPlaceholders=Object.create(null);
    placeholders.forEach(placeholder=>{
        if(Object.hasOwn(enabledVariables,placeholder)){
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

const resolveRequestPlaceholders=async({userId,environmentId,value})=>{
    if(typeof value==="string"){
        return findAllKeyPlaceholders({userId,url:value,environmentId});
    }
    if(Array.isArray(value)){
        return Promise.all(value.map(item=>resolveRequestPlaceholders({
            userId,
            environmentId,
            value:item
        })));
    }
    if(value && typeof value==="object"){
        const resolvedEntries=await Promise.all(
            Object.entries(value).map(async([key,nestedValue])=>[
                key,
                await resolveRequestPlaceholders({userId,environmentId,value:nestedValue})
            ])
        );
        return Object.fromEntries(resolvedEntries);
    }
    return value;
}

const resolveAuthPlaceholders=async({userId,environmentId,auth})=>{
    if(!auth || auth.type==="none"){
        return {type:"none"};
    }

    const resolve=async(value)=>{
        if(typeof value!=="string"){
            throw new ApiError(400,"Invalid authentication credential");
        }

        return await findAllKeyPlaceholders({
            userId:userId,
            url:value,
            environmentId:environmentId
        });
    }

    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:await resolve(auth.bearer?.token)
            }
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:await resolve(auth.basic?.username),
                password:await resolve(auth.basic?.password)
            }
        };
    }
    else if(auth.type==="apikey"){
        return {
            type:"apikey",
            apikey:{
                key:await resolve(auth.apikey?.key),
                value:await resolve(auth.apikey?.value),
                addTo:auth.apikey?.addTo
            }
        };
    }

    throw new ApiError(400,"Invalid authentication type");
}
export {findAllKeyPlaceholders,resolveAuthPlaceholders,resolveRequestPlaceholders}