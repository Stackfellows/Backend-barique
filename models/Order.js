const mongoose = require("mongoose");
const OrderSchema = mongoose.Schema({
 email:String,
 firstName:String,
 lastName:String,
 address:String,
 apartment:String,
 city:String,
 postalCode:Number,
 phone:Number,
 cardNumber:Number,
 cardDate:Date,
 cvv:Number,
 cardUserName:String,
 billingAddress:String,
 billingCity:String,
 billingPostalCode:Number
});
const OrderModel = mongoose.model("order", OrderSchema);
module.exports = OrderModel;
