const routes = require('express').Router();


const userRoutes = require('./user.routes');
const productRoutes = require('./product.routes');
// const categoryRoutes = require('./category.routes');
routes.use('/users', userRoutes);
routes.use('/products', productRoutes);

// routes.use('/categories', categoryRoutes);



module.exports = routes;