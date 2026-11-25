import userModel from '../models/user.model.js';
import crypto from 'crypto';

export async function register(req,res){
    const {username,email,password} = req.body;

    const isAlradyRegistered = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    });


    if(isAlradyRegistered){
        return res.status(409).json({message:"USer arlady registered"});
    }

    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

    const user= await userModel.create({
        username,
        email,
        password:hashedPassword
    })


}