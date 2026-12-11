import {ApiError} from "../utils/ApiError.js";

const validateUrl=(url)=>{
    let validatedUrl;
    try{
        validatedUrl=new URL(url);
    }catch(error){
        throw new ApiError(400,"Invalid url")
    }

    //onlt http and https;
    if(!["http:","https:"].includes(validatedUrl.protocol)){
        throw new ApiError(400,"Invalid url protocol, only http and https are allowed")
    }
    const hostname=validatedUrl.hostname.toLowerCase();
    if(hostname==="localhost" || hostname==="127.0.0.1" || hostname==="[::1]" || hostname.endsWith(".localhost")){
        throw new ApiError(400,"LocalhostURLs strictly not allowed for security reasons")
    }
    return validatedUrl;
}



const executeHttpRequest=async({method,url,headers={},body,params={}})=>{
    try{
        const validateurl=validateUrl(url);

        Object.keys(params || {}).forEach((key)=>{
            validateurl.searchParams.append(key,params[key])
        })
        const options={
            method,
            headers:{
                "Content-Type":"application/json",
                ...headers
            },
            signal: AbortSignal.timeout(10000),
            redirect: "manual"
        }
        if(body!==null && body!==undefined && ["POST","PUT","PATCH"].includes(method.toUpperCase())){
            options.body=JSON.stringify(body)
        }
        const startTime=Date.now();
        const response=await fetch(validateurl,options);
        const endTime=Date.now();
        const responseTime=endTime-startTime;

        const responseText=await response.text();
        let responseData;

        try{
            responseData=JSON.parse(responseText)
        }catch(error){
            responseData=responseText
        }
        return {
            status: response.status,
            statusText: response.statusText,
            headers: Object.fromEntries(response.headers.entries()),
            data: responseData,
            responseTime
        }
    }catch(error){
        if(error instanceof ApiError){
            throw error;
        }
        if(error.name==="TimeoutError" || error.name==="AbortError"){
            throw new ApiError(504,"Request timeout");
        }
        throw new ApiError(502, error.message || "Something went wrong while executing the request");
    }
}
export {executeHttpRequest,validateUrl}