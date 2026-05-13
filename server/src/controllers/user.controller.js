const userService = require("../services/user.service");

module.exports = {
  getAllUser: async (req, res) => {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json({ message: "Get data successfully!", data: users });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getUserById: async (req, res) => {
    try {
      const user = await userService.getUserDetails(req.params.id);
      if (!user) return res.status(404).json({ message: "Not found" });
      res.status(200).json({ message: "Success", data: user });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  editProfile: async (req, res) => {
    try {
      const updated = await userService.editProfile(
        req.params.id,
        req.body,
        req.file?.path
      );
      res.status(200).json({ message: "Edit successfully!", data: updated });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  login: async (req, res) => {
    try {
      const result = await userService.loginUser(req.body);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  changePassword: async (req, res) => {
    try {
      const updated = await userService.changePassword(
        req.params.id,
        req.body.curPass,
        req.body.password,
        req.body.repass
      );
      res.status(200).json({ message: "Updated", data: updated });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  updateCode: async (req, res) => {
    try {
      const { id } = req.params;
      const { verifyCode } = req.body;

      if (!verifyCode) {
        return res.status(400).json({
          success: false,
          message: "Reset code is required",
        });
      }

      const result = await userService.verificationCode(id, verifyCode);

      res.status(200).json({
        success: true,
        message: "Reset password code updated successfully",
        data: result.data,
      });
    } catch (error) {
      console.error("UserController.updateResetPasswordCode error:", error);

      const statusCode = error.message === "User not found" ? 404 : 500;
      const message = error.message || "Internal server error";

      res.status(statusCode).json({
        success: false,
        message,
      });
    }
  },

  async verifyResetCode(req, res) {
    try {
      const { userId, code } = req.body;

      if (!userId || !code) {
        return res.status(400).json({
          success: false,
          message: "User ID and code are required",
        });
      }

      const result = await userService.verifyResetCode(userId, code);

      res.status(200).json({
        success: true,
        message: "Reset code verified successfully",
        data: {
          email: result.user.email,
        },
      });
    } catch (error) {
      console.error("UserController.verifyResetCode error:", error);

      const statusCode =
        error.message === "Invalid or expired reset code" ? 400 : 500;

      res.status(statusCode).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  },

  updatePassword: async (req, res) => {
    try {
      const updated = await userService.updatePasswordDirect(
        req.params.id,
        req.body.newPass
      );
      res.status(200).json({ message: "Updated", data: updated });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  accountRegister: async (req, res) => {
    try {
      await userService.registerUser(req.body);
      res.status(200).json({ returnCode: 0, message: "Register success" });
    } catch (err) {
      res.status(400).json({ returnCode: 1, message: err.message });
    }
  },

  verifyEmail: async (req, res) => {
    try {
      await userService.verifyUserEmail(req.query.id, req.query.token);
      res.status(200).json({ returnCode: 0, message: "Verify success" });
    } catch (err) {
      res.status(400).json({ returnCode: 1, message: err.message });
    }
  },

  getAllUserPage: async (req, res) => {
    try {
      const result = await userService.getPaginatedUsers(req.query);
      res.status(200).json({ message: "Success", ...result });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  updateUserStatus: async (req, res) => {
    try {
      const status = await userService.toggleUserStatus(req.params.id);
      res.status(200).json({ message: "Status updated", status });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
  accountRegisterAdmin: async (req, res) => {
    try {
      await userService.registerAdmin(req.body);
      res
        .status(200)
        .json({ returnCode: 0, message: "Register admin success" });
    } catch (err) {
      res.status(400).json({ returnCode: 1, message: err.message });
    }
  },

  getUserByToken: async (req, res) => {
    try {
      const userId = req.UserID
      const user = await userService.getUserDetails(userId);
      if (!user) return res.status(404).json({ message: "Not found" });
      res.status(200).json({ message: "Success", data: user });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
};

// const User = require("../models/users.model");
// const crypto = require("crypto");
// const isEmail = require("validator/lib/isemail.js");

// const { ExpriredTime } = require("../utils/EnumCode");
// const { validatePassword } = require("../utils/validation");
// const { sendVerificationTemplateEmail } = require("../utils/emailSender");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// const formatDate = (date) => {
//   const d = new Date(date);
//   const day = String(d.getDate()).padStart(2, "0");
//   const month = String(d.getMonth() + 1).padStart(2, "0");
//   const year = d.getFullYear();
//   return `${year}-${month}-${day}`;
// };

// const generateVerifyCode = () => {
//   const verifyCode = crypto.randomBytes(32).toString("hex");
//   return verifyCode;
// };

// const getAllUser = async (req, res) => {
//   try {
//     const users = await User.find();
//     const dataBack = users.map((user) => ({
//       _id: user._id,
//       name: user.name,
//       dateOfBirth: user.dateOfBirth,
//       national: user.national,
//       phoneNumber: user.phoneNumber,
//       email: user.email,
//       address: user.address,
//       drivingLicense: user.drivingLicense,
//       wallet: user.wallet,
//       username: user.username,
//       password: user.password,
//       role: user.role,
//       status: user.status,
//       avatar: user.avatar,
//     }));
//     return res.status(200).json({
//       message: "Get data successfully!",
//       data: dataBack,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Lỗi server" });
//   }
// };

// const getUserById = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const user = await User.findById(id);
//     const dataBack = {
//       _id: user._id,
//       name: user.name,
//       dateOfBirth: formatDate(user.dateOfBirth),
//       national: user.national,
//       phoneNumber: user.phoneNumber,
//       email: user.email,
//       address: user.address,
//       drivingLicense: user.drivingLicense,
//       wallet: user.wallet,
//       username: user.username,
//       password: user.password,
//       role: user.role,
//       status: user.status,
//       avatar: user.avatar,
//     };
//     if (!user) {
//       return res.status(400).json({
//         message: "Not found!",
//       });
//     }
//     return res.status(200).json({
//       message: "Found successfully!",
//       data: dataBack,
//     });
//   } catch (err) {
//     return res.status(500).json(err.message);
//   }
// };

// const editProfile = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!id) {
//       return res.status(400).json({ message: "Missing user ID" });
//     }

//     const cover_image = req.file?.path;

//     const {
//       name,
//       dateOfBirth,
//       national,
//       phoneNumber,
//       email,
//       address,
//       drivingLicense,
//       username,
//       avatar,
//     } = req.body;

//     const updatedData = {
//       name,
//       dateOfBirth,
//       national,
//       phoneNumber,
//       email,
//       address,
//       drivingLicense,
//       username,
//       avatar: cover_image || avatar,
//     };

//     const user = await User.findByIdAndUpdate(id, updatedData, { new: true });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     return res.status(200).json({
//       message: "Edit successfully!",
//       data: user,
//     });
//   } catch (err) {
//     console.error("Edit profile error:", err);
//     return res.status(500).json({ message: err.message || "Server error" });
//   }
// };

// const login = async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const user = await User.findOne({ username });
//     if (!user) {
//       return res.status(404).json({ message: "Không thấy username" });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(404).json({ message: "Mật khẩu không khớp" });
//     }
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "2h",
//     });
//     const userData = {
//       ...user._doc,
//       password: "not show",
//     };
//     return res.json({
//       token,
//       data: userData,
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error });
//   }
// };

// const changePassword = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const { curPass, password, repass } = req.body;
//     const user = await User.findById(id);
//     const isMatch = await bcrypt.compare(curPass, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Mật khẩu không khớp" });
//     }
//     if (password !== repass) {
//       return res.status(400).json({ message: "Mật khẩu mới không khớp" });
//     }
//     const hashPassword = await bcrypt.hash(password, 10);
//     const update = await User.findByIdAndUpdate(
//       id,
//       { password: hashPassword },
//       { new: true }
//     );
//     return res
//       .status(200)
//       .json({ message: "Cập nhật thành công", data: update });
//   } catch (err) {
//     return res.status(500).json({ message: err });
//   }
// };

// const updatePassword = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const { newPass } = req.body;
//     const user = await User.findById(id);
//     if (!user) {
//       return res.status(400).json({ message: "Không tìm thấy người dùng" });
//     }
//     const hashPassword = await bcrypt.hash(newPass, 10);
//     const update = await User.findByIdAndUpdate(
//       id,
//       { password: hashPassword },
//       { new: true }
//     );
//     return res
//       .status(200)
//       .json({ message: "Cập nhật thành công", data: update });
//   } catch (err) {
//     return res.status(500).json({ message: err });
//   }
// };

// const accountRegister = async (req, res) => {
//   try {
//     const data = req.body;

//     // check if email is valid
//     if (!isEmail(data.email)) {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Email is invalid, please try again",
//       });
//     }

//     // check if account exist, return code = 1
//     const isAccountExist = await User.findOne({
//       $or: [{ userName: data.username }, { email: data.email }],
//     }).select("-password");

//     if (isAccountExist) {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Account is existed, please try another account",
//       });
//     }

//     // hash password before save to db
//     const saltRound = 10;
//     const hashPassword = await bcrypt.hash(data.password, saltRound);
//     // save new account to db
//     const newUser = await User.create({
//       name: data.username,
//       dateOfBirth: new Date(),
//       national: " ",
//       phoneNumber: " ",
//       email: data.email,
//       address: " ",
//       drivingLicense: " ",
//       wallet: 0,
//       username: " ",
//       password: hashPassword,
//       role: data.role,
//       status: "inactive",
//       avatar: " ",
//       verifyCode: generateVerifyCode(),
//     });

//     // check save success
//     if (newUser) {
//       // send verify email
//       await sendVerificationTemplateEmail(
//         newUser.email,
//         newUser.verifyCode,
//         newUser._id
//       );

//       return res.status(200).json({
//         returnCode: 0,
//         message: "Create account successfully",
//       });
//     } else {
//       // return error if cannot save account
//       return res.status(200).json({
//         returnCode: 1,
//         message: "Cannot create account",
//       });
//     }
//   } catch (error) {
//     return res.status(500).json({
//       returnCode: 1,
//       message: error.message,
//     });
//   }
// };

// const verifyEmail = async (req, res) => {
//   try {
//     const { id, token } = req.query;
//     const account = await User.findById(id).select(
//       "dateOfBirth status verifyCode"
//     );
//     if (!account) {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Cannot find account information",
//       });
//     }
//     if (account.status === "active") {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Account is active",
//       });
//     }
//     const verifyDate = new Date(); // ngay nhan link verify
//     const tokenCreate = new Date(account.dateOfBirth); // khi chua verify, dob se la ngay tao tk
//     const timeDiffHours = (verifyDate - tokenCreate) / (1000 * 60 * 60); // chuyen tu milisec sang hour

//     // check if expired date not exceed
//     if (timeDiffHours > ExpriredTime.EMAIL_VERIFY) {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Your verify email is expired",
//       });
//     }

//     // check verify code match token in db
//     // if success, change account satus to active and delete verify code
//     if (account.verifyCode === token) {
//       const updateAccount = await User.findByIdAndUpdate(id, {
//         status: "active",
//         verifyCode: "",
//       });
//       if (updateAccount) {
//         return res.status(200).json({
//           returnCode: 0,
//           message: "Verify successfully",
//         });
//       } else {
//       }
//     } else {
//       return res.status(400).json({
//         returnCode: 1,
//         message: "Cannot verify",
//       });
//     }
//   } catch (error) {
//     return res.status(500).json({
//       returnCode: 1,
//       message: error.message,
//     });
//   }
// };

// const getAllUserPage = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;

//     const searchTerm = req.query.search || "";
//     const statusFilter = req.query.status || "all";
//     const roleFilter = req.query.role || "all";
//     const nationalFilter = req.query.national || "all";

//     const skip = (page - 1) * limit;

//     // Tạo object filter cho MongoDB
//     const query = {};

//     if (searchTerm) {
//       query.$or = [
//         { name: { $regex: searchTerm, $options: "i" } },
//         { email: { $regex: searchTerm, $options: "i" } },
//       ];
//     }

//     if (statusFilter !== "all") {
//       query.status = statusFilter;
//     }

//     if (roleFilter !== "all") {
//       query.role = roleFilter;
//     }

//     if (nationalFilter !== "all") {
//       query.national = nationalFilter;
//     }

//     const totalUsers = await User.countDocuments(query);
//     const users = await User.find(query).skip(skip).limit(limit);

//     const dataBack = users.map((user) => ({
//       _id: user._id,
//       name: user.name,
//       dateOfBirth: user.dateOfBirth,
//       national: user.national,
//       phoneNumber: user.phoneNumber,
//       email: user.email,
//       address: user.address,
//       drivingLicense: user.drivingLicense,
//       wallet: user.wallet,
//       username: user.username,
//       password: user.password,
//       role: user.role,
//       status: user.status,
//       avatar: user.avatar,
//     }));

//     return res.status(200).json({
//       message: "Get data successfully!",
//       data: dataBack,
//       pagination: {
//         currentPage: page,
//         totalPages: Math.ceil(totalUsers / limit),
//         totalUsers,
//         limit,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Lỗi server", error: error.message });
//   }
// };

// const updateUserStatus = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const user = await User.findOne({ _id: id });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     user.status = user.status === "active" ? "inactive" : "active";

//     await user.save();

//     return res.status(200).json({ message: "User status updated", status: user.status });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   getAllUser,
//   getUserById,
//   editProfile,
//   accountRegister,
//   verifyEmail,
//   login,
//   changePassword,
//   updatePassword,
//   getAllUserPage,
//   updateUserStatus
// };
