const bcrypt = require("bcrypt");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const isEmail = require("validator/lib/isemail");

const userRepo = require("../repositories/user.repository");
const { sendVerificationTemplateEmail } = require("../utils/emailSender");
const { ExpriredTime } = require("../utils/EnumCode");

const formatDate = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
};

module.exports = {
  getAllUsers: async () => {
    const users = await userRepo.getAllUsers();
    return users.map((u) => ({ ...u._doc, password: undefined }));
  },

  getUserDetails: async (userId) => {
    const user = await userRepo.getUserById(userId);
    if (!user) return null;
    return {
      ...user._doc,
      dateOfBirth: formatDate(user.dateOfBirth),
      password: undefined,
    };
  },

  editProfile: async (userId, data, avatarPath) => {
    return await userRepo.updateUserById(userId, {
      ...data,
      avatar: avatarPath || data.avatar,
    });
  },

  loginUser: async ({ username, password }) => {
    const user = await userRepo.getUserByUsername(username);
    if (!user) throw new Error("Username not found");
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Password mismatch");
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });
    return { token, data: { ...user._doc, password: "not show" } };
  },

  changePassword: async (userId, currentPass, newPass, confirmPass) => {
    const user = await userRepo.getUserById(userId);
    const match = await bcrypt.compare(currentPass, user.password);
    if (!match) throw new Error("Current password mismatch");
    if (newPass !== confirmPass) throw new Error("New passwords do not match");
    const hashed = await bcrypt.hash(newPass, 10);
    return await userRepo.updateUserById(userId, { password: hashed });
  },

  updatePasswordDirect: async (userId, newPass) => {
    const hashed = await bcrypt.hash(newPass, 10);
    return await userRepo.updateUserById(userId, { password: hashed });
  },

  registerUser: async (data) => {
    if (!isEmail(data.email)) throw new Error("Invalid email");
    const exists = await userRepo.getUserByEmailOrUsername(
      data.email,
      data.username
    );
    if (exists) throw new Error("Account already exists");

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const newUser = await userRepo.createUser({
      name: data.username,
      dateOfBirth: new Date(),
      national: " ",
      phoneNumber: " ",
      email: data.email,
      address: " ",
      drivingLicense: " ",
      wallet: 0,
      username: data.username,
      password: hashedPassword,
      role: data.role,
      status: "inactive",
      avatar: " ",
      verifyCode: crypto.randomBytes(32).toString("hex"),
    });

    await sendVerificationTemplateEmail(
      newUser.email,
      newUser.verifyCode,
      newUser._id
    );
    return newUser;
  },

  verifyUserEmail: async (userId, token) => {
    const user = await userRepo.getUserById(userId);
    if (!user) throw new Error("Account not found");
    if (user.status === "active") throw new Error("Account already verified");

    const hoursElapsed =
      (new Date() - new Date(user.dateOfBirth)) / (1000 * 60 * 60);
    if (hoursElapsed > ExpriredTime.EMAIL_VERIFY)
      throw new Error("Token expired");

    if (user.verifyCode !== token) throw new Error("Invalid token");
    return await userRepo.updateUserById(userId, {
      status: "active",
      verifyCode: "",
    });
  },

  verificationCode: async (userId, code) => {
    try {
      const updatedUser = await userRepo.updateCode(userId, code);

      if (!updatedUser) {
        throw new Error("User not found");
      }

      return {
        success: true,
        data: {
          email: updatedUser.email,
        },
      };
    } catch (error) {
      console.error("UserService.updateResetPasswordCode error:", error);
      throw error;
    }
  },

  getPaginatedUsers: async (query) => {
    const {
      page = 1,
      limit = 10,
      search = "",
      status = "all",
      role = "all",
      national = "all",
    } = query;
    const skip = (page - 1) * limit;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }
    if (status !== "all") filter.status = status;
    if (role !== "all") filter.role = role;
    if (national !== "all") filter.national = national;

    const totalUsers = await userRepo.countUsers(filter);
    const users = await userRepo.getUsersWithPagination(filter, skip, limit);
    return {
      data: users.map((u) => ({ ...u._doc, password: undefined })),
      pagination: {
        currentPage: +page,
        totalPages: Math.ceil(totalUsers / limit),
        totalUsers,
        limit: +limit,
      },
    };
  },

  toggleUserStatus: async (userId) => {
    const user = await userRepo.getUserById(userId);
    if (!user) throw new Error("User not found");
    const newStatus = user.status === "active" ? "inactive" : "active";
    await userRepo.updateUserById(userId, { status: newStatus });
    return newStatus;
  },
  // Register admin account
  registerAdmin: async (data) => {
    if (!isEmail(data.email)) throw new Error("Invalid email");
    const exists = await userRepo.getUserByEmailOrUsername(
      data.email,
      data.username
    );
    if (exists) throw new Error("Account already exists");

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const newAdmin = await userRepo.createUser({
      name: data.username,
      dateOfBirth: new Date(),
      national: " ",
      phoneNumber: " ",
      email: data.email,
      address: " ",
      drivingLicense: " ",
      wallet: 0,
      username: data.username,
      password: hashedPassword,
      role: "admin", // cố định là admin
      status: "active", // có thể để là "active" luôn nếu không cần xác thực
      avatar: " ",
      verifyCode: "", // không cần nếu không gửi email
    });

    return newAdmin;
  },
};
