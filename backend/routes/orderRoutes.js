// // // routes/orderRoutes.js
// // const express = require('express');
// // const router = express.Router();
// // const { getOrdersByTrackingId } = require('../controllers/orderController');

// // router.get('/:trackingId', getOrdersByTrackingId);

// // module.exports = router;

// // const orderController = require("../controllers/orderController");

// // router.get("/tracking/:trackingId", orderController.getOrdersByTrackingId);
// // router.put("/:orderId/status", orderController.updateOrderStatus);

// // module.exports = router;

// // const { getAllOrders } = require("../controllers/orderController");
// // const authMiddleware = require("../middleware/authMiddleware");

// // // Get all orders (Admin only)
// // router.get("/all", authMiddleware, getAllOrders);

// // routes/orderRoutes.js
// const express = require('express');
// const router = express.Router();
// const orderController = require('../controllers/orderController');
// const authMiddleware = require('../middleware/authMiddleware');

// // 1️⃣ Specific route for all orders (Admin only)
// router.get('/all', authMiddleware, orderController.getAllOrders);

// // 2️⃣ Get order by trackingId
// router.get('/:trackingId', orderController.getOrdersByTrackingId);

// // 3️⃣ Update order status by trackingId
// router.put('/:trackingId/status', orderController.updateOrderStatusByTrackingId);

// module.exports = router;

//------------------------------------------------------------------------------------------------------------------------

// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

// Admin: get all orders
router.get('/all', authMiddleware, orderController.getAllOrders);

// Get order by trackingId
router.get('/:trackingId', orderController.getOrdersByTrackingId);

// // Update order status by trackingId
// router.put('/:trackingId/status', orderController.updateOrderStatusByTrackingId);

// routes/orderRoutes.js
router.put('/status', orderController.updateOrderStatusByTrackingId);


module.exports = router;


