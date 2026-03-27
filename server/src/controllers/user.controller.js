import bcrypt from "bcryptjs";
import User from "../model/user.model.js";
import uploadInCloudinary from "../service/cloudinary.service.js";
import { setToken } from "../utils/jwt.util.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { errorHandler } from "../utils/errorHandler.util.js";

export const signup = asyncHandler(async (req, res, next) => {
  const { fullName, gender, email, password } = req.body;
  const path = req.file?.path;

  // check if any of the field is not set then return
  if (!fullName || !gender || !email || !password) {
    return next(new errorHandler("All Fields are Required", 400));
  }

  // Now if user with email already exists then return
  const existedUser = await User.findOne({ email });

  if (existedUser) {
    return next(new errorHandler("User already exists", 400));
  }

  let imageUrl = "";
  if (!path) {
    imageUrl = `https://ui-avatars.com/api/?name=${fullName}`;
  } else {
    // Upload to cloudinary
    const cloudinaryResponse = await uploadInCloudinary(path);
    imageUrl = cloudinaryResponse?.url;
  }
  
  // Now hash the password using bcrypt
  const saltRound = 10;
  const hashedPassword = await bcrypt.hash(password, saltRound);

  // Now create the user
  const newUser = await User.create({
    fullName,
    gender,
    email,
    password: hashedPassword,
    profileImage: imageUrl,
  });

  // Set token in cookie
  const token = setToken(newUser);
  res.cookie("token", token, {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRY_TIME * 60 * 60 * 24,
    ),
    httpOnly: true,
    secure: true,
    sameSite: "None",
  });

  return res.status(200).json({
    success: true,
    status: 200,
    message: "user created",
    newUser,
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Check if empty then return
  if (!email || !password) {
    return next(new errorHandler("All fields are required", 400));
  }

  // Check in db if no user return
  const user = await User.findOne({ email });
  if (!user) {
    return next(new errorHandler("Invalid email or password", 400));
  }

  // Check password with bcrypt if no match return
  const storedPassword = user.password;
  const isValidPassword = await bcrypt.compare(password, storedPassword);
  if (!isValidPassword) {
    return next(new errorHandler("Invalid email or password", 400));
  }

  // Set token in cookie
  const token = setToken(user);
  res.cookie("token", token, {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRY_TIME * 60 * 60 * 24,
    ),
    httpOnly: true,
    secure: true,
    sameSite: "None",
  });

  return res.status(200).json({
    success: true,
    status: 200,
    message: "Logged In successfully",
    user,
  });
});

export const logout = asyncHandler(async (req, res, next) => {
  res.cookie("token", "", {
    expires: new Date(Date.now()),
    httpOnly: true,
  });

  return res.status(200).json({
    success: true,
    status: 200,
    message: "Logged out successfully",
  });
});

export const getProfile = asyncHandler(async (req, res, next) => {
  // Get userId from req
  const userId = req.user?._id;

  if (!userId) {
    return next(new errorHandler("Token exoired login again", 400));
  }

  // Find user by id
  const user = await User.findById({ _id: userId });

  if (!user) {
    return next(new errorHandler("No user foud", 404));
  }

  return res.status(200).json({
    success: true,
    status: 200,
    user,
  });
});

export const getOtherUsers = asyncHandler(async (req, res, next) => {
  // Get userId from req
  const userId = req.user?._id;

  if (!userId) {
    return next(new errorHandler("Token exoired login again", 400));
  }

  // Find user by id
  const users = await User.find({ _id: { $ne: userId } });

  if (!users) {
    return next(new errorHandler("No user foud", 404));
  }

  return res.status(200).json({
    success: true,
    status: 200,
    users,
  });
});
