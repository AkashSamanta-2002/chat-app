import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUserThunk } from "../../store/features/user/user.thunk";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async() => {
    const response = await dispatch(loginUserThunk(formData));
    if(response?.payload?.success) {
      navigate('/');
    }
  };

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated]);


  return (
    <div className="flex justify-center items-center h-screen p-10">
      <fieldset className="fieldset bg-base-300 border-base-300 rounded-box w-150 border p-4">
        <legend className="fieldset-legend text-2xl">Login</legend>

        <label className="label text-xl">Email</label>
        <input
          type="email"
          name="email"
          className="input w-full"
          placeholder="Email"
          value={formData.email}
          onChange={handleFormData}
        />

        <label className="label text-xl">Password</label>
        <input
          type="password"
          name="password"
          className="input w-full"
          placeholder="Password"
          value={formData.password}
          onChange={handleFormData}
        />

        <button className="btn btn-primary mt-4" onClick={handleLogin}>
          Login
        </button>
        <p className="label">
          Not have an account?
          <NavLink className="text-blue-400 hover:underline" to="/signup">
            Register
          </NavLink>
        </p>
      </fieldset>
    </div>
  );
};

export default Login;
