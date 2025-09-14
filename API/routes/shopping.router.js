import express from "express"
import * as ShoppingController from "../controller/shopping.controller.js"
var router=express.Router();

router.post("/save",ShoppingController.save)
router.get("/fetch",ShoppingController.fetch)
router.delete("/delete",ShoppingController.deleteUser)


export default router;