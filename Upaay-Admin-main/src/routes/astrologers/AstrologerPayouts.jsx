import React, { useEffect, useState } from "react";
import { db as firestore } from "../../firebase.config";
import { collection, getDocs } from "firebase/firestore";
import { Card, Spin, message, Empty } from "antd";
import styled from "styled-components";
import moment from "moment";

// 🔹 Styled Components for Professional UI
const Container = styled.div`
  max-width: 800px;
  margin: auto;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const PayoutCard = styled(Card)`
  margin-bottom: 16px;
  border-radius: 8px;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
`;

const AstrologerPayouts = () => {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayouts = async () => {
      try {
        const payoutRef = collection(firestore, "astrologerpayouts");
        const snapshot = await getDocs(payoutRef);
        const payoutData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setPayouts(payoutData);
      } catch (error) {
        console.error("Error fetching payouts:", error);
        message.error("Failed to load payouts.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayouts();
  }, []);

  return (
    <Container>
      <Title>Astrologer Payouts</Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "auto" }} />
      ) : payouts.length === 0 ? (
        <Empty description="🎉 Hurray! No payouts yet." />
      ) : (
        payouts.map((payout) => (
          <PayoutCard key={payout.id} title={`Payout ID: ${payout.id}`}>
            <p><strong>Amount:</strong> ₹{payout.amount?.toLocaleString() || "N/A"}</p>
            <p><strong>Astrologer ID:</strong> {payout.astrologerId || "N/A"}</p>
            <p><strong>Created At:</strong> {payout.createdAt ? moment(payout.createdAt.seconds * 1000).format("DD MMM YYYY, hh:mm A") : "N/A"}</p>
            {payout.paymentInfo && (
              <>
                <p><strong>UPI ID:</strong> {payout.paymentInfo.upiId || "N/A"}</p>
                <p><strong>Other Payment Info:</strong> {JSON.stringify(payout.paymentInfo)}</p>
              </>
            )}
          </PayoutCard>
        ))
      )}
    </Container>
  );
};

export default AstrologerPayouts;
