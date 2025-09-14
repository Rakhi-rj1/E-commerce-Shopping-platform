import '../models/connection.js';
import OrderSchemaModel from '../models/order.models.js';
import jwt from 'jsonwebtoken'
import rs from 'randomstring'
import url from 'url'



export var save=async (req,res,next)=>{
   var orderDetails=req.body;
   var orderList=await OrderSchemaModel.find();
   var l=orderList.length;
   var _id=l==0?1:orderList[l-1]._id+1;
   orderDetails={...orderDetails,"_id":_id};
try{
  var user=await OrderSchemaModel.create(orderDetails)
res.status(201).json({"status":true});
}
catch(err)
{
res.status(500).json({"status":false})
}
};

export var fetch=async (req,res,next)=>{
   var condition_object=url.parse(req.url,true).query;
   var orderList=await OrderSchemaModel.find(condition_object);
   var l=orderList.length;
   if(l!=0)
   return res.status(201).json(orderList);
  else
   return res.status(500).json({"result":"server error"});

}
