import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="flex justify-between items-center px-6 py-3 border-b">
      <h1 className="text-xl font-bold">GigFlow</h1>

      <div className="flex gap-4 items-center">
        {user && (
          <>
            <Link to="/" className="text-blue-600">
              Gigs
            </Link>

            <Link to="/post" className="text-green-600">
              Post Job
            </Link>

            <button
              onClick={() => dispatch(logoutUser())}
              className="text-red-600"
            >
              Logout
            </button>
          </>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
