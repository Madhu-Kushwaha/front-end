import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  let user = null;

  try {
    const auth = localStorage.getItem('user');
    user = auth && auth !== "undefined" ? JSON.parse(auth) : null;
  } catch (e) {
    console.error("Invalid user data in localStorage:", e);
    user = null;
  }

  const logout = () => {
    localStorage.clear();
    navigate('/signup');
  };

  return (
    <div>
      {user ? (
        <ul className='nav-ul'>
          <li><Link to="/">Products</Link></li>
          <li><Link to="/add">Add Product</Link></li>
          <li><Link to="/profile">Profile</Link></li>

          {/* Show Logout and Username */}
          <li className='nav-right'>
            <Link onClick={logout} to="/signup">Logout</Link>
            &nbsp; 👋 {user?.result?.name || user?.user?.name || 'User'}
          </li>
        </ul>
      ) : (
        <ul className='nav-ul nav-right'>
          <li><Link to="/signup">SignUp</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      )}
    </div>
  );
};

export default Nav;
