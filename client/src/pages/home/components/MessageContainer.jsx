import Message from "./Message";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getMessageThunk } from "../../../store/features/message/message.thunk";
import SendMessage from "./SendMessage";

const MessageContainer = () => {
  const selectedUser = useSelector((state) => state.user.selectedUser);
  const messages = useSelector((state) => state.message?.messages);
  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedUser?._id) {
      dispatch(getMessageThunk(selectedUser?._id));
    }
  }, []);

  return (
    <>
      {selectedUser != null ? (
        <div className="w-full h-screen flex flex-col">
          {/* Header */}
          {selectedUser && (
            <div className="w-full flex items-center gap-3 p-2 border-b border-b-white/20">
              <div className="avatar w-15">
                <div className="w-24 rounded-full">
                  <img src={selectedUser?.profileImage} />
                </div>
              </div>

              <div>
                <h1>{selectedUser?.fullName}</h1>
                <p className="text-xs text-white/60">{selectedUser?.email}</p>
              </div>
            </div>
          )}

          {/* Message box */}

          <div className="flex-1 p-4 overflow-y-auto justify-end">
            {messages?.map((messageDetails, idx) => (
              <Message key={idx} messageDetails={messageDetails} />
            ))}
          </div>

          {/* Input box */}
          <SendMessage />

        </div>
      ) : (
        <div className="flex justify-center items-center flex-col w-full gap-3">
          <h2>Welcome to NexTalk</h2>
          <p className="text-2xl">Please select a user to continue</p>
        </div>
      )}
    </>
  );
};

export default MessageContainer;
