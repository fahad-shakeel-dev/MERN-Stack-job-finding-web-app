// import React, { useContext, useState } from "react";
// import { MdOutlineMailOutline } from "react-icons/md";
// import { RiLock2Fill } from "react-icons/ri";
// import { Link, Navigate } from "react-router-dom";
// import { FaRegUser } from "react-icons/fa";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { Context } from "../../main";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("");

//   const { isAuthorized, setIsAuthorized } = useContext(Context);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const { data } = await axios.post(
//         "http://localhost:4000/api/v1/user/login",
//         { email, password, role },
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         }
//       );
//       toast.success(data.message);
//       setEmail("");
//       setPassword("");
//       setRole("");
//       setIsAuthorized(true);
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   const handleGoogleLogin = () => {
//     window.location.href = "http://localhost:4000/api/v1/user/auth/google";
//   };

//   if (isAuthorized) {
//     return <Navigate to="/" />;
//   }

//   return (
//     <div className="auth-container">
//       <div className="auth-form">
//         <h2>Login to your account</h2>
//         <form onSubmit={handleLogin}>
//           <div className="form-group">
//             <label>Login As</label>
//             <div className="input-group">
//               <FaRegUser />
//               <select value={role} onChange={(e) => setRole(e.target.value)}>
//                 <option value="">Select Role</option>
//                 <option value="Employer">Employer</option>
//                 <option value="Job Seeker">Job Seeker</option>
//               </select>
//             </div>
//           </div>
//           <div className="form-group">
//             <label>Email Address</label>
//             <div className="input-group">
//               <MdOutlineMailOutline />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter your email"
//               />
//             </div>
//           </div>
//           <div className="form-group">
//             <label>Password</label>
//             <div className="input-group">
//               <RiLock2Fill />
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//               />
//             </div>
//           </div>
//           <button type="submit">Login</button>
//           <button type="button" onClick={handleGoogleLogin}>
//             Login with Google
//           </button>
//         </form>
//         <Link to="/register">Register Now</Link>
//       </div>
//     </div>
//   );
// };

// export default Login;
















import React, { useContext, useState } from "react";
import { MdOutlineMailOutline } from "react-icons/md";
import { RiLock2Fill } from "react-icons/ri";
import { Link, Navigate } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { Context } from "../../main";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const { isAuthorized, setIsAuthorized } = useContext(Context);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/user/login",
        { email, password, role },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setEmail("");
      setPassword("");
      setRole("");
      setIsAuthorized(true);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:4000/api/v1/user/auth/google";
  };

  if (isAuthorized) {
    return <Navigate to="/" />;
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Sign In</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Login As</label>
            <div className="input-group">
              <FaRegUser />
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Select Role</option>
                <option value="Employer">Employer</option>
                <option value="Job Seeker">Job Seeker</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-group">
              <MdOutlineMailOutline />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="input-group">
              <RiLock2Fill />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>
          </div>
          <button type="submit">Sign In</button>
          <button type="button" onClick={handleGoogleLogin}>
            Sign In with Google
          </button>
        </form>
        <Link to="/register">Create Account</Link>
      </div>
    </div>
  );
};

export default Login;