// 🔹 AstrologerRecentChatMessagesScreen.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  orderBy,
  query,
} from "firebase/firestore";
import styled from "styled-components";
import { db } from "../../firebase.config";

const ChatContainer = styled.div`
  padding: 20px;
  max-width: 700px;
  margin: auto;
  background: #f9f9f9;
  min-height: 100vh;
`;

const MessageRow = styled.div`
  display: flex;
  justify-content: ${(props) =>
    props.isAstrologer ? "flex-start" : "flex-end"};
  margin-bottom: 14px;
`;

const MessageBubble = styled.div`
  max-width: 70%;
  background: ${(props) => (props.isAstrologer ? "#fff" : "#dcf8c6")};
  padding: 12px;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  position: relative;
`;

const MessageText = styled.div`
  font-size: 14px;
  color: #333;
`;

const MessageTime = styled.div`
  font-size: 11px;
  color: gray;
  margin-top: 6px;
  text-align: right;
`;

const ProfileImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  margin: ${(props) => (props.isAstrologer ? "0 10px 0 0" : "0 0 0 10px")};
`;

function AstrologerRecentChatMessagesScreen() {
  const { chatId } = useParams();
  const [messages, setMessages] = useState([]);
  const [astrologerId, setAstrologerId] = useState(null);
  const [astrologerProfile, setAstrologerProfile] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      const messagesSnap = await getDocs(
        query(
          collection(db, `chats/${chatId}/messages`),
          orderBy("timestamp", "asc")
        )
      );
  
      const msgs = messagesSnap.docs.map((doc) => doc.data());
      setMessages(msgs);
    };
  
    fetchMessages();
  }, [chatId]);
  

  return (
    <ChatContainer>
      <h3 style={{ marginBottom: "20px" }}>Chat History</h3>
      {messages.map((msg, idx) => {
        const isAstrologer = msg.senderId === astrologerId;
        return (
          <MessageRow key={idx} isAstrologer={isAstrologer}>
            {isAstrologer && (
              <ProfileImage
                src={
                  astrologerProfile?.profileImageUrl ||
                  "https://i.pinimg.com/236x/00/80/ee/0080eeaeaa2f2fba77af3e1efeade565.jpg"
                }
                alt="Astrologer"
                isAstrologer={isAstrologer}
              />
            )}
            <MessageBubble isAstrologer={isAstrologer}>
              <MessageText>{msg.text}</MessageText>
              <MessageTime>
                {msg.timestamp?.seconds
                  ? new Date(msg.timestamp.seconds * 1000).toLocaleTimeString()
                  : "Unknown"}
              </MessageTime>
            </MessageBubble>
            {!isAstrologer && (
              <ProfileImage
                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                alt="User"
                isAstrologer={isAstrologer}
              />
            )}
          </MessageRow>
        );
      })}
    </ChatContainer>
  );
}

export default AstrologerRecentChatMessagesScreen;
