import { IoArrowBackSharp, IoCheckmarkCircleSharp } from "react-icons/io5";
import { SlOptionsVertical } from "react-icons/sl";
import "./support.css";
import { BiSearch } from "react-icons/bi";
import React, { useState, useEffect, useContext, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { format, isToday, isYesterday, formatDistanceToNow } from "date-fns";
import { FiPhone } from "react-icons/fi";
import axios from "axios";
import { AppContext } from "./context/Appcontext";
import { IoSend } from "react-icons/io5";
import { FaCircleExclamation, FaCircleUser } from "react-icons/fa6";
import { FaFlag } from "react-icons/fa";
import { CiRead } from "react-icons/ci";
import { MdOutlinePending } from "react-icons/md";
import { io } from "socket.io-client";
import { RiDeleteBin5Line } from "react-icons/ri";
import { BsChatLeftText } from "react-icons/bs";

function Support() {
  const { backendUrl, currentUser } = useContext(AppContext);
  const [searchValue, setSearchValue] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [fetchMessages, setFetchMessages] = useState(false);
  const [showChatsOptions, setShowChatsOptions] = useState(false);
  const [showChatOptions, setShowChatOptions] = useState(false);
  const [chatsType, setChatsType] = useState("all");
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const containerRef = useRef();
  const listsRef = useRef();
  const bodyRef = useRef();
  const chatlistsRef = useRef();
  const chatbodyRef = useRef();
  const [messages, setMessages] = useState([]);
  const [chat, setChat] = useState(null);
  const navigate = useNavigate();
  const socket = io(backendUrl);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    const socket = io(backendUrl);
    socket.connect();

    socket.on("newMessage", (msg) => {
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
    scrollToBottom();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

          setChats(sortedChats);
        } catch (error) {
          console.log(error);
        }
      }
    };

    getChats();
  }, [currentUser, fetchMessages]);

  useEffect(() => {
    const checkWidth = () => {
      setIsMobile(window.innerWidth < 800);
    };

    checkWidth();

    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const getMessages = async () => {
      if (chat) {
        try {
          const response = await axios.post(
            `${backendUrl}/support/get-messages`,
            {
              apiKey: currentUser.apiKey,
              chatId: chat.id,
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
  }, [chat, currentUser, fetchMessages]);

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
        chatId: chat?.id,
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
        chatId: chat.id,
      });
      setFetchMessages((prev) => !prev);
      setMessage("");
      socket.emit("newMessage", "");
    } catch (error) {
      console.log(error);
      alert(error.response.data.error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/support/mark-all-as-read`,
        {
          apiKey: currentUser.apiKey,
          chatIds: chats.map((chat) => chat.id),
        }
      );
      setFetchMessages((prev) => !prev);
      setShowChatOptions(false);
    } catch (error) {
      console.log(error);
      alert(error.response.data.error);
    }
  };

  const searchChats = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (value.trim() !== "" || value === "") {
      const searchedChats = chats.filter((chat) => {
        const name =
          currentUser.type === "buyer" ? chat.seller.name : chat.buyer.name;
        return (
          name.toLowerCase().includes(value.toLowerCase()) ||
          chat.id.toString().includes(value)
        );
      });
      setChats(searchedChats);
    } else {
      setFetchMessages((prev) => !prev); // Reload chats if searchValue is empty
    }
  };

  const allType = () => {
    setFetchMessages((prev) => !prev);
    setChatsType("all");
  };

  const unreadType = () => {
    const filteredChats = [...chats].filter((chat) =>
      currentUser.type === "buyer" ? !chat.userSeen : !chat.sellerSeen
    );
    setChats(filteredChats);
    setChatsType("unread");
  };

  const handleChatOption = async (option) => {
    try {
      await axios.post(`${backendUrl}/support/chat-option`, {
        apiKey: currentUser.apiKey,
        option: option,
        chatId: chat.id,
      });
      alert("Done Successfully!");
      setFetchMessages((prev) => !prev);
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

  const goToChat = (chat) => {
    markAsSeen();
    setChat(chat);
    if (isMobile) {
      navigate(`/chat/${chat.id}`);
    }
  };

  return (
    <div className="support-container">
      <div className="support-grid">
        <div className="support-chats">
          <div className="topnavsupport">
            <div
              className="flex font-bold items-center justify-between"
              ref={bodyRef}
            >
              <div className="flex">
                <IoArrowBackSharp
                  className="backIcon cursor-pointer"
                  onClick={() => navigate(-1)}
                />{" "}
                <span className="ml-2 text-2xl"> Messages</span>
              </div>
              <div className="relative">
                <SlOptionsVertical
                  className="cursor-pointer"
                  onClick={() => setShowChatsOptions(!showChatsOptions)}
                />
                {showChatsOptions && (
                  <ul className="supp-options" ref={listsRef}>
                    <li
                      onClick={markAllAsRead}
                      className="flex items-center gap-2"
                    >
                      <CiRead className="text-xl text-[black]" />
                      Mark All Chats As Read
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="my-3 support-search">
            <BiSearch className="support-search-icon" />
            <input
              type="text"
              name="search"
              className="support-search-input"
              value={searchValue}
              placeholder="Search Chat with name"
              onChange={(e) => searchChats(e)}
              autoComplete="off"
            />
          </div>
          <div className="my-3 flex gap-5 support-msg-status">
            <span
              className={`supp-status ${chatsType === "all" ? "active" : ""}`}
              onClick={allType}
            >
              All
            </span>
            <span
              className={`supp-status ${
                chatsType === "unread" ? "active" : ""
              }`}
              onClick={unreadType}
            >
              Unread
            </span>
          </div>
          <div className="my-3 support-msgs">
            {chats.length === 0 && (
              <div className="h-[200px] w-full flex flex-col gap-2 items-center justify-center">
                <BsChatLeftText className="size text-4xl text-[#1C7ED6]" />
                <span className="font-[700]">No Chat Found</span>{" "}
              </div>
            )}
            {chats.map((chat) => (
              <div
                key={chat.id}
                className="support-chat"
                onClick={() => goToChat(chat)}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={
                      currentUser.type === "buyer"
                        ? chat.seller.profilePhoto
                        : chat.buyer.profilePhoto
                    }
                    alt="profile/img"
                    className="supp-ppic"
                  />
                  <div className="supp-namsg">
                    <span className="supp-name">
                      {currentUser.type === "buyer"
                        ? chat.seller.name
                        : chat.buyer.name}
                    </span>
                    <span className="supp-lasttext">
                      {chat.latestMessage?.content || "No messages yet"}
                    </span>
                  </div>
                </div>
                <div className="supp-namsg">
                  <span className="supp-msg-time">
                    {formatLastMessageDate(chat.latestMessage?.timestamp)}
                  </span>
                  {currentUser.type === "buyer" && !chat.userSeen && (
                    <div className="supp-newmsgdot"></div>
                  )}
                  {currentUser.type === "seller" && !chat.sellerSeen && (
                    <div className="supp-newmsgdot"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="msgsupport hidden sm:block">
          {chat ? (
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
                                onClick={() =>
                                  handleChatOption("report-seller")
                                }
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
                  <div
                    key={date}
                    className="flex flex-col justify-center gap-3"
                  >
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
      </div>
    </div>
  );
}

export default Support;