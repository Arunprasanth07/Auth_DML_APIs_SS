// const Order = require("../models/order");

// // Fetch orders by trackingId
// exports.getOrdersByTrackingId = async (req, res) => {
//   try {
//     const { trackingId } = req.params;
//     const orders = await Order.find({ trackingId });

//     if (!orders || orders.length === 0) {
//       return res.status(404).json({
//         statusCode: 404,
//         success: false,
//         message: `No orders found for trackingId ${trackingId}`,
//       });
//     }

//     res.json({
//       statusCode: 200,
//       success: true,
//       message: "Order(s) fetched successfully",
//       response: { trackingId, orders },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // Update order status by orderId
// exports.updateOrderStatus = async (req, res) => {
//   try {
//     const { orderId } = req.params; // Order ID in URL
//     const { status } = req.body; // New status from request body

//     if (!status) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Status is required" });
//     }

//     const order = await Order.findOneAndUpdate(
//       { orderId },
//       { status },
//       { new: true } // return updated document
//     );

//     if (!order) {
//       return res
//         .status(404)
//         .json({ success: false, message: `Order ${orderId} not found` });
//     }

//     res.json({
//       success: true,
//       message: "Order status updated successfully",
//       order,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Error updating order status" });
//   }
// };
// exports.getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find(); // Fetch all orders

//     if (!orders || orders.length === 0) {
//       return res.status(404).json({
//         statusCode: 404,
//         success: false,
//         message: "No orders found"
//       });
//     }

//     res.json({
//       statusCode: 200,
//       success: true,
//       message: "All orders fetched successfully",
//       response: orders
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       statusCode: 500,
//       success: false,
//       message: "Server error"
//     });
//   }
// };
// orderController.js

//----------------------------------------------------------------------------------------------------------------

// controllers/orderController.js
const Order = require('../models/order');

// Fetch order by trackingId
exports.getOrdersByTrackingId = async (req, res) => {
  try {
    const { trackingId } = req.params;
    const order = await Order.findOne({ trackingId });

    if (!order) {
      return res.status(404).json({
        statusCode: 404,
        success: false,
        message: `No order found for trackingId ${trackingId}`,
      });
    }

    res.status(200).json({
      statusCode: 200,
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      success: false,
      message: error.message,
    });
  }
};

// // Update order status by trackingId
// exports.updateOrderStatusByTrackingId = async (req, res) => {
//   try {
//     const { trackingId } = req.params;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({
//         statusCode: 400,
//         success: false,
//         message: "Status field is required",
//       });
//     }

//     const order = await Order.findOneAndUpdate(
//       { trackingId },
//       { status },
//       { new: true }
//     );

//     if (!order) {
//       return res.status(404).json({
//         statusCode: 404,
//         success: false,
//         message: `No order found for trackingId ${trackingId}`,
//       });
//     }

//     res.status(200).json({
//       statusCode: 200,
//       success: true,
//       message: `Order status updated to ${status}`,
//       data: order,
//     });
//   } catch (error) {
//     res.status(500).json({
//       statusCode: 500,
//       success: false,
//       message: error.message,
//     });
//   }
// };

// Get all orders (admin only)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        statusCode: 404,
        success: false,
        message: "No orders found",
      });
    }

    res.status(200).json({
      statusCode: 200,
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      success: false,
      message: error.message,
    });
  }
};

// Update order status using trackingId from body
exports.updateOrderStatusByTrackingId = async (req, res) => {
  try {
    const { trackingId, status } = req.body;

    if (!trackingId || !status) {
      return res.status(400).json({
        statusCode: 400,
        success: false,
        message: "trackingId and status are required in body",
      });
    }

    const order = await Order.findOneAndUpdate(
      { trackingId },
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        statusCode: 404,
        success: false,
        message: `No order found for trackingId ${trackingId}`,
      });
    }

    res.status(200).json({
      statusCode: 200,
      success: true,
      message: `Order status updated to ${status}`,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      success: false,
      message: error.message,
    });
  }
};
