import React, { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import styled from "styled-components";
import { db } from "../../firebase.config";
import { useParams } from "react-router-dom";
import { retrievePaginatedData } from "../../utils/firebaseUtils";

const LoadMoreButton = styled.button`
  padding: 10px 16px;
  margin-top: 10px;
  border: none;
  border-radius: 6px;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
  font-weight: bold;
`;

function AstrologerRecentAudioCalls() {
  const { astrologerId } = useParams();
  const [calls, setCalls] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const perPage = 10;

  useEffect(() => {
    loadCalls();
  }, []);

  const loadCalls = async () => {
    const { data, lastDoc: newLastDoc } = await retrievePaginatedData(
      `astrologers/${astrologerId}/audiocalls`,
      perPage,
      lastDoc
    );

    const enrichedData = await Promise.all(
      data.map(async (call) => {
        const userRef = doc(db, "users", call.userId);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : {};
        return { ...call, user: userData };
      })
    );

    const sorted = [...calls, ...enrichedData].sort(
      (a, b) =>
        (b.callStartTimestamp?.seconds || 0) -
        (a.callStartTimestamp?.seconds || 0)
    );

    setCalls(sorted);
    if (data.length === perPage) {
      setLastDoc(newLastDoc);
    } else {
      setLastDoc(null);
    }
    // setLastDoc(newLastDoc);
  };

  return (
    <Container>
      <h3>Recent Audio Calls</h3>
      {calls.map((call, idx) => (
        <Card key={idx}>
          <TopText>
            {new Date(call.callStartTimestamp?.seconds * 1000).toLocaleString()}
          </TopText>
          <ContentRow>
            <LeftSide>
              <ProfileImage
                src={
                  call.user?.profileImageUrl ||
                  "https://i.pinimg.com/236x/00/80/ee/0080eeaeaa2f2fba77af3e1efeade565.jpg"
                }
                alt="User"
              />
              <Name>{call.user?.name || "Unknown"}</Name>
            </LeftSide>
            <Payout>₹{call.payout}</Payout>
          </ContentRow>
        </Card>
      ))}
      {lastDoc && (
        <LoadMoreButton onClick={loadCalls}>Load More</LoadMoreButton>
      )}
    </Container>
  );
}

export default AstrologerRecentAudioCalls;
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
`;

const LeftSide = styled.div`
  display: flex;
  align-items: center;
`;

const ProfileImage = styled.img`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 12px;
`;

const Name = styled.div`
  font-weight: 500;
`;

const Payout = styled.div`
  font-weight: 600;
  color: #333;
`;
