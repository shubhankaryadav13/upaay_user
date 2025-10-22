// 🔹 AstrologerRecentChats.jsx
import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { db } from "../../firebase.config";
import { IconButton } from "@mui/material";
import { ArrowForwardIos } from "@mui/icons-material";
import { retrievePaginatedData } from "../../utils/firebaseUtils";

const Container = styled.div`
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const Card = styled.div`
  background: white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  padding: 12px 16px;
  border-radius: 10px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  font-family: sans-serif;
`;

const TopText = styled.div`
  font-size: 12px;
  color: gray;
  margin-bottom: 8px;
`;

const ContentRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
`;

const ProfileImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
`;

const Name = styled.div`
  font-weight: 500;
`;

const LoadMoreButton = styled.button`
  padding: 10px 16px;
  margin-top: 10px;
  border: none;
  border-radius: 6px;
  background-color: #4CAF50;
  color: white;
  cursor: pointer;
  font-weight: bold;
`;

function AstrologerRecentChats() {
  const { astrologerId } = useParams();
  const [chats, setChats] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const navigate = useNavigate();
  const perPage = 10;

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    const { data, lastDoc: newLastDoc } = await retrievePaginatedData(
      `astrologers/${astrologerId}/chats`,
      perPage,
      lastDoc
    );

    const enrichedData = await Promise.all(
      data.map(async (chat) => {
        const userRef = doc(db, 'users', chat.userId);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : {};
        return { ...chat, user: userData };
      })
    );

    const sorted = [...chats, ...enrichedData].sort(
      (a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0)
    );

    setChats(sorted);
    if (data.length === perPage) {
      setLastDoc(newLastDoc);
    } else {
      setLastDoc(null);
    }
  };

  return (
    <Container>
      <h3>Recent Chats</h3>
      {chats.map((chat, idx) => (
        <Card key={idx}>
          <TopText>
            {chat.timestamp?.seconds
              ? new Date(chat.timestamp.seconds * 1000).toLocaleString()
              : 'Unknown Time'}
          </TopText>
          <ContentRow onClick={() => navigate(`/astrologer/chat/${chat.chatId}`)}>
            <LeftSide>
              <ProfileImage
                src={
                  chat.user?.profileImageUrl ||
                  'https://i.pinimg.com/236x/00/80/ee/0080eeaeaa2f2fba77af3e1efeade565.jpg'
                }
                alt="User"
              />
              <Name>{chat.user?.name || 'Unknown'}</Name>
            </LeftSide>
            <IconButton>
              <ArrowForwardIos style={{ fontSize: 18, color: '#555' }} />
            </IconButton>
          </ContentRow>
        </Card>
      ))}
      {lastDoc && (
        <LoadMoreButton onClick={loadChats}>Load More</LoadMoreButton>
      )}
    </Container>
  );
}

export default AstrologerRecentChats;