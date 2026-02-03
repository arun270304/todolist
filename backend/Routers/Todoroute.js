import express from "express"
import {createitem,getitem,getitemsall,updateItem,deleteitem}from '../controller/TodoControllers.js'
const router=express.Router();
router.get("/getall",getitemsall);
router.get("/get/:id",getitem);
router.post("/create",createitem);
router.put("/update/:id",updateItem);
router.delete("/delete/:id",deleteitem);

export default router;