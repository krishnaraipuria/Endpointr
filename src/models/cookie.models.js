import mongoose,{Schema} from "mongoose";

const cookieSchema=new Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            index:true
        },
        name:{
            type:String,
            required:true
        },
        value:{
            type:String,
            required:true
        },
        domain:{
            type:String,
            required:true,
            lowercase:true
        },
        path:{
            type:String,
            required:true,
            default:"/"
        },
        expiresAt:{
            type:Date,
            default:null
        },
        secure:{
            type:Boolean,
            default:false
        },
        httpOnly:{
            type:Boolean,
            default:false
        },
        sameSite:{
            type:String,
            default:null,
            enum:["Strict","Lax","None",null]
        },
        hostOnly:{
            type:Boolean,
            default:true
        }
    },{timestamps:true}
)

cookieSchema.index({userID:1,domain:1,name:1,path:1},{unique:true});

export const Cookie=mongoose.model("Cookie",cookieSchema);