import { Link } from 'react-router-dom';
import MoodTrackerBar from './MoodTrackerBar';
import './simpleCSS.css';

const Navbar = () => {
  // DELETE: const { logout, user } = useContext(UserContext);

  // ADD: Mock data
  const user = { name: 'Pete', id: 1 };
  const logout = () => console.log('Logged out locally');

  return (
    <div>
      <h1 className='logButton'>
        <Link to='/'>
          <button onClick={logout} className='logoutButton'>
            Log Out
          </button>
        </Link>
      </h1>
      <h2 className='nav-bar'></h2>
      <MoodTrackerBar />
    </div>
  );
};

export default Navbar;
