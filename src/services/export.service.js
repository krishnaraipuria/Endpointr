import {ApiError} from "../utils/ApiError.js";
import {Collection} from "../models/collection.models.js";
import {Folder} from "../models/folder.models.js";
import {Request} from "../models/requests.models.js";
import {Environment} from "../models/environment.models.js";
import {decryptionOfCookie as decryptionValue} from "../utils/cookie.js";
import {decryptAuth} from "../utils/requestAuth.js";

const safeAuthValue=(value)=>{
    if(typeof value==="string" && /^\{\{[^{}]+\}\}$/.test(value)){
        return value;
    }
    return "";
}

const exportAuth=(encryptedAuth)=>{
    const auth=decryptAuth(encryptedAuth);

    if(!auth || auth.type==="none"){
        return {
            type:"noauth"
        };
    }

    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:[
                {
                    key:"token",
                    value:safeAuthValue(auth.bearer.token),
                    type:"string"
                }
            ]
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:[
                {
                    key:"username",
                    value:safeAuthValue(auth.basic.username),
                    type:"string"
                },
                {
                    key:"password",
                    value:safeAuthValue(auth.basic.password),
                    type:"string"
                }
            ]
        };
    }
    else if(auth.type==="apikey"){
        return {
            type:"apikey",
            apikey:[
                {
                    key:"key",
                    value:auth.apikey.key,
                    type:"string"
                },
                {
                    key:"value",
                    value:safeAuthValue(auth.apikey.value),
                    type:"string"
                },
                {
                    key:"in",
                    value:auth.apikey.addTo,
                    type:"string"
                }
            ]
        };
    }

    throw new ApiError(400,"Invalid authentication type");
}

//postman format;
const convertRequest=(request)=>{
    return {
        name:request.name,
        request:{
            method:request.method,
            description:request.description,
            auth:exportAuth(request.auth),
            header:Object.entries(request.headers || {}).map(([key,value])=>({
                key:key,
                value:String(value)
            })),
            url:{
                raw:request.url,
                query:Object.entries(request.params || {}).map(([key,value])=>({
                    key:key,
                    value:String(value)
                }))
            },
            body:request.body!==null && request.body!==undefined
                ?{
                    mode:"raw",
                    raw:JSON.stringify(request.body,null,2),
                    options:{
                        raw:{language:"json"}
                    }
                }
                :undefined
        },
        response:[]
    };
}

const buildFolderTree=(folders,requests,parentId)=>{
    const tree=[];
    folders.filter(folder=>
        folder.parentFolderId?.toString()===parentId?.toString()
    ).forEach(folder=>{
        const folderNode={
            name:folder.name,
            description:folder.description,
            item:buildFolderTree(folders,requests,folder._id)
        };

        const folderRequests=requests.filter(request=>
            request.folderId?.toString()===folder._id.toString()
        );

        folderRequests.forEach(request=>{
            folderNode.item.push(convertRequest(request));
        });

        tree.push(folderNode);
    });

    return tree;
}

const exportCollection=async({collectionId,environmentId,userId})=>{

    let generatedCollection={
        info:{},
        item:[],
        variable:[]
    };

    const collection=await Collection.findOne({
        _id:collectionId,
        userId:userId
    });

    if(!collection){
        throw new ApiError(404,"Collection not found");
    }

    generatedCollection.info={
        _endpointr_id:collection._id.toString(),
        name:collection.name,
        description:collection.description,
        schema:"https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    };

    const folders=await Folder.find({collectionId:collectionId});
    const requests=await Request.find({collectionId:collectionId});

    generatedCollection.item=buildFolderTree(folders,requests,null);

    requests.filter(request=>!request.folderId).forEach(request=>{
        generatedCollection.item.push(convertRequest(request));
    });

    if(environmentId){
        const env=await Environment.findOne({
            _id:environmentId,
            userId:userId
        });

        if(!env){
            throw new ApiError(404,"Environment not found");
        }

        env.variables.forEach(variable=>{
            if(variable.enabled){
                generatedCollection.variable.push({
                    key:variable.key,
                    value:variable.sensitive
                        ?""
                        :decryptionValue(variable.value),
                    type:"string"
                });
            }
        });
    }

    return generatedCollection;
}

export {exportCollection}