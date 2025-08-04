// // import mongoose from "mongoose";
// // import jwt from "jsonwebtoken";
// // import bcrypt from "bcrypt";

// // const userSchema = new mongoose.Schema({
// //   name: {
// //     type: String,
// //     required: [true, "Please Enter Your Name"],
// //   },
// //   email: {
// //     type: String,
// //     required: [true, "Please Enter Your Email"],
// //     unique: true,
// //   },
// //   phone: {
// //     type: String,
// //     required: [true, "Please Enter Your Phone Number"],
// //   },
// //   password: {
// //     type: String,
// //     required: [true, "Please Enter Your Password"],
// //     minlength: [6, "Password must be at least 6 characters"],
// //     select: false,
// //   },
// //   role: {
// //     type: String,
// //     enum: ["Job Seeker", "Employer"],
// //     required: true,
// //   },
// // });

// // // Password hash
// // userSchema.pre("save", async function (next) {
// //   if (!this.isModified("password")) return next();
// //   this.password = await bcrypt.hash(this.password, 10);
// //   next();
// // });

// // // Compare password
// // userSchema.methods.comparePassword = async function (enteredPassword) {
// //   return await bcrypt.compare(enteredPassword, this.password);
// // };

// // // Generate JWT token
// // userSchema.methods.getJWTToken = function () {
// //   return jwt.sign({ _id: this._id }, process.env.JWT_SECRET_KEY, {
// //     expiresIn: process.env.JWT_EXPIRE,
// //   });
// // };

// // export const User = mongoose.model("User", userSchema);



// import mongoose from "mongoose";
// import jwt from "jsonwebtoken";
// import bcrypt from "bcrypt";

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, "Please Enter Your Name"],
//   },
//   email: {
//     type: String,
//     required: [true, "Please Enter Your Email"],
//     unique: true,
//   },
//   phone: {
//     type: String,
//     required: [true, "Please Enter Your Phone Number"],
//   },
//   password: {
//     type: String,
//     required: [true, "Please Enter Your Password"],
//     minlength: [6, "Password must be at least 6 characters"],
//     select: false,
//   },
//   role: {
//     type: String,
//     enum: ["Job Seeker", "Employer"],
//     required: true,
//   },
// });

// // Password hash
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// // Compare password
// userSchema.methods.comparePassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// // Generate JWT token - FIXED: Use consistent property name
// userSchema.methods.getJWTToken = function () {
//   return jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
//     expiresIn: process.env.JWT_EXPIRE,
//   });
// };

// export const User = mongoose.model("User", userSchema);




import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please Enter Your Name"],
  },
  email: {
    type: String,
    required: [true, "Please Enter Your Email"],
    unique: true,
  },
  phone: {
    type: String,
    required: false, // Make phone optional for Google login
  },
  password: {
    type: String,
    required: false, // Make password optional for Google login
    minlength: [6, "Password must be at least 6 characters"],
    select: false,
  },
  role: {
    type: String,
    enum: ["Job Seeker", "Employer"],
    required: true,
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true, // Allows null values for non-Google users
  },
});

// Password hash
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.getJWTToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

export const User = mongoose.model("User", userSchema);