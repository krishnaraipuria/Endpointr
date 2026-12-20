import {ApiError} from "../utils/ApiError.js";
import {Collection} from "../models/collection.models.js";
import {Folder} from "../models/folder.models.js";
import {Request} from "../models/requests.models.js";
import {Environment} from "../models/environment.models.js";
import {encryptionOfCookie as encryptionValue} from "../utils/cookie.js";

const importAuth=(auth,requestName,warnings)=>{
    if(!auth || auth.type==="noauth"){
        return {type:"none"};
    }

    const getValue=(items,key)=>{
        return String(
            items?.find(item=>item.key===key)?.value ?? ""
        );
    }

    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:encryptionValue(getValue(auth.bearer,"token"))
            }
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:encryptionValue(getValue(auth.basic,"username")),
                password:encryptionValue(getValue(auth.basic,"password"))
            }
        };
    }
    else if(auth.type==="apikey"){
        const addTo=getValue(auth.apikey,"in") || "header";

        if(!["header","query"].includes(addTo)){
            warnings.push({
                requestName:requestName,
                authType:auth.type,
                message:"Invalid API key placement. Authentication skipped."
            });

            return {type:"none"};
        }

        return {
            type:"apikey",
            apikey:{
                key:getValue(auth.apikey,"key"),
                value:encryptionValue(getValue(auth.apikey,"value")),
                addTo:addTo
            }
        };
    }

    warnings.push({
        requestName:requestName,
        authType:auth.type,
        message:"Unsupported authentication type. Request imported without authentication."
    });

    return {type:"none"};
}

const buildFolderTree=async({
    items,
    collectionId,
    parentFolderId,
    warnings,
    inheritedAuth=null
})=>{
    for(const item of items){
        if(item.item && Array.isArray(item.item)){
            const folder=await Folder.create({
                name:item.name,
                description:item.description || "",
                collectionId:collectionId,
                parentFolderId:parentFolderId
            });
            await buildFolderTree({
                items:item.item,
                collectionId:collectionId,
                parentFolderId:folder._id,
                warnings,
                inheritedAuth:item.auth ?? inheritedAuth
            });
        }else{
            if(!item.request){
                throw new ApiError(400,"Invalid request format");
            }
            const headers=Object.fromEntries(
                (item.request.header || [])
                    .filter(header=>!header.disabled)
                    .map(header=>[header.key,header.value])
            );

            const url=typeof item.request.url==="string"
                ?item.request.url
                :item.request.url?.raw || "";

            const params=Object.fromEntries(
                (item.request.url?.query || [])
                    .filter(param=>!param.disabled)
                    .map(param=>[param.key,param.value])
            );
            let body=null;

            if(item.request.body && !item.request.body.disabled){
                if(item.request.body.mode==="raw"){
                    const raw=item.request.body.raw;

                    if(raw && raw.trim()!==""){
                        try{
                            body=JSON.parse(raw);
                        }catch(error){
                            throw new ApiError(400,`Invalid JSON body in ${item.name}`);
                        }
                    }
                }
                else{
                    warnings.push({
                        requestName:item.name,
                        bodyMode:item.request.body.mode,
                        message:"Unsupported body format. Request imported without body."
                    });
                }
            }
            const auth=importAuth(
                item.request.auth ?? inheritedAuth,
                item.name,
                warnings
            );

            await Request.create({
                name:item.name,
                description:item.request.description || item.description || "",
                method:item.request.method || "GET",
                url:url,
                headers:headers, 
                body:body, 
                params:params,
                auth:auth, 
                collectionId:collectionId,
                folderId:parentFolderId
            });
        }
    }
    return;
}

const importVariables=async({variables,userId,name})=>{
    const envVariables=variables.map(variable=>{
        return {
            key:variable.key,
            value:encryptionValue(String(variable.value ?? "")),
            enabled:variable.enabled ?? !variable.disabled,
            sensitive:variable.sensitive ?? true
        }
    })
    const environment=await Environment.create({
        name:name,
        variables:envVariables,
        userId:userId
    })
    return environment;
}
// only accept postman format v2.1 for now;
const importCollection=async({collectionsJSON,userId})=>{
    if(!collectionsJSON || !collectionsJSON.info || !collectionsJSON.item){
        throw new ApiError(400,"Invalid collection format");
    }

    if(!collectionsJSON.item || !Array.isArray(collectionsJSON.item)){
        throw new ApiError(400,"Invalid collection format");
    }
    if(typeof collectionsJSON.info.name!=="string" ||
        !collectionsJSON.info.name.trim()){
        throw new ApiError(400,"Collection name is required");
    }
    if(collectionsJSON.info.schema!==
        "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"){
        throw new ApiError(400,"Unsupported collection format");
    }

    const collection=await Collection.create({
        name:collectionsJSON.info.name,
        description:collectionsJSON.info.description || "",
        userId:userId
    });
    const warnings=[];
    await buildFolderTree({
        items:collectionsJSON.item,
        collectionId:collection._id,
        parentFolderId:null,
        warnings,
        inheritedAuth:collectionsJSON.auth ?? null
    });

    if(collectionsJSON.variable &&
        Array.isArray(collectionsJSON.variable) &&
        collectionsJSON.variable.length>0){

        await importVariables({
            variables:collectionsJSON.variable,
            userId:userId,
            name:collectionsJSON.info.name || "Imported Environment"
        });
    }
    return {collection,warnings};
}

export {importCollection}
