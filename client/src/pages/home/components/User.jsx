import { getMessageThunk } from "../../../store/features/message/message.thunk";
import { setSelectedUser } from "../../../store/features/user/user.slice";
import { useDispatch, useSelector } from "react-redux";

const User = ({ user }) => {
  const { selectedUser } = useSelector((state) => state.user);
  const { onlineUsers } = useSelector((state) => state.socket);
  const dispatch = useDispatch();

  const isOnline = onlineUsers?.includes(user?._id);
  
  const handleSelectUser = () => {
    dispatch(setSelectedUser(user));
    dispatch(getMessageThunk(user._id));
  };

  return (
    <div
      className={`flex gap-3 items-center p-2 text-white/70 cursor-pointer hover:bg-gray-700 rounded-xl ${selectedUser?._id == user?._id ? "bg-gray-700" : ""}`}
      onClick={handleSelectUser}
    >
      <div className={`avatar w-13 ${isOnline && 'avatar-online'}`}>
        <div className="w-24 rounded-full">
          <img src={user?.profileImage} />
        </div>
      </div>
      <div>
        <h2 className="line-clamp-1">{user?.fullName}</h2>
        <p className="text-xs line-clamp-1">{user?.email}</p>
      </div>
    </div>
  );
};

export default User;
