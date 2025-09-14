import '../models/connection.js'
import ShopSchemaModel from '../models/shopping.models.js'
import url from 'url'


export var save= async(req,res,next)=>{
  var Details=req.body;
  var List=await ShopSchemaModel.find();
  var l=List.length;
  var _id=l==0?1:List[l-1]._id+1;

  Details={...Details,"_id":_id}
  try{
    var shop=await ShopSchemaModel.create(Details)
  res.status(201).json({"status":true});
  }
  catch(err)
  {
  res.status(500).json({"status":false})
  }
}
export var fetch=async (req,res,next)=>{
  var condition_object=url.parse(req.url,true).query;
  var userList=await ShopSchemaModel.find(condition_object);
  var l=userList.length;
  if(l!=0)
  return res.status(201).json(userList);
 else
  return res.status(500).json({"result":"server error"});

}
export var deleteUser=async(req,res,next)=>{
  var condition_object=req.body;
  var user = await ShopSchemaModel.find(condition_object);
  if(user.length!=0){
    let result = await ShopSchemaModel.deleteMany(condition_object); 
    if(result)
     return res.status(201).json({"msg":"success"});
    else
     return res.status(500).json({error: "Server Error"});
  }
  else
    return res.status(404).json({error: "ni mila fir se dhundh"}); 
}