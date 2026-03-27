import { useState } from "react";
import { IoSend } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { sendMessageThunk } from "../../../store/features/message/message.thunk";

const SendMessage = () => {
  const [inputMessage, setInputMessage] = useState("");
  const selectedUser = useSelector((state) => state.user.selectedUser);
  const dispatch = useDispatch();

  const handleMessageSent = () => {
    dispatch(
      sendMessageThunk({
        receiverId: selectedUser?._id,
        message: inputMessage,
      }),
    );

    setInputMessage('')
  };

  return (
    <div className="w-full p-2 flex gap-2">
      <input
        type="text"
        placeholder="Type a message"
        className="input w-full h-13"
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
      />
      <button
        className="btn btn-primary h-full w-25 text-xl"
        onClick={handleMessageSent}
      >
        <IoSend />
      </button>
    </div>
  );
};

export default SendMessage;
