import express from 'express'
import { Deletecontactbyid, getallcontact, getcontactbyid, newcontact, updatecontactbyid } from '../Controllers/contact.js';
import { isAuthenticated } from '../Middleware/Auth.js';

const router=express.Router();


// for new contact

router.post('/new',isAuthenticated,newcontact)

//for getting all contact

router.get('/',getallcontact)

// get contact by id
router.get('/:id',getcontactbyid)

//update contact by id

router.put('/:id',updatecontactbyid)

//delete contact by id

router.delete('/:id',Deletecontactbyid)





export default router;