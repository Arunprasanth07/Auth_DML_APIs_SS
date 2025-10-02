const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  orderId: String,
  trackingId: String,
  estimatedDelivery: Date,
  customerName: String,
  address: String,
  phone: String,
  pincode: String,
  status: String,
  deliveryPerson: String,
  deliveryContact: String,
  deliveryRating: Number,
  deliveryNotes: String,
  orderDate: Date
}, { collection: "orders" });

module.exports = mongoose.model("Order", orderSchema);
