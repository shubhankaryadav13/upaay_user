import React, { useEffect, useState } from "react";
import styled from "styled-components";
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

const Container = styled.div`
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
  padding: 24px;
  margin-bottom: 24px;
  max-width: 800px;
  width: 100%;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
`;

const ProductCard = styled.div`
  display: flex;
  gap: 16px;
  background: #f9f9f9;
  padding: 16px;
  border-radius: 12px;
  align-items: center;
  margin-bottom: 20px;
`;

const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #ddd;
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.div`
  font-size: 14px;
  color: #999;
`;

const Value = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: #333;
`;

const Section = styled.div`
  margin-bottom: 16px;
`;

const Row = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const DetailItem = styled.div`
  flex: 1;
  min-width: 140px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #eee;
  margin: 16px 0;
`;

// Main Component
const AllOrders = () => {
  const db = getFirestore();
  const [ordersWithProducts, setOrdersWithProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const ordersSnapshot = await getDocs(collection(db, "orders"));

        const ordersWithDetails = await Promise.all(
          ordersSnapshot.docs.map(async (orderDoc) => {
            const orderData = orderDoc.data();

            const productDetailsSnapshot = await getDocs(
              collection(db, "orders", orderDoc.id, "productDetails")
            );

            // assuming 1 product per order
            const productData = productDetailsSnapshot.docs[0]?.data() || {
              name: "Unknown Product",
              image: "",
              price: "0",
            };

            return {
              id: orderDoc.id,
              ...orderData,
              product: productData,
            };
          })
        );

        setOrdersWithProducts(ordersWithDetails);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <Container>
      {loading ? (
        <div>Loading orders...</div>
      ) : ordersWithProducts.length === 0 ? (
        <div>No orders found.</div>
      ) : (
        ordersWithProducts.map((order) => (
          <OrderCard key={order.id} order={order} product={order.product} />
        ))
      )}
    </Container>
  );
};

export default AllOrders;

const OrderCard = ({ order, product }) => {
  const db = getFirestore();
  const [stage, setStage] = useState(order.currentStage || "Pending");
  const [tempStage, setTempStage] = useState(stage);
  const [showUpdate, setShowUpdate] = useState(false);
  const [updating, setUpdating] = useState(false);

  const handleStageChange = (e) => {
    const newStage = e.target.value;
    setTempStage(newStage);
    setShowUpdate(newStage !== stage);
  };

  const handleUpdateClick = async () => {
    setUpdating(true);
    try {
      await updateDoc(doc(db, "orders", order.id), {
        currentStage: tempStage,
      });
      setStage(tempStage);
      setShowUpdate(false);
    } catch (err) {
      console.error("Failed to update stage", err);
      alert("Failed to update stage");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Card>
      {/* Top Header */}
      <HeaderRow>
        <div>{new Date(order.timestamp?.seconds * 1000).toLocaleString()}</div>
        <div style={{ fontWeight: 500 }}>{order.paymentMethod}</div>
      </HeaderRow>

      {/* Product Details */}
      <ProductCard>
        <ProductImage src={product.image} alt={product.name} />
        <ProductInfo>
          <div style={{ fontWeight: 600 }}>{product.name}</div>
          <div style={{ fontSize: "14px", color: "#666" }}>
            ₹{product.price}
          </div>
        </ProductInfo>
      </ProductCard>

      {/* User Details */}
      <Section>
        <Row>
          <DetailItem>
            <Label>Name</Label>
            <Value>{order.name}</Value>
          </DetailItem>
          <DetailItem>
            <Label>Mobile</Label>
            <Value>{order.mobile}</Value>
          </DetailItem>
        </Row>
      </Section>

      {/* Shipping Address */}
      <Section>
        <Label>Shipping Address</Label>
        <Value>
          {order.shippingAddress?.line1}, {order.shippingAddress?.line2},<br />
          {order.shippingAddress?.city}, {order.shippingAddress?.state} -{" "}
          {order.shippingAddress?.pincode}
        </Value>
      </Section>

      <Divider />

      {/* Total */}
      <Section>
        <Label>Total Amount</Label>
        <Value>₹{order.totalAmount.toFixed(2)}</Value>
      </Section>

      <Section>
        <Label
          style={{
            textAlign: "start",
          }}
        >
          Order Status
        </Label>
        <Select
          style={{
            width: "100%",
            padding: "8px 16px",
            fontSize: "14px",
            borderRadius: "4px",
            marginTop: "8px",
          }}
          value={stage}
          onChange={handleStageChange}
        >
          <Label>Order Status</Label>
          <Select value={tempStage} onChange={handleStageChange}>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="In Transit">In Transit</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </Select>
          {showUpdate && (
            <UpdateButton onClick={handleUpdateClick} disabled={updating}>
              {updating ? "Updating..." : "Update Status"}
            </UpdateButton>
          )}
        </Select>
      </Section>
    </Card>
  );
};

const Select = styled.select`
  width: 100%;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 6px;
  margin-top: 8px;
  cursor: pointer;
  border: 1px solid #ccc;
  background: #fff;
  color: #333;

  &:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.15);
  }
`;

const UpdateButton = styled.button`
  width: 100%;
  margin-top: 12px;
  padding: 10px 16px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #4338ca;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;
