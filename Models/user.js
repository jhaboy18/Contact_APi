import mongoose from "mongoose";

const user_schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
     email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    
    CreatedAt:{
        type:Date,
        default:Date.now  
     }

  }

);

export const User=mongoose.model("User",user_schema)
