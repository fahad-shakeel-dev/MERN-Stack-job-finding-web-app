// import React, { useContext, useEffect, useState } from "react";
// import { Context } from "../../main";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import ResumeModal from "./ResumeModal";

// const MyApplications = () => {
//   const { user } = useContext(Context);
//   const [applications, setApplications] = useState([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [resumeImageUrl, setResumeImageUrl] = useState("");

//   const { isAuthorized } = useContext(Context);
//   const navigateTo = useNavigate();

//   useEffect(() => {
//     try {
//       if (user && user.role === "Employer") {
//         axios
//           .get("http://localhost:4000/api/v1/application/employer/getall", {
//             withCredentials: true,
//           })
//           .then((res) => {
//             setApplications(res.data.applications);
//           });
//       } else {
//         axios
//           .get("http://localhost:4000/api/v1/application/jobseeker/getall", {
//             withCredentials: true,
//           })
//           .then((res) => {
//             setApplications(res.data.applications);
//           });
//       }
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   }, [isAuthorized]);

//   if (!isAuthorized) {
//     navigateTo("/");
//   }

//   const deleteApplication = (id) => {
//     try {
//       axios
//         .delete(`http://localhost:4000/api/v1/application/delete/${id}`, {
//           withCredentials: true,
//         })
//         .then((res) => {
//           toast.success(res.data.message);
//           setApplications((prevApplication) =>
//             prevApplication.filter((application) => application._id !== id)
//           );
//         });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   const openModal = (imageUrl) => {
//     setResumeImageUrl(imageUrl);
//     setModalOpen(true);
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//   };

//   return (
//     <section className="my_applications page">
//       {user && user.role === "Job Seeker" ? (
//         <div className="container">
//           <h1>My Applications</h1>
//           {applications.length <= 0 ? (
//             <>
//               {" "}
//               <h4>No Applications Found</h4>{" "}
//             </>
//           ) : (
//             applications.map((element) => {
//               return (
//                 <JobSeekerCard
//                   element={element}
//                   key={element._id}
//                   deleteApplication={deleteApplication}
//                   openModal={openModal}
//                 />
//               );
//             })
//           )}
//         </div>
//       ) : (
//         <div className="container">
//           <h1>Applications From Job Seekers</h1>
//           {applications.length <= 0 ? (
//             <>
//               <h4>No Applications Found</h4>
//             </>
//           ) : (
//             applications.map((element) => {
//               return (
//                 <EmployerCard
//                   element={element}
//                   key={element._id}
//                   openModal={openModal}
//                 />
//               );
//             })
//           )}
//         </div>
//       )}
//       {modalOpen && (
//         <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
//       )}
//     </section>
//   );
// };

// export default MyApplications;

// const JobSeekerCard = ({ element, deleteApplication, openModal }) => {
//   return (
//     <>
//       <div className="job_seeker_card">
//         <div className="detail">
//           <p>
//             <span>Name:</span> {element.name}
//           </p>
//           <p>
//             <span>Email:</span> {element.email}
//           </p>
//           <p>
//             <span>Phone:</span> {element.phone}
//           </p>
//           <p>
//             <span>Address:</span> {element.address}
//           </p>
//           <p>
//             <span>CoverLetter:</span> {element.coverLetter}
//           </p>
//         </div>
//         <div className="resume">
//           <img
//             src={element.resume.url}
//             alt="resume"
//             onClick={() => openModal(element.resume.url)}
//           />
//         </div>
//         <div className="btn_area">
//           <button onClick={() => deleteApplication(element._id)}>
//             Delete Application
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// const EmployerCard = ({ element, openModal }) => {
//   return (
//     <>
//       <div className="job_seeker_card">
//         <div className="detail">
//           <p>
//             <span>Name:</span> {element.name}
//           </p>
//           <p>
//             <span>Email:</span> {element.email}
//           </p>
//           <p>
//             <span>Phone:</span> {element.phone}
//           </p>
//           <p>
//             <span>Address:</span> {element.address}
//           </p>
//           <p>
//             <span>CoverLetter:</span> {element.coverLetter}
//           </p>
//         </div>
//         <div className="resume">
//           <img
//             src={element.resume.url}
//             alt="resume"
//             onClick={() => openModal(element.resume.url)}
//           />
//         </div>
//       </div>
//     </>
//   );
// };







import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Basic ResumeModal implementation to avoid errors
const ResumeModal = ({ imageUrl, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {imageUrl ? (
          <img src={imageUrl} alt="Resume" className="modal-image" />
        ) : (
          <p>No resume image available</p>
        )}
      </div>
    </div>
  );
};

const MyApplications = () => {
  const { user, isAuthorized } = useContext(Context) || { user: null, isAuthorized: false };
  const [applications, setApplications] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeImageUrl, setResumeImageUrl] = useState("");

  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isAuthorized || !user) {
      navigateTo("/");
      return;
    }
    const fetchApplications = async () => {
      try {
        const url = user.role === "Employer"
          ? "http://localhost:4000/api/v1/application/employer/getall"
          : "http://localhost:4000/api/v1/application/jobseeker/getall";
        const { data } = await axios.get(url, { withCredentials: true });
        setApplications(data.applications || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch applications");
        setApplications([]);
      }
    };
    fetchApplications();
  }, [isAuthorized, user, navigateTo]);

  const deleteApplication = async (id) => {
    if (!id) return;
    try {
      const { data } = await axios.delete(
        `http://localhost:4000/api/v1/application/delete/${id}`,
        { withCredentials: true }
      );
      toast.success(data.message);
      setApplications((prev) => prev.filter((app) => app._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete application");
    }
  };

  const openModal = (imageUrl) => {
    if (imageUrl) {
      setResumeImageUrl(imageUrl);
      setModalOpen(true);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setResumeImageUrl("");
  };

  const title = user?.role === "Job Seeker" ? "My Applications" : "Applications From Job Seekers";

  return (
    <section className="my-applications">
      <div className="my-applications__container">
        <header className="my-applications__header">
          <h1 className="my-applications__title">{title}</h1>
        </header>
        {applications.length === 0 ? (
          <h4 className="my-applications__empty">No Applications Found</h4>
        ) : (
          <div className="my-applications__grid">
            {applications.map((element) => (
              <div className="application-card" key={element._id || Math.random()}>
                <div className="application-card__details">
                  <p><span>Name:</span> {element.name || "N/A"}</p>
                  <p><span>Email:</span> {element.email || "N/A"}</p>
                  <p><span>Phone:</span> {element.phone || "N/A"}</p>
                  <p><span>Address:</span> {element.address || "N/A"}</p>
                  <p><span>Cover Letter:</span> {element.coverLetter || "N/A"}</p>
                </div>
                <div className="application-card__resume">
                  {element.resume?.url ? (
                    <img
                      src={element.resume.url}
                      alt="Resume"
                      onClick={() => openModal(element.resume.url)}
                      className="resume-image"
                    />
                  ) : (
                    <p>No resume available</p>
                  )}
                </div>
                {user?.role === "Job Seeker" && (
                  <div className="application-card__actions">
                    <button
                      className="delete-button"
                      onClick={() => deleteApplication(element._id)}
                    >
                      Delete Application
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {modalOpen && <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />}
    </section>
  );
};

export default MyApplications;