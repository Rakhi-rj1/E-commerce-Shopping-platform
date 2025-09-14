import mongoose from "mongoose";
import uniqueValidator from 'mongoose-unique-validator'

const OrderSchema=mongoose.Schema({
    _id: Number,
  name: {
    type: String,
    required: [true,"Name is required"],
    lowercase: true,
    trim: true,
  },
  email: {
    type: String,
    required: [true,"Email is required"],
    unique: true,
    lowercase: true,
    trim: true
  },
 
  mobile: {
    type: String,
    required: [true,"Mobile is required"],
    maxlength: 10,
    minlength:10,
    trim: true
  },
  address: {
    type: String,
    required: [true,"Address is required"],
    trim: true
  },
  country: {
    type: String,
    required: [true,"Country is required"],
    trim: true
  },
  city: {
    type: String,
    required: [true,"City is required"],
    trim: true
  },
  state: {
    type: String,
    required: [true,"state is required"],
    lowercase: true,
    trim: true,
  },
  pincode: {
    type: String,
    required: [true,"Pin code is required"],
    maxlength: 6,
    minlength:6,
    trim: true
  },
  product: {
    type: String,
    required: [true,"product is required"],
    lowercase: true,
    trim: true,
  },
  total: {
    type: String,
    required: [true,"total is required"],
    
    trim: true,
  },
  payment: {
    type: String,
    required: [true,"payment is required"],
    
    trim: true,
  },
})
// Apply the uniqueValidator plugin to UserSchema.
OrderSchema.plugin(uniqueValidator);

// compile schema to model
const OrderSchemaModel=mongoose.model('ub order',OrderSchema);
export default OrderSchemaModel