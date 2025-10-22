import React, { useEffect, useState } from "react";
import { db as firestore } from "../../firebase.config";
import { collection, query, orderBy, limit, getDocs, startAfter } from "firebase/firestore";
import { Card, Spin, message, Empty, Button } from "antd";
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

const PaymentCard = styled(Card)`
  margin-bottom: 16px;
  border-radius: 8px;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
`;

const LoadMoreButton = styled(Button)`
  display: block;
  margin: 20px auto;
`;

const UserPayments = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastVisible, setLastVisible] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchTransactions = async (loadMore = false) => {
    try {
      const transactionsRef = collection(firestore, "transactions");
      let q = query(transactionsRef, orderBy("time", "desc"), limit(10));

      if (loadMore && lastVisible) {
        q = query(transactionsRef, orderBy("time", "desc"), startAfter(lastVisible), limit(10));
      }

      const snapshot = await getDocs(q);
      const newTransactions = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      if (loadMore) {
        setTransactions((prev) => [...prev, ...newTransactions]);
      } else {
        setTransactions(newTransactions);
      }

      if (!snapshot.empty) {
        setLastVisible(snapshot.docs[snapshot.docs.length - 1]);
      } else {
        setLastVisible(null);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      message.error("Failed to load transactions.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <Container>
      <Title>User Transactions</Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "auto" }} />
      ) : transactions.length === 0 ? (
        <Empty description="😕 Oops, no transactions yet!" />
      ) : (
        transactions.map((txn) => (
          <PaymentCard key={txn.id} title={`Transaction ID: ${txn.id}`}>
            <p><strong>Amount:</strong> ₹{txn.amount?.toLocaleString() || "N/A"}</p>
            <p><strong>User ID:</strong> {txn.userId || "N/A"}</p>
            <p><strong>Time:</strong> {txn.time ? moment(txn.time.seconds * 1000).format("DD MMM YYYY, hh:mm A") : "N/A"}</p>
          </PaymentCard>
        ))
      )}

      {/* Load More Button */}
      {lastVisible && (
        <LoadMoreButton type="primary" loading={loadingMore} onClick={() => {
          setLoadingMore(true);
          fetchTransactions(true);
        }}>
          Load More
        </LoadMoreButton>
      )}
    </Container>
  );
};

export default UserPayments;
