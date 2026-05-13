const express = require('express');
const { getAdminById } = require('../controllers/admin.controller.js');
const bodyParser = require('body-parser');

const adminRouter = express.Router();
adminRouter.use(bodyParser.json());


adminRouter.get('/getAdminById/:id', getAdminById);


module.exports = adminRouter;
