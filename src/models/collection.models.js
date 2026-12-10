import mongoose,{Schema} from "mongoose";

const collectionSchema=new Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            index:true
        },
        description:{
            type:String,
            default:"",
        },
        name:{
            type:String,
            required:true,
        },
    },{timestamps:true}
)
export const Collection=mongoose.model("Collection",collectionSchema);