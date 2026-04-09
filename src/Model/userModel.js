import mongoose, { trusted } from "mongoose";
const {Schema} = mongoose

const userSchema = new Schema({
    Name:{
        type: String,
        required: true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:String,
    token:String,
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    },
    phone:{
        type: String,
        default: "N/A"
    },
    avatar:{
        type: String,
        default: null
    },
    bio:{
        type: String,
        default: ""
    },
    joinedDate:{
        type: String,
        default: () => new Date().toISOString().split('T')[0]
    }
},{timestamps:true})

const User = mongoose.model("User",userSchema)
export default User