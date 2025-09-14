import express from "express"
var router=express.Router();
//to link controller
import * as OrderController from "../controller/order.controller.js"
router.post("/save",OrderController.save)
//router.post("/login",UserController.login)  //lagana get tha kyuki fetch kar rahe he lekin get me password show ho jate he isliye post ka use kiya he taki data hide rahe
router.get("/fetch",OrderController.fetch)
//router.delete("/delete",UserController.deleteUser)
//router.patch("/update",UserController.updateUser)

export default router;