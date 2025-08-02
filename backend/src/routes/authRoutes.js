const express = require("express");
const { protect } = require('../middlewares/authMiddleware');
const { register, login,getUsers,getUserById,updateUser,deleteUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get('/getallusers', getUsers);
router.get('/:id', protect, getUserById);
router.patch('/:id', protect, updateUser);
router.delete('/:id', protect, deleteUser);

module.exports = router;
