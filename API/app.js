import express from "express"
import bodyParser from "body-parser";
import cors from 'cors'
import fileUpload from "express-fileupload";
var app=express();

//to link router
import UserRouter from "./routes/user.router.js"
import ShopRouter from './routes/shopping.router.js'
import OrderRouter from './routes/order.router.js'
//to overcome cross origin problem
app.use(cors());
app.use(fileUpload());
//to extract body data from request 
//(POST , PUT , DELETE , PATCH)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

//route level middileware for url routing
app.use("/user",UserRouter);
app.use("/shopping",ShopRouter);
app.use("/order",OrderRouter);


app.listen(3001);
console.log("server invoked at link http://localhost:3001")