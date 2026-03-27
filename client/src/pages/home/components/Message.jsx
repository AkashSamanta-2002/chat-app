import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ messageDetails }) => {
  const { userProfile, selectedUser } = useSelector((state) => state.user);

  const messageReference = useRef(null);
  useEffect(() => {
    if (messageReference?.current) {
      messageReference?.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <div
        ref={messageReference}
        className={`chat ${userProfile?._id === messageDetails?.senderId ? "chat-end" : "chat-start"}`}
      >
        <div className="chat-image avatar">
          <div className="w-10 rounded-full">
            <img
              alt="Tailwind CSS chat bubble component"
              src={
                userProfile?._id === messageDetails?.senderId
                  ? userProfile?.profileImage
                  : selectedUser?.profileImage
              }
            />
          </div>
        </div>
        <div className="chat-header">
          {/* <time className="text-xs opacity-50">{messageDetails?}</time> */}
        </div>
        <div className="chat-bubble">{messageDetails?.message}</div>
      </div>
    </>
  );
};

export default Message;
