import express, { response } from "express";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import sendEmail from '../config/sendemail.js';
import verifyEmailTemplate from "../utils/verifyEmailtemplate.js";
import generateAccessToken from "../utils/generateAccessToken.js";
import uploadImageClopudinary from "../utils/uploadimagecloudinary.js";
import generateotp from "../utils/generateotp.js";
import forgotPasswordTemplate from "../utils/forgotPasswordTemplate.js";
import jwt from 'jsonwebtoken'

//register
export async function registerUserController(req, res) {
  try {
    const { name, email, password } = req.body;

    // Validate input fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email, and password.",
        error: true,
        success: false,
      });
    }

    // Check if the user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists.",
        error: true,
        success: false,
      });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the user payload
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    // Save the new user to the database
    const savedUser = await newUser.save();

    // Construct the email verification URL
    const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${savedUser._id}`;

    // Send the verification email
    await sendEmail({
      sendTo: email,
      subject: "Verify your email from Blinkyit",
      html: verifyEmailTemplate({
        name,
        url: verifyEmailUrl,
      }),
    });

    return res.status(201).json({
      message: "User registered successfully. Please verify your email.",
      error: false,
      success: true,
      data: savedUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "An unexpected error occurred.",
      error: true,
      success: false,
    });
  }
}

//verify
export async function verifyEmailController(req, res) {
  try {
    const { code } = req.body

    const user = await userModel.find({ _id: code })

    if (!user) {
      return res.status(400).json({
        message: "Invalid code",
        error: true,
        success: false
      })
    }

    const updateUser = await userModel.updateOne({ _id: code }, { verify_email: true })

    return res.json({
      message: "Email Verified"
    })
  }
  catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}

//login controller
export async function loginController(req, res) {
  try {

    const { email, password } = req.body


    if (!email || !password) {
      return res.status(400).json({
        message: "provide email ,password",
        error: true,
        success: false
      })
    }


    const user = await userModel.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "User not registered",
        error: true,
        success: false
      })
    }

    if (user.status !== "Active") {
      return res.status(400).json({
        message: "Contact to Admin",
        error: true,
        success: false
      })
    }

    const checkpassword = await bcrypt.compare(password, user.password)

    if (!checkpassword) {
      return res.status(400).json({
        message: "Check your Password",
        error: true,
        success: false
      })
    }


    const accesstoken = await generateAccessToken(user._id)

    const refreshtoken = await generateAccessToken(user._id)

   //update user details

   const updateUser= await userModel.findByIdAndUpdate(user._id,{last_login_date:new Date()})
    // Store the refresh token in the database
    user.refresh_token = refreshtoken; // Assuming refreshToken is a field in your user schema
    await user.save();

    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    }

    res.cookie('accessToken', accesstoken, cookiesOption)
    res.cookie('refreshToken', refreshtoken, cookiesOption)

    return res.json({
      message: "Login successfully",
      error: false,
      success: true,
      data: {
        accesstoken,
        refreshtoken
      }
    })

  }
  catch (error) {

    return res.status(500).json({

      message: error.message || error,
      error: true,
      success: false
    })
  }
}


//logout controller
export async function logoutController(req, res) {
  try {

    const userid = req.userId //middleware


    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    }

    res.clearCookie("accessToken", cookiesOption)
    res.clearCookie("refreshtoken", cookiesOption)

    const removeRefreshToken = await userModel.findByIdAndUpdate(userid, {
      refresh_token: ""
    })

    return res.json({
      message: "Logout Successfully",
      error: false,
      success: true
    })
  }
  catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}


//upload user avatar
export async function uploadAvatar(req, res) {

  try {

    const userId = req.userId //auth middleware

    const image = req.file //multer middleware

    const upload = await uploadImageClopudinary(image)

    const updateUser = await userModel.findByIdAndUpdate(userId, {
      avatar: upload.url
    })
    return res.json({
      message: "upload profile",
      success:true,
      error:false,
      data: {
        _id: userId,
        avatar: upload.url
      }
    })
  }
  catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}


//update user details
export async function UpdateUserDetails(req, res) {

  try {

    const userId = req.userId

    const { name, email, Mobile, password } = req.body

    let hashedPassword = ""
    if (password) {
      const salt = await bcrypt.genSalt(10);
      hashedPassword = await bcrypt.hash(password, salt);
    }
    const updateUser = await userModel.updateOne({ _id: userId }, { $set: { name: name, email: email, Mobile: Mobile, password: hashedPassword } })

    return res.json({
      message: "User Updated Successfully",
      error: false,
      success: true,
      data: updateUser
    })
  }
  catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}


//forgot password not login
export async function forgotPasswordController(req, res) {
  try {

    const { email } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "Email not available",
        error: true,
        success: false
      })
    }

    const otp = generateotp()

    const expireTime = new Date() + 60 * 60 * 1000 //1hr
    const update = await userModel.findByIdAndUpdate(user._id, {
      forgot_password_otp: otp,
      forgot_password_expiry: new Date(expireTime).toISOString()
    })

    await sendEmail({
      sendTo: email,
      subject: "Forgot password from  Blinkyit",
      html: forgotPasswordTemplate({
        name: user.name,
        otp: otp
      })
    })
    return res.json({
      message: "check your email",
      error: false,
      success: false
    })
  }
  catch (error) {
    return res.json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}



//verify forgot password otp
export async function verifyForgotPasswordOtp(req, res) {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({
        message: "Provide required fields: email, otp.",
        error: true,
        success: false,
      });
    }

    // Find user by email
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "Email not found.",
        error: true,
        success: false,
      });
    }

    // Check if OTP is expired
    const currentTime = new Date().toISOString();
    if (new Date(user.forgot_password_expiry) < currentTime) {
      return res.status(400).json({
        message: "OTP has expired.",
        error: true,
        success: false,
      });
    }

    // Verify OTP
    if (otp !== user.forgot_password_otp) { // Corrected typo here
      return res.status(400).json({
        message: "Invalid OTP.",
        error: true,
        success: false,
      });
    }

    
    const updateUser = await userModel.findByIdAndUpdate(user.id,{
      forgot_password_otp : "",
      forgot_password_expiry : ""
  })
  


    // OTP is valid
    return res.status(200).json({
      message: "OTP verified successfully.",
      error: false,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "An unexpected error occurred.",
      error: true,
      success: false,
    });
  }
}


//reset password
export async function resetpassword(req, res) {
  try {
    const { email, newPassword, confirmPassword } = req.body

    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({
        message: "Provide required fields email,newPassword,confirmPassword"
      })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "Email is not available",
        error: true,
        success: false
      })
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "newPassword and ConfirmPassword must be  same",
        error: true,
        success: false
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    const update = await userModel.findByIdAndUpdate(user._id,{
      password: hashedPassword
    })

    return res.json({
      message: "Password Update successfully.",
      error: false,
      success: true
    })

  }
  catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}


//refresh token controler
export async function refreshToken(request, response) {
  try {
    const refreshToken = request.cookies.refreshToken || request?.headers?.authorization?.split(" ")[1]  /// [ Bearer token]

    if (!refreshToken) {
      return response.status(401).json({
        message: "Invalid token",
        error: true,
        success: false
      })
    }

    const verifyToken = await jwt.verify(refreshToken, process.env.SECRET_KEY_REFRESH_TOKEN)

    if (!verifyToken) {
      return response.status(401).json({
        message: "token is expired",
        error: true,
        success: false
      })
    }

    const userId = verifyToken?._id

    const newAccessToken = await generatedAccessToken(userId)

    const cookiesOption = {
      httpOnly: true,
      secure: true,
      sameSite: "None"
    }

    response.cookie('accessToken', newAccessToken, cookiesOption)

    return response.json({
      message: "New Access token generated",
      error: false,
      success: true,
      data: {
        accessToken: newAccessToken
      }
    })


  } catch (error) {
    return response.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    })
  }
}



//get login user details 
export async function userDetails(req, res) {

  try {

    const userId = req.userId

    const user = await userModel.findById(userId).select('-password -refresh_token')

    return res.json({
      message: "User Details",
      data: user,
      error: false,
      success: true
      
    })
  }
  catch (error){
      return res.status(500).json({
        message:"Something is wrong",
        error:true,
        success:false
      })
  }
}

 

