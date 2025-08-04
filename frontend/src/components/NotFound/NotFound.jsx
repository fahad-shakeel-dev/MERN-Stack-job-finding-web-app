// import React from 'react'
// import { Link } from 'react-router-dom'

// const NotFound = () => {
//   return (
//     <>
//         <section className='page notfound'>
//           <div className="content">
//             <img src="/notfound.png" alt="notfound" />
//             <Link to={'/'}>RETURN TO HOME PAGE</Link>
//           </div>
//         </section>
//     </>
//   )
// }

// export default NotFound






import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="not-found__container">
        <div className="not-found__content">
          <img
            src="/notfound.png"
            alt="404 Not Found"
            className="not-found__image"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <Link to="/" className="not-found__link">
            RETURN TO HOME PAGE
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;