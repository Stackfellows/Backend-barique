const express = require("express");
const app = express();

const {
  getUsers,
  createUser,
  deleteUser,
  updateUser,
} = require("../controllers/users");

const router = express.Router();
app.use(express.json());
router.get("/users", getUsers);
router.post("/user", createUser);
router.delete("/user/:id", deleteUser);
router.patch("/user/:id", updateUser);

module.exports = router;
