import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeToken } from "../features/auth/authSlice";
import useAuth from '../features/auth/useAuth';

const Header = () => {

  const { isUserLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [objToken] = useAuth();

  const deletTokenLeave = () => {
    if (objToken) {
      dispatch(removeToken());
      navigate("/login");
    }
  };

  return (
    <div id="h" >
      {isUserLoggedIn && <button id="dCon" onClick={deletTokenLeave} > התנתקות</button>}
      <nav>
        <NavLink className="navLink" to="/">דף הבית</NavLink>
        {!isUserLoggedIn && <NavLink className="navLink" to="/register">הרשמה</NavLink>}
        {!isUserLoggedIn && <NavLink className="navLink" to="/login">התחברות</NavLink>}
        {isUserLoggedIn && <NavLink className="navLink" to="/games">משחקים</NavLink>}
        {isUserLoggedIn && objToken?.role === "User" && <NavLink className="navLink" to="/basket">הסל שלי</NavLink>}
        {isUserLoggedIn && objToken?.role === "Admin" && <NavLink className="navLink" to="/addGame">הוספת משחק</NavLink>}
      </nav>
      <div id="h2" >
        <img id="img1" src="/logo.png" alt="לוגו בית הצעצוע" />
      </div>
    </div>
  );
};

export default Header;


