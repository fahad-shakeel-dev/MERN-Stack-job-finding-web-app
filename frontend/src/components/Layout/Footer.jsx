// import React, { useContext } from "react";
// import { Context } from "../../main";
// import { Link } from "react-router-dom";
// import { FaFacebookF, FaYoutube, FaLinkedin } from "react-icons/fa";
// import { RiInstagramFill } from "react-icons/ri";

// const Footer = () => {
//   const { isAuthorized } = useContext(Context);
//   return (
//     <footer className={isAuthorized ? "footerShow" : "footerHide"}>
//       <div>&copy; All Rights Reserved By CodeWithZeeshu.</div>
//       <div>
//         <Link to={"https://www.facebook.com/profile.php?id=100030535123397"} target="_blank">
//           <FaFacebookF />
//         </Link>
//         <Link to={"https://www.youtube.com/@CodeWithZeeshu"} target="_blank">
//           <FaYoutube />
//         </Link>
//         <Link to={"https://www.youtube.com/@CodeWithZeeshu"} target="_blank">
//           <FaLinkedin />
//         </Link>
//         <Link to={"https://www.instagram.com/z_4_zeeshuuu/"} target="_blank">
//           <RiInstagramFill />
//         </Link>
//       </div>
//     </footer>
//   );
// };

// export default Footer;











import React, { useContext } from "react";
import { Context } from "../../main";
import { Link } from "react-router-dom";
import { FaFacebookF, FaYoutube, FaLinkedin } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
// import "./Footer.css";

const Footer = () => {
  const { isAuthorized } = useContext(Context);

  return (
    <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      <div className="container">
        <div className="footer-section">
          <h4>About Jobians</h4>
          <p>
            Jobians connects job seekers and employers with a seamless platform to
            find and post opportunities, empowering careers and businesses worldwide.
          </p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/job/getall">All Jobs</Link>
            </li>
            <li>
              <Link to="/applications/me">My Applications</Link>
            </li>
            <li>
              <Link to="/job/post">Post a Job</Link>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@jobians.com</p>
          <p>Phone: +1 (800) 555-1234</p>
          <p>Address: 123 Career St, Suite 100, USA</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <Link to="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF />
            </Link>
            <Link to="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </Link>
            <Link to="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </Link>
            <Link to="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <RiInstagramFill />
            </Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Jobians. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;