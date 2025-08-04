// import React, { useContext, useEffect, useState } from "react";
// import { Context } from "../../main";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { GiHamburgerMenu } from "react-icons/gi";

// const Navbar = () => {
//   const [show, setShow] = useState(false);
//   const { isAuthorized, setIsAuthorized, user } = useContext(Context);
//   const navigateTo = useNavigate();

//   const handleLogout = async () => {
//     try {
//       const response = await axios.get(
//         "http://localhost:4000/api/v1/user/logout",
//         {
//           withCredentials: true,
//         }
//       );
//       toast.success(response.data.message);
//       setIsAuthorized(false);
//       navigateTo("/login");
//     } catch (error) {
//       toast.error(error.response.data.message), setIsAuthorized(true);
//     }
//   };

//   return (
//     <nav className={isAuthorized ? "navbarShow" : "navbarHide"}>
//       <div className="container">
//         <div className="logo">
//           <img src="/JobZee-logos__white.png" alt="logo" />
//         </div>
//         <ul className={!show ? "menu" : "show-menu menu"}>
//           <li>
//             <Link to={"/"} onClick={() => setShow(false)}>
//               HOME
//             </Link>
//           </li>
//           <li>
//             <Link to={"/job/getall"} onClick={() => setShow(false)}>
//               ALL JOBS
//             </Link>
//           </li>
//           <li>
//             <Link to={"/applications/me"} onClick={() => setShow(false)}>
//               {user && user.role === "Employer"
//                 ? "APPLICANT'S APPLICATIONS"
//                 : "MY APPLICATIONS"}
//             </Link>
//           </li>
//           {user && user.role === "Employer" ? (
//             <>
//               <li>
//                 <Link to={"/job/post"} onClick={() => setShow(false)}>
//                   POST NEW JOB
//                 </Link>
//               </li>
//               <li>
//                 <Link to={"/job/me"} onClick={() => setShow(false)}>
//                   VIEW YOUR JOBS
//                 </Link>
//               </li>
//             </>
//           ) : (
//             <></>
//           )}

//           <button onClick={handleLogout}>LOGOUT</button>
//         </ul>
//         <div className="hamburger">
//           <GiHamburgerMenu onClick={() => setShow(!show)} />
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




import React, { useContext, useState, useEffect } from "react";
import { Context } from "../../main";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
// import "./Navbar.css";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { isAuthorized, setIsAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  // Toggle body class to prevent scrolling
  useEffect(() => {
    if (show) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.classList.remove("menu-open"); // Cleanup
    };
  }, [show]);

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/user/logout",
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      setIsAuthorized(false);
      navigateTo("/login");
    } catch (error) {
      toast.error(error.response.data.message);
      setIsAuthorized(true);
    }
  };

  return (
    <nav className={isAuthorized ? "navbarShow" : "navbarHide"}>
      <div className="container">
        <div className="logo">Jobians</div>
        <div className="menu-wrapper">
          <ul className={!show ? "menu" : "show-menu menu active"}>
            <li>
              <Link to="/" onClick={() => setShow(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/job/getall" onClick={() => setShow(false)}>
                All Jobs
              </Link>
            </li>
            <li>
              <Link to="/applications/me" onClick={() => setShow(false)}>
                {user && user.role === "Employer"
                  ? "Applicant's Applications"
                  : "My Applications"}
                  
              </Link>
            </li>
            {user && user.role === "Employer" ? (
              <>
                <li>
                  <Link to="/job/post" onClick={() => setShow(false)}>
                    Post New Job
                  </Link>
                </li>
                <li>
                  <Link to="/job/me" onClick={() => setShow(false)}>
                    View Your Jobs
                  </Link>
                </li>
              </>
            ) : null}
            <button onClick={handleLogout}>Logout</button>
          </ul>
          <div className="hamburger">
            <GiHamburgerMenu onClick={() => setShow(true)} />
          </div>
          {show && (
            <div className="close-button">
              <IoClose onClick={() => setShow(false)} />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;