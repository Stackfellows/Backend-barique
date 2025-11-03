const express = require("express");
const CartModel = require("../models/Cart");
const ProductModel = require("../models/Product");
const createCartItem = async (req, res) => {
  const { userId, categoryName, title, price, type, size } = req.body;

  const cart = await CartModel.create({
    userId,
    categoryName,
    title,
    price,
    type,
    size,
  });
  res.send(cart);
};

const getCartItems = async (req, res) => {
  const allItems = await CartModel.find({});
  res.send(allItems);
};

const deleteCartItem = async (req, res) => {
  const deleteCartItem = await CartModel.findByIdAndDelete(req.params.id);
  res.send(`Item with id ${req.params.id} has been deleted`);
};
const updateCartItem = async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const updateCartItem = await CartModel.findByIdAndUpdate(id, body, {
    new: true,
  });
  res.send(updateCartItem);
};

module.exports = {
  createCartItem,
  getCartItems,
  deleteCartItem,
  updateCartItem,
};
