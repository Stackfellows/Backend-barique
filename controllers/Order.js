const OrderModel = require("../models/Order");
const createOrder = async (req, res) => {
  const {
   email,
 firstName,
 lastName,
 address,
 apartment,
 city,
 postalCode,
 phone,
 cardNumber,
 cardDate,
 cvv,
 cardUserName,
 billingAddress,
 billingCity,
 billingPostalCode
  } = req.body;
 
  const order = await OrderModel.create({
      email,
 firstName,
 lastName,
 address,
 apartment,
 city,
 postalCode,
 phone,
 cardNumber,
 cardDate,
 cvv,
 cardUserName,
 billingAddress,
 billingCity,
 billingPostalCode
  });
  res.send(order);
};

const getOrders = async (req, res) => {
  const allOrders = await OrderModel.find({});
  res.send(allOrders);
};
const deleteOrder = async (req, res) => {
  const deleteOrder = await OrderModel.findByIdAndDelete(req.params.id);
  res.send(`Order with id ${req.params.id} has been deleted`);
};
const updateOrder = async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const updateOrder = await OrderModel.findByIdAndUpdate(id, body, {
    new: true,
  });
  res.send(updateOrder);
};

module.exports = {
  createOrder,
  getOrders,
  deleteOrder,
  updateOrder,
};
