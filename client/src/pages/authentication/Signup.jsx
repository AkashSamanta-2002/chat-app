import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUserThunk } from "../../store/features/user/user.thunk";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    gender: "male",
    password: "",
    confirmPassword: "",
    image: "",
  });

  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle image
  const handleImage = (e) => {
    const file = e.target.files[0];
    setFormData({
      ...formData,
      image: file,
    });
  };

  const handleSignup = async () => {
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password and confirm password need to be same");
      return;
    }

    const response = await dispatch(registerUserThunk(formData));

    if (response?.payload?.success) {
      navigate("/");
    }
  };

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated]);

  return (
    <div className="flex justify-center items-center h-screen p-10">
      <fieldset className="fieldset bg-base-300 border-base-300 rounded-box w-150 border p-4 flex flex-col gap-2">
        <legend className="fieldset-legend text-2xl">Signup</legend>

        <label className="label text-xl">Full Name</label>
        <input
          type="text"
          name="fullName"
          className="input w-full"
          placeholder="Full Name"
          onChange={handleFormData}
        />

        <label className="label text-xl">Email</label>
        <input
          type="email"
          name="email"
          className="input w-full"
          placeholder="Email"
          onChange={handleFormData}
        />

        <label className="label text-xl">Gender</label>
        <div className="input flex justify-around cursor-pointer">
          <label className="label text-xs" htmlFor="male">
            Male
            <input
              type="radio"
              name="gender"
              id="male"
              value="male"
              className="radio radio-primary "
              defaultChecked
              onChange={handleFormData}
            />
          </label>

          <label className="label text-xs" htmlFor="female">
            Female
            <input
              type="radio"
              id="female"
              name="gender"
              value="female"
              className="radio radio-primary"
              onChange={handleFormData}
            />
          </label>
          <label className="label text-xs" htmlFor="other">
            Other
            <input
              type="radio"
              id="other"
              name="gender"
              value="other"
              className="radio radio-primary"
              onChange={handleFormData}
            />
          </label>
        </div>

        <label className="label text-xl">Password</label>
        <input
          type="password"
          name="password"
          className="input w-full"
          placeholder="Password"
          onChange={handleFormData}
        />

        <label className="label text-xl">Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          className="input w-full"
          placeholder="Enter Password Again"
          onChange={handleFormData}
        />

        {/* <label className="label text-xl">Profile Image</label>
        <input
          type="file"
          name="image"
          className="file-input"
          onChange={handleImage}
        /> */}

        <button className="btn btn-primary mt-4" onClick={handleSignup}>
          Signup
        </button>
        <p className="label">
          Already have an account?
          <NavLink className="text-blue-400 hover:underline" to="/login">
            Login
          </NavLink>
        </p>
      </fieldset>
    </div>
  );
};

export default Signup;
