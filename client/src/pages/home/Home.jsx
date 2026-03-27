import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import MessageContainer from "./components/MessageContainer";
import { useDispatch, useSelector } from "react-redux";
import {
  initialiseSocket,
  setOnlineUsers,
} from "../../store/features/socket/socket.slice";
import { setMessages } from '../../store/features/message/message.slice'

const Home = () => {
  const { userProfile, isAuthenticated } = useSelector((state) => state.user);
  const { socket } = useSelector((state) => state.socket);
  const dispatch = useDispatch();
  
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(initialiseSocket(userProfile?._id));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!socket) return;
    socket.on("onlineUsers", (onlineUsers) => {
      dispatch(setOnlineUsers(onlineUsers));
    });

    socket.on("newMessage", (newMessage) => {
      dispatch(setMessages(newMessage))
    });

    return () => {
      if(socket?.connected) socket.close();
    };
  }, [socket]);

  return (
    <div className="flex">
      <Sidebar />
      <MessageContainer />
    </div>
  );
};

export default Home;
