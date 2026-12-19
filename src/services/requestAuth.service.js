import {ApiError} from "../utils/ApiError.js";

const applyAuthentication=({auth,headers={},params={}})=>{
    if(!auth || auth.type==="none"){
        return {headers,params};
    }
    else if(auth.type==="bearer"){
        if(typeof auth.bearer?.token!=="string" || auth.bearer.token.trim()===""){
            throw new ApiError(400,"Bearer token is required");
        }
        headers["Authorization"]=`Bearer ${auth.bearer.token}`;
    }
    else if(auth.type==="basic"){
        if(typeof auth.basic?.username!=="string" || auth.basic.username.trim()==="" || typeof auth.basic?.password!=="string" || auth.basic.password.trim()===""){
            throw new ApiError(400,"Basic auth username and password are required");
        }

        if(auth.basic.username.includes(":")){ 
            throw new ApiError(400,"Username cannot contain a colon");
        }
        const basicAuthToken=Buffer.from(`${auth.basic.username}:${auth.basic.password}`).toString("base64");
        headers["Authorization"]=`Basic ${basicAuthToken}`;
    }
    else if(auth.type==="apikey"){
        if(typeof auth.apikey?.key!=="string" || auth.apikey.key.trim()==="" || typeof auth.apikey?.value!=="string"  || auth.apikey.value.trim()===""){
            throw new ApiError(400,"API key is required");
        }
        if(auth.apikey.addTo==="header"){
            headers[auth.apikey.key]=auth.apikey.value;
        }
        else if(auth.apikey.addTo==="query"){
            params[auth.apikey.key]=auth.apikey.value;
        }
        else{
            throw new ApiError(400,"Invalid API key placement");
        }
    }
    else{
        throw new ApiError(400,"Invalid authentication type");
    }
    return {headers,params};
}

export {applyAuthentication}