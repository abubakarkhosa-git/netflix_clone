import User from "../models/user.model.js";
import bcyrpt from "bcryptjs"
import { generateTokenAndSetCookie } from "../utils/jwt.utils.js";
export async function signup(req,res){
   try {
    const { username, email, password } = req.body;
    

    // 1. Validate fields
    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // 2. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    // 3. Validate password length
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
    }

    // 4. Check if email already exists
    const existingUserByEmail = await User.findOne({ email });
    if (existingUserByEmail) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    // 5. Check if username already exists
    const existingUserByUsername = await User.findOne({ username });
    if (existingUserByUsername) {
      return res.status(400).json({ success: false, message: "Username already exists" });
    }

    // 6. Hash password
    const salt = await bcyrpt.genSalt(10);
    const hashedPassword = await bcyrpt.hash(password, salt);

    // 7. Assign random profile picture
    const PROFILE_PIC = ["anyone.png", "them.jpeg", "abubabake.pdf"];
    const image = PROFILE_PIC[Math.floor(Math.random() * PROFILE_PIC.length)];

    // 8. Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      image,
    });
    if(newUser){
        generateTokenAndSetCookie(newUser._id, res);
    }
    await newUser.save();

    // 9. Response
    res.status(201).json({ success: true, user:{
        ...newUser._doc,
        password:""
    } });

  } catch (error) {
  
    res.status(500).json({ success: false, message: " internal Server error" });
  }
}

export async function login(req,res){
   try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // 2. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User not found" });
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ success: false, message: "Incorrect password" });
    }

    // 4. Generate token + set cookie
    generateTokenAndSetCookie(user._id, res);

    // 5. Return user (without password)
    const { password: userPassword, ...userData } = user._doc;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: userData,
    });

  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export async function logout(req,res){
    try {
    res.cookie("jwt", "", {
      maxAge: 0,           // expires immediately
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({ success: true, message: "Logout successfully" });
  } catch (error) {
    console.error("Logout error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function authCheck(req,res){
  try {
    res.status(200).json({success: true, user: req.user})
  } catch (error) {
    console.log("erro in authcheck", error.message)
    res.status(500).json({success:false, message: "Internal Server error in AuthChek"})
  }
}