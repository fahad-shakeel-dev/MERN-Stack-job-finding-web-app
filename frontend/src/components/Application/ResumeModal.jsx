// import React from "react";

// const ResumeModal = ({ imageUrl, onClose }) => {
//   return (
//     <div className="resume-modal">
//       <div className="modal-content">
//         <span className="close" onClick={onClose}>
//           &times;
//         </span>
//         <img src={imageUrl} alt="resume" />
//       </div>
//     </div>
//   );
// };

// export default ResumeModal;




import React from "react";

const ResumeModal = ({ imageUrl, onClose }) => {
  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="resume-modal-close" onClick={onClose}>
          &times;
        </button>
        {imageUrl ? (
          <img src={imageUrl} alt="Resume" className="resume-modal-image" />
        ) : (
          <p className="resume-modal-error">No resume image available</p>
        )}
      </div>
    </div>
  );
};

export default ResumeModal;