import mongoose,{Schema} from "mongoose";

const requestSchema=new Schema(
    {
        collectionId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Collection",
            required:true,
            index:true
        },
        folderId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Folder",
            default:null,
        },
        name:{
            type:String,
            default:"New Request"
        },
        description:{
            type:String,
            default:""
        },
        method:{
            type:String,
            default:"GET"
        },
        url:{
            type:String,
            default:""
        },
        headers:{
            type:Schema.Types.Mixed,
            default:{}
        },
        body:{
            type:Schema.Types.Mixed,
            default:null
        },
        params:{
            type:Schema.Types.Mixed,
            default:{}
        },
    },{timestamps:true}
)
export const Request=mongoose.model("Request",requestSchema);