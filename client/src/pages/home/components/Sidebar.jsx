import { IoSearch } from "react-icons/io5";
import User from "./User";
import { useDispatch, useSelector } from "react-redux";
import {
  getOtherUsersProfileThunk,
  logoutUserThunk,
} from "../../../store/features/user/user.thunk";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const [searchInput, setSearchInput] = useState('');
  const {userProfile, otherUsersProfile} = useSelector((state) => state.user);
  const [users, setUsers] = useState([]);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await dispatch(logoutUserThunk());
  };

  useEffect(() => {
    dispatch(getOtherUsersProfileThunk());
  }, []);

  useEffect(() => {
    if(!searchInput) setUsers(otherUsersProfile);
    else {
      setUsers(otherUsersProfile.filter(user => user.fullName.toLowerCase().includes(searchInput.toLowerCase()) ||  user.email.toLowerCase().includes(searchInput.toLowerCase())))
    }
  }, [searchInput, otherUsersProfile])
  
  return (
    <div className="max-w-[20rem] w-full h-screen flex flex-col border-r border-r-white/10">
      {/* Logo */}

      <div className="border-b border-b-white/40">
        <div className="bg-[black] h-10 rounded-lg p-2">
          <h1 className="text-[#7480FF] font-bold">NexTalk</h1>
        </div>
      </div>

      {/* Search box */}

      <div className="pl-2 pr-2 pb-2 pt-1">
        <label className="input">
          <IoSearch />
          <input type="search" required placeholder="Search" onChange={(e) => setSearchInput(e.target.value)} />
        </label>
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto">
        {users?.map((user, idx) => (
          <User key={idx} user={user} />
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-t-white/10 p-3 flex justify-between items-center">
       <div className="flex items-center gap-3">
         <div className="avatar w-10">
          <div className="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
            <img src={userProfile?.profileImage} />
          </div>
        </div>
        <p>{userProfile?.fullName}</p>
       </div>
        <button
          className="btn btn-primary btn-sm w-22 rounded-xl"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
