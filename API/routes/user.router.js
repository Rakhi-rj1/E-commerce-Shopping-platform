import express from "express"
var router=express.Router();
//to link controller
import * as UserController from "../controller/user.controller.js"
router.post("/save",UserController.save)
router.post("/login",UserController.login)  //lagana get tha kyuki fetch kar rahe he lekin get me password show ho jate he isliye post ka use kiya he taki data hide rahe
router.get("/fetch",UserController.fetch)
router.delete("/delete",UserController.deleteUser)
router.patch("/update",UserController.updateUser)

export default router;