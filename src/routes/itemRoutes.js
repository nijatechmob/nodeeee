// const express = require("express");

// const router = express.Router();

// const auth = require("../middleware/authMiddleware");
// const adminOnly = require("../middleware/adminMiddleware");

// const {
//   addItem,
//   getItems,
//   updateItem,
//   deleteItem,
// } = require("../controllers/itemController");

// router.post("/additem", auth, adminOnly, addItem);
// router.get("/getitem", auth, getItems);
// router.post("/updateitem", auth, adminOnly, updateItem);
// router.delete("/deleteitem", auth, adminOnly, deleteItem);

// module.exports = router;


const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
  addItem,
  getItems,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

const { upload } = require("../controllers/uploadController");

// Create Item with Image Upload
router.post(
  "/additem",
  auth,
  adminOnly,
  upload.single("image"),
  addItem
);

router.get("/getitem", auth, getItems);

router.post(
  "/updateitem",
  auth,
  adminOnly,
  upload.single("image"), // Optional if updating image
  updateItem
);

router.delete("/deleteitem", auth, adminOnly, deleteItem);

module.exports = router;