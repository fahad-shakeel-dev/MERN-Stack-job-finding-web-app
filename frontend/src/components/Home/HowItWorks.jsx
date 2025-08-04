// import React from "react";
// import { FaUserPlus } from "react-icons/fa";
// import { MdFindInPage } from "react-icons/md";
// import { IoMdSend } from "react-icons/io";

// const HowItWorks = () => {
//   return (
//     <>
//       <div className="howitworks">
//         <div className="container">
//           <h3>How JobZee Works</h3>
//           <div className="banner">
//             <div className="card">
//               <FaUserPlus />
//               <p>Create Account</p>
//               <p>
//                 Lorem, ipsum dolor sit amet consectetur adipisicing elit.
//                 Consequuntur, culpa.
//               </p>
//             </div>
//             <div className="card">
//               <MdFindInPage />
//               <p>Find a Job/Post a Job</p>
//               <p>
//                 Lorem, ipsum dolor sit amet consectetur adipisicing elit.
//                 Consequuntur, culpa.
//               </p>
//             </div>
//             <div className="card">
//               <IoMdSend />
//               <p>Apply For Job/Recruit Suitable Candidates</p>
//               <p>
//                 Lorem, ipsum dolor sit amet consectetur adipisicing elit.
//                 Consequuntur, culpa.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default HowItWorks;



import React from "react";
import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";
// import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <div className="howitworks">
      <div className="container">
        <h3>How Jobians Works</h3>
        <div className="banner">
          <div className="card">
            <FaUserPlus />
            <p>Create Account</p>
            <p>Sign up easily as a job seeker or employer to start exploring opportunities or posting jobs.</p>
          </div>
          <div className="card">
            <MdFindInPage />
            <p>Find or Post Jobs</p>
            <p>Browse thousands of job listings or post openings to connect with top talent effortlessly.</p>
          </div>
          <div className="card">
            <IoMdSend />
            <p>Apply or Recruit</p>
            <p>Apply for your dream job or recruit the perfect candidate with our streamlined platform.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;