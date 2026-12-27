import {RequestHistory} from "../models/requestHistory.models.js";
import {ApiError} from "../utils/ApiError.js";

const saveInHistory=async({userId, method, url, sendData, responseData, timeTaken, statusCode,testResults})=> {
    if (!userId || !method || !url ||
        timeTaken === undefined || statusCode === undefined) {
        throw new ApiError(400, "Required history details are missing");
    }
    const history = await RequestHistory.create({
        userId,
        method,
        url,
        sendData,
        responseData,
        timeTaken,
        statusCode,
        testResults
    });
    
    if (!history) {
        throw new ApiError(500, "Failed to save request history");
    }

    return history;
};

export { saveInHistory };
