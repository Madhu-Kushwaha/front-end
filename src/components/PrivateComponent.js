import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateComponent = () => {
      const auth = localStorage.getItem('user');
     return auth? <Outlet />:<Navigate to="/signup" />
}

export default PrivateComponent

// import React, { useEffect, useState } from 'react';
// import { Navigate, Outlet } from 'react-router-dom';

// const PrivateComponent = () => {
//   const [auth, setAuth] = useState(localStorage.getItem('user'));

//   useEffect(() => {
//     const handleStorageChange = () => {
//       setAuth(localStorage.getItem('user'));
//     };

//     window.addEventListener('storage', handleStorageChange);

//     return () => {
//       window.removeEventListener('storage', handleStorageChange);
//     };
//   }, []);

//   return auth ? <Outlet /> : <Navigate to="/signup" />;
// };

// export default PrivateComponent;
