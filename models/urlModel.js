import { Schema,model } from "mongoose";
const urlSchema = new Schema(
    {
        shortId:{
            type:String,
            required:true,
            unique:true
        },
        redirectUrl:{
            type:String,
            required:true
        },
        visitHistory:[
            {
                timestamps : { type : Number}
            }
        ]
    },
    {
        timestamps:true
    }
)
export const urlModel=model("url",urlSchema)