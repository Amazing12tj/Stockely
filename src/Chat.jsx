import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { SlOptionsVertical } from "react-icons/sl";
import "./support.css";
import React, { useState, useEffect, useContext, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { format, isToday, isYesterday, formatDistanceToNow } from "date-fns";
import { FiPhone } from "react-icons/fi";
import axios from "axios";
import { AppContext } from "./context/Appcontext";
import { IoSend } from "react-icons/io5";
import { FaCircleExclamation, FaCircleUser } from "react-icons/fa6";
import { FaFlag } from "react-icons/fa";
import { io } from "socket.io-client";
import { MdOutlinePending } from "react-icons/md";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useParams } from "react-router-dom";

function Chat() {
  const { backendUrl, currentUser } = useContext(AppContext);
  const [fetchMessages, setFetchMessages] = useState(false);
  const [showChatsOptions, setShowChatsOptions] = useState(false);
  const [showChatOptions, setShowChatOptions] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState(null);
  const containerRef = useRef();
  const listsRef = useRef();
  const bodyRef = useRef();
  const chatlistsRef = useRef();
  const chatbodyRef = useRef();
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();

  const socket = io(backendUrl);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    const socket = io(backendUrl);
    socket.connect();

    socket.on("newMessage", () => {
      setFetchMessages((prevState) => !prevState);
    });

    const handleBeforeUnload = () => {
      socket.disconnect();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      socket.disconnect();
    };
  }, [backendUrl]);

  useEffect(() => {
    const getChats = async () => {
      if (currentUser) {
        try {
          const endpoint =
            currentUser.type === "buyer"
              ? `${backendUrl}/support/get-chats`
              : `${backendUrl}/support/get-seller-chats`;
          const response = await axios.post(endpoint, {
            apiKey: currentUser.apiKey,
          });

          // Sorting logic
          const sortedChats = response.data.sort((a, b) => {
            if (currentUser.type === "buyer") {
              if (!a.userSeen && b.userSeen) return -1; // Prioritize unseen chats for buyer
              if (a.userSeen && !b.userSeen) return 1;
            } else {
              if (!a.sellerSeen && b.sellerSeen) return -1; // Prioritize unseen chats for seller
              if (a.sellerSeen && !b.sellerSeen) return 1;
            }

            // If all are seen, sort by last message timestamp
            const timeA = a.latestMessage?.timestamp || 0;
            const timeB = b.latestMessage?.timestamp || 0;
            return new Date(timeB) - new Date(timeA);
          });

          const mainChat = sortedChats.find((chat) => chat.id === parseInt(id));
          setChat(mainChat);
        } catch (error) {
          console.log(error);
        }
      }
    };

    getChats();
  }, [currentUser, fetchMessages]);

  useEffect(() => {
    scrollToBottom();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  useEffect(() => {
    const getMessages = async () => {
      if (currentUser && id) {
        try {
          const response = await axios.post(
            `${backendUrl}/support/get-messages`,
            {
              apiKey: currentUser.apiKey,
              chatId: parseInt(id),
            }
          );
          const messages = response.data;
          setMessages(messages);
        } catch (error) {
          console.log(error);
        }
      }
    };

    getMessages();
  }, [id, currentUser, fetchMessages]);

  useEffect(() => {
    let handler = (e) => {
      if (
        !bodyRef.current?.contains(e.target) &&
        !listsRef.current?.contains(e.target)
      ) {
        setShowChatsOptions(false);
      }
    };
    if (showChatsOptions) {
      document.addEventListener("mousedown", handler);
    }

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  useEffect(() => {
    let handler = (e) => {
      if (
        !chatbodyRef.current?.contains(e.target) &&
        !chatlistsRef.current?.contains(e.target)
      ) {
        setShowChatOptions(false);
      }
    };
    if (showChatOptions) {
      document.addEventListener("mousedown", handler);
    }

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const markAsSeen = async () => {
    try {
      const response = await axios.post(`${backendUrl}/support/mark-as-seen`, {
        apiKey: currentUser.apiKey,
        chatId: parseInt(id),
      });
      setFetchMessages((prev) => !prev);
    } catch (error) {
      console.log(error);
    }
  };

  function formatDate(timestamp) {
    if (timestamp) {
      const date = timestamp;
      return `${format(date, "p")}`;
    }
    return ""; // Handle undefined or null timestamps
  }

  function formatLastMessageDate(timestamp) {
    if (timestamp) {
      const date = timestamp;

      if (isToday(date)) {
        return `${format(date, "p")}`;
      } else if (isYesterday(date)) {
        return `Yesterday, ${format(date, "p")}`;
      } else {
        return formatDistanceToNow(date, { addSuffix: true });
      }
    }
    return "";
  }

  function groupMessagesByDate(messages) {
    const groupedMessages = {}; // Initialize an empty object

    for (const message of messages || []) {
      const messageDate = formatMessageDate(message.timestamp);

      if (!groupedMessages[messageDate]) {
        groupedMessages[messageDate] = [];
      }

      groupedMessages[messageDate].push(message);
    }

    const getComparableDate = (label) => {
      if (label === "Today") return new Date().setHours(0, 0, 0, 0); // Midnight today
      if (label === "Yesterday")
        return new Date().setHours(0, 0, 0, 0) - 24 * 60 * 60 * 1000; // Midnight yesterday

      // Parse "MMM do" (e.g., "Nov 8th") by stripping ordinal suffixes
      const cleanedLabel = label.replace(/(\d+)(st|nd|rd|th)/, "$1");
      try {
        return new Date(cleanedLabel); // Parse "Nov 8" into a valid date
      } catch {
        return 0; // Fallback for invalid dates
      }
    };

    // Sort grouped messages by their comparable date values
    const sortedGroupedMessages = Object.entries(groupedMessages)
      .sort(
        ([dateA], [dateB]) =>
          getComparableDate(dateA) - getComparableDate(dateB)
      )
      .reduce((acc, [date, messages]) => {
        acc[date] = messages;
        return acc;
      }, {});

    return sortedGroupedMessages;
  }

  function formatMessageDate(timestamp) {
    if (timestamp) {
      const date = timestamp;

      if (isToday(date)) {
        return "Today";
      } else if (isYesterday(date)) {
        return "Yesterday";
      } else {
        return format(date, "MMM do");
      }
    }
    return "";
  }

  const groupedMessages = groupMessagesByDate(messages);

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${backendUrl}/support/send-message`, {
        apiKey: currentUser.apiKey,
        message: message,
        chatId: parseInt(id),
      });
      setFetchMessages((prev) => !prev);
      setMessage("");
      socket.emit("newMessage", "");
    } catch (error) {
      console.log(error);
      alert(error.response.data.error);
    }
  };

  const handleChatOption = async (option) => {
    try {
      await axios.post(`${backendUrl}/support/chat-option`, {
        apiKey: currentUser.apiKey,
        option: option,
        chatId: parseInt(id),
      });
      alert("Done Successfully!");
      setFetchMessages((prev) => !prev);
      if (option === "delete-chat") {
        navigate(`/support`);
      }
    } catch (error) {
      console.log(error);
      alert(error.response.data.error);
    }
  };

  const formatMessageContent = (content) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return content.split(urlRegex).map((part, index) =>
      urlRegex.test(part) ? (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 underline"
        >
          {part}
        </a>
      ) : (
        part
      )
    );
  };

  return (
    <div className="msgsupport">
      {messages.length !== 0 ? (
        <div className="supp-chat-container">
          <div className="supp-top-con">
            <div className="supp-top-chat-con" ref={chatbodyRef}>
              <div className="flex items-center gap-4">
                <img
                  src={
                    currentUser.type === "buyer"
                      ? chat.seller.profilePhoto
                      : chat.buyer.profilePhoto
                  }
                  alt="profile/img"
                  className="supp-chat-pic"
                />
                <span className="supp-name">
                  {currentUser.type === "buyer"
                    ? chat.seller.name
                    : chat.buyer.name}
                </span>
              </div>
              <div className="supp-top-chat-options">
                <Link
                  className="no-underline"
                  to={`tel:${
                    currentUser.type === "buyer"
                      ? chat.seller.phoneNumber
                      : chat.buyer.phoneNumber
                  }`}
                >
                  <FiPhone className="cursor-pointer" />
                </Link>{" "}
                <div className="relative" ref={chatbodyRef}>
                  <SlOptionsVertical
                    className="cursor-pointer"
                    onClick={() => setShowChatOptions(!showChatOptions)}
                  />
                  {showChatOptions && (
                    <ul className="supp-options">
                      {currentUser.type === "buyer" && (
                        <React.Fragment>
                          <li
                            onClick={() =>
                              navigate(`/p/${chat.seller?.username}`)
                            }
                            className="flex gap-2 items-center"
                          >
                            <FaCircleUser className="text-xl text-[black]" />
                            View Seller Profile
                          </li>
                          <li
                            onClick={() => handleChatOption("report-seller")}
                            className="flex gap-2 items-center"
                          >
                            <FaFlag className="text-xl text-[red]" />
                            Report Seller
                          </li>
                        </React.Fragment>
                      )}
                      {currentUser.type === "seller" && (
                        <React.Fragment>
                          {chat.order.status !== "Failed" && (
                            <li
                              onClick={() =>
                                handleChatOption("mark-order-as-failed")
                              }
                              className="flex gap-2 items-center"
                            >
                              <FaCircleExclamation className="text-xl text-[red]" />
                              Mark Order As Failed
                            </li>
                          )}
                          {chat.order.status !== "Completed" && (
                            <li
                              onClick={() =>
                                handleChatOption("mark-order-as-completed")
                              }
                              className="flex gap-2 items-center"
                            >
                              <IoCheckmarkCircleSharp className="text-xl text-[green]" />{" "}
                              Mark Order As Completed
                            </li>
                          )}
                          {chat.order.status !== "Pending" && (
                            <li
                              onClick={() =>
                                handleChatOption("mark-order-as-pending")
                              }
                              className="flex gap-2 items-center"
                            >
                              <MdOutlinePending className="text-xl text-[#e4e737]" />{" "}
                              Mark Order As Pending
                            </li>
                          )}
                          <li
                            onClick={() => handleChatOption("delete-chat")}
                            className="flex gap-2 items-center"
                          >
                            <RiDeleteBin5Line className="text-xl text-[#f73939]" />{" "}
                            Delete Chat
                          </li>
                        </React.Fragment>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            <div
              className="supp-prod-details cursor-pointer"
              onClick={() => navigate(`/product/${chat.productId}`)}
            >
              <div className="flex items-center gap-4">
                <img
                  src={chat.product.coverImage}
                  alt="product/img"
                  className="supp-prod-pic"
                />
                <div className="flex flex-col">
                  <span className="text-xl">{chat.product.name}</span>
                  <span className="text-2xl font-semibold">
                    ₦{chat.product.price}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="supp-chat-messages" ref={containerRef}>
            {Object.entries(groupedMessages).map(([date, messages]) => (
              <div key={date} className="flex flex-col justify-center gap-3">
                <div className="message-date  my-3">{date}</div>
                {messages.map((message, index) => (
                  <div key={index} className={`message-${message.sender}`}>
                    <div className="message-content">
                      <span className="message-text">
                        {formatMessageContent(message.content)}
                      </span>
                      <span className="message-timestamp ml-4">
                        {formatDate(message.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {chat.order.status !== "Completed" &&
          chat.order.status !== "Failed" ? (
            <form
              onSubmit={sendMessage}
              className="flex p-3 items-center gap-3"
            >
              <textarea
                className="supp-chat-send-input"
                placeholder="Write your message here"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              <button
                type="submit"
                className="supp-chat-send-btn flex items-center justify-center"
              >
                <IoSend className="text-xl" />
              </button>
            </form>
          ) : (
            ""
          )}
        </div>
      ) : (
        <div className="msgnocontent">
          <span>Click a chat to start discussing about an ad.</span>
        </div>
      )}
    </div>
  );
}

export default Chat;
