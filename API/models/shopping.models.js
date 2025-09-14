import mongoose from "mongoose";
import uniqueValidator from 'mongoose-unique-validator'

const ShopSchema=mongoose.Schema({
    _id: Number,
  product: {
    type: String,
    required: [true,"Name is required"],
    lowercase: true,
    trim: true,
  },
  
  cost: {
    type: String,
    required: [true,"Cost is required"],
    
    trim: true
  },
  image:{
    type:String
  }
  
})
// Apply the uniqueValidator plugin to UserSchema.
ShopSchema.plugin(uniqueValidator);

// compile schema to model
const ShopSchemaModel=mongoose.model('shopping',ShopSchema);
export default ShopSchemaModel