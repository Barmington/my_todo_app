import { IoMenu } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import TodoContext from '../contextApi/todoContextProvider';

function NavBar() {
  const { user } = useContext(TodoContext);
  function greeting() {
    const now = new Date();
    const hour = now.getHours();

    let sayGreeting;

    if (hour < 12) {
      sayGreeting = 'Good morning';
    } else if (hour < 17) {
      sayGreeting = 'Good afternoon';
    } else {
      sayGreeting = 'Good evening';
    }

    return sayGreeting;
  }

  return (
    <nav>
      <div className="mb-3 bg-(--surface) ">
        <div className="flex justify-between items-center pr-2 mt-0">
          <div>
            <IoMenu size={30} />
          </div>

          {/* <img
            className="h-10 w-10 rounded-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6rgrgoiWJCJKcYiL_CyM-Rqlnl-_h9vdwBumKZxgzCqDkrBGPNH5I30I&s"
            alt="User image"
          /> */}
          <Link to="/logout">
            <p>Logout</p>
          </Link>
        </div>
        <h3>
          {greeting()}, {user?.firstname}
        </h3>
      </div>
    </nav>
  );
}

export default NavBar;
