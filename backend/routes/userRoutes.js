// // import express from "express";
// // import { login, register, logout, getUser } from "../controllers/userController.js";
// // import { isAuthenticated } from "../middlewares/auth.js";

// // const router = express.Router();

// // router.post("/register", register);
// // router.post("/login", login);
// // router.get("/logout", isAuthenticated, logout);
// // router.get("/getuser", isAuthenticated, getUser);

// // export default router;







// import express from "express";
// import { login, register, logout, getUser, googleLogin } from "../controllers/userController.js";
// import { isAuthenticated } from "../middlewares/auth.js";
// import passport from "passport";

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);
// router.get("/logout", isAuthenticated, logout);
// router.get("/getuser", isAuthenticated, getUser);

// // Google OAuth routes
// router.get(
//   "/auth/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );
// router.get(
//   "/auth/google/callback",
//   passport.authenticate("google", { failureRedirect: "http://localhost:5173/login" }),
//   googleLogin
// );

// export default router;






import express from "express";
import { login, register, logout, getUser, googleLogin } from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";
import passport from "passport";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/logout", isAuthenticated, logout);
router.get("/getuser", isAuthenticated, getUser);

// Google OAuth routes
router.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: `${process.env.FRONTEND_URL}/login` }),
  googleLogin
);

export default router;