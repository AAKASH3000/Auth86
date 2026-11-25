import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"Username must be unique"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email must be unique"],
    },
    password:{
        type:Password,
        required:[true,"Password is required"]
    }

});

const userModel= mongoose.model("User",userSchema);

export default userModel;