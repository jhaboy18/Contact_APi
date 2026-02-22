import { User } from "../Models/user.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

export const register=async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ message: "All fields are required" });
    }

let user=await User.findOne({email})

if(user) return res.json({message:"User Already Exists",Success:false})

  const haspassword=await bcrypt.hash(password,10)


     user = await User.create({
      name,
      email,
      password:haspassword,
    });

    res.json({
      message: "User Created Successfully",
      success: true,
      user,
    });

  
};


export const login=async(req,res)=>{

    const {email,password}=req.body;

    if ( !email || !password) {
      return res.json({ message: "All fields are required" });
    }

    const user=await User.findOne({email})
    if(!user) return res.json({message:"User Not exist",success:false})

    const validpassword=await bcrypt.compare(password,user.password)
    if(!validpassword) return res.json({message:"Invalid password",success:false})

      const token=jwt.sign({user_id:user._id},process.env.JWT,{
        expiresIn:'1d'
      })

        res.json({message:`Welcome ${user.name}`,token,success:true})

}