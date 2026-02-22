import express from 'express'
import { register,login } from '../Controllers/user.js';

const router=express.Router();

//user register


//@api name :-- User Register
//@api method:-- post
//@api endppoint:-- /api/user/register
router.post('/register',register)

//user login 
// post api-/api/user/login/

router.post('/login',login)




export default router;