const express = require('express');
const { verifyToken } = require('../middleware/authorization.js');
const upload = require('../middleware/upload.js');
const { getAllUser, getUserById, editProfile, login,
    changePassword, updatePassword, accountRegister,
    verifyEmail, getAllUserPage, updateUserStatus,
    accountRegisterAdmin, getUserByToken, updateCode } = require('../controllers/user.controller.js');
const bodyParser = require('body-parser');

const userRouter = express.Router();
userRouter.use(bodyParser.json());

userRouter.get('/', getAllUser);
userRouter.put('/edit/:id', verifyToken, upload.single('avatar'), editProfile);
userRouter.get('/page', getAllUserPage);
userRouter.post('/updateStatus/:id', updateUserStatus);
userRouter.put('/edit/:id', verifyToken, editProfile);
userRouter.get('/getUserById/:id', getUserById);
userRouter.post('/login', login);
userRouter.put('/changePassword/:id', verifyToken, changePassword);
userRouter.put("/updatepass/:id", updatePassword);
userRouter.post('/registerAcount', accountRegister);
userRouter.get('/verify-account', verifyEmail);
userRouter.post('/registerAdminAcount', accountRegisterAdmin);
userRouter.get('/authorizeUser', verifyToken, getUserByToken);
userRouter.put("/verify-code/:id", updateCode);


module.exports = userRouter;
