const Item = require("../models/Item");

const addItem = async (req, res) => {
  try {
    const { title, address, ingredients, notes } = req.body;

    let image = "";

    if (req.file) {
      image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    const item = await Item.create({
      title,
      address,
      ingredients,
      notes,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Item Added Successfully",
      data: item,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ itemId: 1 });

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// const updateItem = async (req, res) => {
//   try {
//     const { itemId } = req.body;

//     const item = await Item.findOneAndUpdate(
//       { itemId },
//       req.body,
//       { new: true }
//     );

//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: "Item not found",
//       });
//     }

//     res.json({
//       success: true,
//       message: "Item Updated Successfully",
//       data: item,
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

const updateItem = async (req, res) => {
  try {
    const { itemId, title, address, ingredients, notes } = req.body;

    const updateData = {
      title,
      address,
      ingredients,
      notes,
    };

    if (req.file) {
      updateData.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }

    const item = await Item.findOneAndUpdate(
      { itemId },
      updateData,
      { new: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.json({
      success: true,
      message: "Item Updated Successfully",
      data: item,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const deleteItem = async (req, res) => {
  try {
    const { itemId } = req.body;

    const item = await Item.findOneAndDelete({ itemId });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.json({
      success: true,
      message: "Item Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  addItem,
  getItems,
  updateItem,
  deleteItem,
};