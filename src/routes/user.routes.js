const router = require('express').Router();
const { User } = require('../controllers');
const {authMiddleware} = require("../middlewares");
const { uploader } = require('../middlewares/upload.middleware');

router.post('/register', uploader.single("avatar"), User.createUser);
router.put('/change-password',authMiddleware.authenticate, User.changePassword);
router.delete('/:id', User.deleteUser);
router.post('/login',  User.loginUser);
router.post('/forgot-password', User.forgotPassword);
router.put('/:id', authMiddleware.authenticate,  User.updateUser);

module.exports = router;
