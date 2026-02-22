import express from "express";
import mongoose from "mongoose";
import contactRouter from "./Routes/contact.js";
import userrouter from "./Routes/user.js";
import { config } from "dotenv";

// env config (sabse upar)
config({ path: ".env" });

const app = express();

// middleware
app.use(express.json());

// user router
app.use("/api/user", userrouter);

// contact router
app.use("/api/contact", contactRouter);

// home route
app.get("/", (req, res) => {
  res.json({ message: "This is home route working" });
});

// database connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDb connected Successfully");
  })
  .catch((err) => {
    console.log(err);
  });

// port
const port = process.env.PORT || 8080;

app.listen(port, () =>
  console.log(`Server is running on port ${port}`)
);