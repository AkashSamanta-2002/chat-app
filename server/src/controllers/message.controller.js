import Message from "../model/message.model.js";
import Conversation from "../model/conversation.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { errorHandler } from "../utils/errorHandler.util.js";
import { getSocketIdByUserId, io } from '../app.js'

export const sendMessage = asyncHandler(async (req, res, next) => {
  // Get userId from req
  const senderId = req.user?._id;
  const receiverId = req.params.receiverId;
  const message = req.body.message;

  if (!senderId || !receiverId || !message) {
    return next(new errorHandler("All fields are required", 400));
  }

  // Find  conversation by sender and receiver id
  let conversation = await Conversation.findOne({
    participants: { $all: [receiverId, senderId] },
  });

  // If no previous conversation then create
  if (!conversation) {
    conversation = await Conversation.create({
      participants: [senderId, receiverId],
    });
  }

  // create message
  const newMessage = await Message.create({
    message,
    senderId,
    receiverId,
  });

  if (newMessage) {
    conversation.messages.push(newMessage._id);
    await conversation.save();
  }

  // web socket
  const receiverSocketId = getSocketIdByUserId(receiverId);
  io.to(receiverSocketId).emit("newMessage", newMessage);

  return res.status(200).json({
    success: true,
    status: 200,
    responseData: newMessage,
  });
});

export const getMessages = asyncHandler(async (req, res, next) => {
  // Get userId from req
  const userId = req.user?._id;
  const otherParticipantId = req.params.receiverId;

  if (!userId || !otherParticipantId) {
    return next(new errorHandler("All fields are required", 400));
  }

  // Find  conversation by sender and receiver id
  let messages = await Conversation.findOne({
    participants: { $all: [userId, otherParticipantId] },
  }).populate("messages");

  return res.status(200).json({
    success: true,
    status: 200,
    responseData: messages,
  });
});
