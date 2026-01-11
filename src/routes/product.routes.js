const router = require('express').Router();
const { Product } = require('../controllers');
const {authMiddleware} = require("../middlewares");
const { uploader } = require('../middlewares/upload.middleware');
const { ROLES } = require('../utils/constants');

router.get('/all', authMiddleware.authenticate , Product.getAllProducts);
router.post('/add', uploader.single("feature_image"), authMiddleware.authenticate, authMiddleware.authorize(ROLES.ADMIN) , Product.createProduct);
router.get('/:id', authMiddleware.authenticate , Product.getProductById);

module.exports = router;