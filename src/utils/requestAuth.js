import {encryptionOfCookie as encryptionValue,decryptionOfCookie as decryptionValue} from "./cookie.js";
import {applyAuthentication} from "../services/requestAuth.service.js";
import {ApiError} from "../utils/ApiError.js";

const encryptAuth=(auth)=>{
    if(!auth || auth.type==="none"){
        return {type:"none"};
    }
    applyAuthentication({auth,headers:{},params:{}});

    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:encryptionValue(auth.bearer.token)
            }
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:encryptionValue(auth.basic.username),
                password:encryptionValue(auth.basic.password)
            }
        };
    }
    else if(auth.type==="apikey"){
        return {
            type:"apikey",
            apikey:{
                key:auth.apikey.key,
                value:encryptionValue(auth.apikey.value),
                addTo:auth.apikey.addTo
            }
        };
    }
}

const decryptAuth=(auth)=>{
    if(!auth || auth.type==="none"){
        return {type:"none"};
    }
    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:decryptionValue(auth.bearer.token)
            }
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:decryptionValue(auth.basic.username),
                password:decryptionValue(auth.basic.password)
            }
        };
    }
    else if(auth.type==="apikey"){
        return {
            type:"apikey",
            apikey:{
                key:auth.apikey.key,
                value:decryptionValue(auth.apikey.value),
                addTo:auth.apikey.addTo
            }
        };
    }
    throw new ApiError(400,"Invalid authentication type");
}
const maskAuth=(auth)=>{
    if(!auth || auth.type==="none"){
        return {type:"none"};
    }
    if(auth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:"********"
            }
        };
    }
    else if(auth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:"********",
                password:"********"
            }
        };
    }
    else if(auth.type==="apikey"){
        return {
            type:"apikey",
            apikey:{
                key:auth.apikey.key,
                value:"********",
                addTo:auth.apikey.addTo
            }
        };
    }
    throw new ApiError(400,"Invalid authentication type");
}

const mergeAuth=(newAuth,existingAuth)=>{
    if(!newAuth || newAuth.type==="none"){
        return {type:"none"};
    }

    const oldAuth=existingAuth?.type===newAuth.type
        ?decryptAuth(existingAuth)
        :null;

    const resolveValue=(value,oldValue)=>{
        if(value==="********" || value===undefined){
            if(oldValue===undefined){
                throw new ApiError(400,"Authentication credential is required");
            }
            return oldValue;
        }
        return value;
    }

    if(newAuth.type==="bearer"){
        return {
            type:"bearer",
            bearer:{
                token:resolveValue(newAuth.bearer?.token,oldAuth?.bearer?.token)
            }
        };
    }
    else if(newAuth.type==="basic"){
        return {
            type:"basic",
            basic:{
                username:resolveValue(newAuth.basic?.username,oldAuth?.basic?.username),
                password:resolveValue(newAuth.basic?.password,oldAuth?.basic?.password)
            }
        };
    }
    else if(newAuth.type==="apikey"){
        return {
            type:"apikey",
            apikey:{
                key:newAuth.apikey?.key ?? oldAuth?.apikey?.key,
                value:resolveValue(newAuth.apikey?.value,oldAuth?.apikey?.value),
                addTo:newAuth.apikey?.addTo ?? oldAuth?.apikey?.addTo
            }
        };
    }

    throw new ApiError(400,"Invalid authentication type");
}
export {encryptAuth,decryptAuth,maskAuth,mergeAuth}