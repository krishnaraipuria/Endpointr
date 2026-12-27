import {ApiError} from "../utils/ApiError.js";

const evaluateAssertion=({actualValue,expectedValue,operator="equals"})=>{

    switch(operator){
        case "equals":
            return actualValue===expectedValue;
        case "notEquals":
            return actualValue!==expectedValue;
        case "greaterThan":
            return actualValue>expectedValue;
        case "lessThan":
            return actualValue<expectedValue;
        case "contains":
            return (typeof actualValue==="string" || Array.isArray(actualValue))
                && actualValue.includes(expectedValue);
        case "exists":
            return actualValue!==undefined && actualValue!==null;
        case "notExists":
            return actualValue===undefined || actualValue===null;
        case "typeOf":
            return (Array.isArray(actualValue)?"array":
                actualValue===null?"null":
                typeof actualValue)===expectedValue;
        case "greaterThanOrEqual":
            return actualValue>=expectedValue;
        case "lessThanOrEqual":
            return actualValue<=expectedValue;
        default:
            throw new ApiError(400,"Invalid operator");
    }
}

const getNestedValue=(obj,path)=>{
    if(!path) return obj;

    return path.split(".").reduce((value,key)=>{
        return value!=null && Object.hasOwn(value,key)
            ?value[key]:undefined;
    },obj);
}

const executeTests=(tests=[],response)=>{
    const testResults=Object.create(null);
    for(const test of tests){

        if(test.enabled===false){
            testResults[test.name]="Test is disabled";
            continue;
        }

        if(test.target==="statusCode"){

            testResults[test.name]=evaluateAssertion({
                actualValue:response.status,
                expectedValue:test.expectedValue,
                operator:test.operator
            });
        }
        else if(test.target==="statusText"){
            testResults[test.name]=evaluateAssertion({
                actualValue:response.statusText,
                expectedValue:test.expectedValue,
                operator:test.operator
            });
        }
        else if(test.target==="responseTime"){
            testResults[test.name]=evaluateAssertion({
                actualValue:response.responseTime,
                expectedValue:test.expectedValue,
                operator:test.operator
            });
        }
        else if(test.target==="responseBody"){
            try{
                const responseBody=typeof response.data==="object"?response.data:JSON.parse(response.data);
                testResults[test.name]=evaluateAssertion({
                    actualValue:getNestedValue(responseBody,test.field),
                    expectedValue:test.expectedValue,
                    operator:test.operator
                });
            }catch(error){
                testResults[test.name]=false;
            }
        }
        else if(test.target==="header"){
            testResults[test.name]=evaluateAssertion({
                actualValue:response.headers?.[test.field?.toLowerCase()],
                expectedValue:test.expectedValue,
                operator:test.operator
            });
        }
        else{
            throw new ApiError(400,"Invalid test target");
        }
    }
    return testResults;
}

export{executeTests}