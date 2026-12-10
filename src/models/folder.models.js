import mongoose,{Schema} from "mongoose";

const folderSchema=new Schema(
    {
        collectionId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Collection",
            required:true,
            index:true
        },
        parentFolderId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Folder",
            default:null,
        },
        name:{
            type:String,
            default:"New Folder"
        },
        description:{
            type:String,
            default:""
        }
    },{timestamps:true}
)

export const Folder=mongoose.model("Folder",folderSchema);