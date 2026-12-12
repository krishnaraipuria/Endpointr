import {ApiError} from "../utils/ApiError.js";
import {extractCookiesFromHeader,saveCookies,getMatchingCookies,buildCookieHeader} from "./cookieManager.service.js";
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



const executeHttpRequest=async({userId,method,url,headers={},body,params={}})=>{
    try{
        const validateurl=validateUrl(url);

        Object.keys(params || {}).forEach((key)=>{
            validateurl.searchParams.append(key,params[key])
        })
        const cookies=await getMatchingCookies(userId,validateurl.href);
        const cookieHeader=buildCookieHeader(cookies);
        const requestHeaders= new Headers(headers);

        if(body!==null && body!==undefined && !requestHeaders.has("Content-Type")){
            requestHeaders.set("Content-Type","application/json")
        }
        if(cookieHeader && !requestHeaders.has("Cookie")){
            requestHeaders.set("Cookie",cookieHeader);
        }
        const options={
            method,
            headers:requestHeaders,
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

        const setCookieHeaders=response.headers.getSetCookie();

        const extractedCookies=extractCookiesFromHeader(setCookieHeaders,validateurl.href);

        for(const cookie of extractedCookies){
            await saveCookies(userId,cookie.name,cookie.value,cookie.domain,cookie.path,cookie.expiresAt,cookie.secure,cookie.httpOnly,cookie.sameSite,cookie.hostOnly)
            // console.log("cookie:", cookie.name);
        }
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