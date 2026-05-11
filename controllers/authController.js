const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../modals/userModal");

const JWT_EXPIRES_IN = "24h";

const signToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

const signup = async (req, res, next) => {
  try {
    const {name, email, password } = req.body;

    if (!name || !email || !password || req.body == undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, Email and password are required.",
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      data: {
        user: { id: user._id, email: user.email },
        token,
        expiresIn: JWT_EXPIRES_IN,
      },
    });
  } catch (error) {
    next(error);
  }
};

const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      data: {
        user: { id: user._id, email: user.email },
        token,
        expiresIn: JWT_EXPIRES_IN,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signup,
  signin,
};
