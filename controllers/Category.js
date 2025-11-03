// const categoryModel = require("../models/Category");
// const createCategory = async (req, res) => {
//   const { categoryName, subcategoryName } = req.body;

//   const category = await categoryModel.create({
//     categoryName,
//     subcategoryName,
//   });
//   res.send(category);
// };

// // const categoryDetails = async (req, res) => {
// //   const category = await categoryModel.finyById(req.params.id);
// //   res.send(category);
// // };
// const getCategories = async (req, res) => {
//   const allCategories = await categoryModel.find({});
//   res.send(allCategories);
// };
// const deleteCategory = async (req, res) => {
//   const deleteCategory = await categoryModel.findByIdAndDelete(req.params.id);
//   res.send(`Category with id ${req.params.id} has been deleted`);
// };
// const updateCategory = async (req, res) => {
//   const id = req.params.id;
//   const body = req.body;
//   const updatedCategory = await categoryModel.findByIdAndUpdate(id, body, {
//     new: true,
//   });
//   res.send(updatedCategory);
// };

// module.exports = {
//   createCategory,
//   getCategories,
//   deleteCategory,
//   updateCategory,
// };
