import mongoose,{Schema} from "mongoose";

const environmentSchema=new Schema(
    {
        name:{
            type:String,
            required:true,
            default:"New Environment",
            trim:true
        },
        variables:{
            type:[
                {
                    key:{
                        type:String,
                        required:true
                    },
                    value:{
                        type:String,
                        required:true
                    },
                    enabled:{
                        type:Boolean,
                        default:false
                    },
                    sensitive:{
                        type:Boolean,
                        default:true
                    }
                }
            ],default:[]
        },
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            index:true
        }
    },{timestamps:true}
)

export const Environment=mongoose.model("Environment",environmentSchema);