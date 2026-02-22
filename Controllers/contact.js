import { contact } from "../Models/contact.js";

// get all contact
export const getallcontact = async (req, res) => {
  const usercontact = await contact.find();

  if (usercontact.length === 0)
    return res.json({ message: "No contact exist", success: false });

  res.json({ message: "All contact fetched", usercontact, success: true });
};

// create new contact
export const newcontact = async (req, res) => {
  const { name, email, phone, type } = req.body;

  if (!name || !email || !phone || !type)
    return res.json({ message: "All fields are required", success: false });

  const savecontact = await contact.create({
    name,
    email,
    phone,
    type,
    user:req.user
  });

  res.json({
    message: "Contact saved successfully",
    savecontact,
    success: true,
  });
};

// update contact by id
export const updatecontactbyid = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;

  const updatedcontact = await contact.findByIdAndUpdate(
    id,
    { name, email, phone, type },
    { new: true }
  );

  if (!updatedcontact)
    return res.json({ message: "No contact exist", success: false });

  res.json({
    message: "Contact updated successfully",
    updatedcontact,
    success: true,
  });
};



// Delete 
export const Deletecontactbyid = async (req, res) => {
  const id = req.params.id;
 

  const deletecontactbyid = await contact.findByIdAndDelete(id)

  if (!deletecontactbyid)
    return res.json({ message: "No contact exist", success: false });

  res.json({
    message: "Contact Dee=leted successfully",
   
    success: true,
  });
};







// get contact by id
export const getcontactbyid = async (req, res) => {
  const id = req.params.id;

  const usercontact = await contact.findById(id);

  if (!usercontact)
    return res.json({ message: "No contact found", success: false });

  res.json({
    message: "Contact fetched",
    usercontact,
    success: true,
  });
};