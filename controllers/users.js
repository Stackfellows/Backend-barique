const UserModel = require("../models/User"); 

const createUser = async (req, res) => {
  const {email} = req.body;
  const registeredUser = await UserModel.create({email})
  res.send(registeredUser);
};
const getUsers = async (req, res) => {
  const allUsers = await UserModel.find({});
  res.send(allUsers);
};

const deleteUser = async (req, res) => {
  const deleteUser = await UserModel.findByIdAndDelete(req.params.id);
  res.send(`User with id ${req.params.id} has been deleted`);
};

const updateUser = async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const updateUser = await UserModel.findByIdAndUpdate(id, body, { new: true });
  res.send(updateUser);
};

module.exports = { createUser, getUsers, deleteUser, updateUser };