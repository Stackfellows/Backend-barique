const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const productRouter = require("./routes/product");
const userRouter = require("./routes/user");
const orderRouter = require("./routes/order");
const cartRouter = require("./routes/cart");
const path = require("path");
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(`Database connected successfully`);
  })
  .catch((err) => {
    console.log(err);
  });

app.use(cors());
app.use(express.json());

// app.use("/uploads", express.static("uploads"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/", productRouter);
app.use("/", userRouter);
app.use("/", orderRouter);
app.use("/", cartRouter);

const port = process.env.PORT;

// const CartSchema = mongoose.Schema({});
// const CartModel = mongoose.model("cart", CartSchema);

// app.post("/cart", async (req, res) => {
//   const cart = await new CartModel({});

//   await cart.save();
//   res.send(cart);
// });

// app.get("/cart", async (req, res) => {
//   const cartDetails = await CartModel.find({});
//   res.send(cartDetails);
// });

// app.delete("/cart/:id", async (req, res) => {
//   const deleteCartItem = await CartModel.findByIdAndDelete(req.params.id);
//   res.send(`Cart item with id ${req.params.id} has been deleted`);
// });

// app.patch("/cart/:id", async (req, res) => {
//   const id = req.params.id;
//   const body = req.body;
//   const updateCart = await CartModel.findByIdAndUpdate(id, body, {
//     new: true,
//   });
//   res.send(updatePayment);
// });

// const CategorySchema = mongoose.Schema({
//   categoryName: String,
// });
// const CategoryModel = mongoose.model("category", CategorySchema);

// app.post("/category", async (req, res) => {
//   console.log("POST /category hit");
//   const category = await new CategoryModel({
//     categoryName: req.body.categoryName,
//   });
//   category.save();
//   res.send(category);
// });

// app.get("/category", async (req, res) => {
//   const allCategories = await CategoryModel.find({});
//   res.send(allCategories);
// });

// app.delete("/category/:id", async (req, res) => {
//   const deleteUser = await CategoryModel.findByIdAndDelete(req.params.id);
//   res.send(`Category with id ${req.params.id} has been deleted`);
// });

// app.patch("/category/:id", async (req, res) => {
//   const id = req.params.id;
//   const body = req.body;
//   const updateCategory = await CategoryModel.findByIdAndUpdate(id, body, {
//     new: true,
//   });
//   res.send(updateCategory);
// });

// const OrderSchema = mongoose.Schema({});
// const OrderModel = mongoose.model("order", OrderSchema);

// app.post("/orders", async (req, res) => {
//   const order = await new OrderModel({});

//   await order.save();
//   res.send(order);
// });

// app.get("/orders", async (req, res) => {
//   const orderDetails = await OrderModel.find({});
//   res.send(orderDetails);
// });

// app.delete("/orders/:id", async (req, res) => {
//   const deleteOrder = await OrderModel.findByIdAndDelete(req.params.id);
//   res.send(`Order with id ${req.params.id} has been deleted`);
// });

// app.patch("/orders/:id", async (req, res) => {
//   const id = req.params.id;
//   const body = req.body;
//   const updateOrder = await CartModel.findByIdAndUpdate(id, body, {
//     new: true,
//   });
//   res.send(updateOrder);
// });

// const PaymentSchema = mongoose.Schema({
//   amount: Number,
//   method: String,
//   status: String,
//   card_number: Number,
//   card_holder: String,
//   paid_at: Date,
// });
// const PaymentModel = mongoose.model("payment", PaymentSchema);

// app.post("/payments", async (req, res) => {
//   const payment = await new PaymentModel({
//     amount: req.body.amount,
//     method: req.body.method,
//     status: req.body.status,
//     card_number: req.body.card_number,
//     card_holder: req.body.card_holder,
//     paid_at: req.body.paid_at,
//   });

//   await payment.save();
//   res.send(payment);
// });

// app.get("/payments", async (req, res) => {
//   const payments = await PaymentModel.find({});
//   res.send(payments);
// });

// app.delete("/payments/:id", async (req, res) => {
//   const deletePayment = await PaymentModel.findByIdAndDelete(req.params.id);
//   res.send(`Payment with id ${req.params.id} has been deleted`);
// });

// app.patch("/payments/:id", async (req, res) => {
//   const id = req.params.id;
//   const body = req.body;
//   const updatePayment = await PaymentModel.findByIdAndUpdate(id, body, {
//     new: true,
//   });
//   res.send(updatePayment);
// });

app.listen(port, () => {
  console.log(`server is up and listening on port ${port}`);
});
