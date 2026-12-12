import {defaultPath,Cookie as ToughCookie} from 'tough-cookie'
import {Cookie} from "../models/cookie.models.js"
import { encryptionOfCookie,decryptionOfCookie} from "../utils/cookie.js";
const extractCookiesFromHeader = (setCookieHeaders,url)=>{
    const requestUrl=new URL(url);
    return setCookieHeaders.map(header => {
        const cookie = ToughCookie.parse(header);
        if(!cookie) return null;
        return {
            name: cookie.key,
            value: cookie.value,
            domain: cookie.domain || requestUrl.hostname,
            path: cookie.path || defaultPath(requestUrl.pathname),
            expiresAt: cookie.expiryDate(),
            secure: cookie.secure,
            httpOnly: cookie.httpOnly,
            sameSite: cookie.sameSite ?? null,
            hostOnly: !cookie.domain
        };
    }).filter(Boolean);
}

const saveCookies=async(userId,name,value,domain,path,expiresAt,secure,httpOnly,sameSite,hostOnly)=>{
    const cookie=await Cookie.findOne({userId:userId,name:name,domain:domain,path:path});
    if(expiresAt && expiresAt<new Date()){
        if(cookie){
            await Cookie.deleteOne({userId:userId,name:name,domain:domain,path:path});
            return null;
        }
        else{
            return null;
        }
    }
    if(cookie){
        cookie.value=encryptionOfCookie(value);
        cookie.expiresAt=expiresAt;
        cookie.secure=secure;
        cookie.httpOnly=httpOnly;
        cookie.sameSite=sameSite;
        cookie.hostOnly=hostOnly;
        await cookie.save();
    }
    else{
        const newCookie=new Cookie({
            userId:userId,
            name:name,
            value:encryptionOfCookie(value),
            domain:domain,
            path:path,
            expiresAt:expiresAt,
            secure:secure,
            httpOnly:httpOnly,
            sameSite:sameSite,
            hostOnly:hostOnly
        });
        await newCookie.save();
    }
    return {name,domain,path,expiresAt,secure,httpOnly,sameSite,hostOnly};
}
const getMatchingCookies=async(userId,url)=>{
    const requestUrl=new URL(url);
    const cookies=await Cookie.find({userId:userId});
    const matchingCookies=cookies.filter(cookie=>{
        const cookieDomain=cookie.domain.startsWith('.')?cookie.domain.slice(1):cookie.domain;
        const requestDomain=requestUrl.hostname;
        const domainMatch=requestDomain===cookieDomain || (requestDomain.endsWith(cookieDomain) && requestDomain[requestDomain.length-cookieDomain.length-1]==='.');
        const pathMatch=requestUrl.pathname.startsWith(cookie.path);
        const notExpired=!cookie.expiresAt || cookie.expiresAt>new Date();
        return domainMatch && pathMatch && notExpired;
    }
    );
    return matchingCookies;
}

const buildCookieHeader=(cookies)=>{
    return cookies.map(cookies=>{
        return `${cookies.name}=${decryptionOfCookie(cookies.value)}`;
    }).join('; ');
}

export {extractCookiesFromHeader,saveCookies,getMatchingCookies,buildCookieHeader}