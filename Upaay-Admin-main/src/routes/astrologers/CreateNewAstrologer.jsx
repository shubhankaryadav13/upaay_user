import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { auth, db } from "../../firebase.config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, Timestamp } from "firebase/firestore";

// 🎨 Styled Components
const Container = styled.div`
  max-width: 500px;
  margin: 50px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
  transition: 0.3s;
`;

const CreateButton = styled(Button)`
  background: ${({ disabled }) => (disabled ? "#ccc" : "#007bff")};
  color: white;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};

  &:hover {
    background: ${({ disabled }) => (disabled ? "#ccc" : "#0056b3")};
  }
`;

const ShareButton = styled(Button)`
  background: linear-gradient(
    45deg,
    #f09433,
    #e6683c,
    #dc2743,
    #cc2366,
    #bc1888
  );
  color: white;
  margin-top: 15px;

  &:hover {
    background: linear-gradient(45deg, #e6683c, #dc2743, #cc2366);
  }
`;

// 🔄 Spinner Animation
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 24px;
  height: 24px;
  border: 4px solid #fff;
  border-top: 4px solid transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  display: inline-block;
  margin-left: 8px;
`;

const CreateNewAstrologer = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState(generatePassword());
  const [created, setCreated] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔑 Generate Random Password
  function generatePassword() {
    return Math.random().toString(36).slice(-8); // 8-char random password
  }

  // ✅ Create Astrologer Account
  const handleCreate = async () => {
    if (!fullName.trim()) {
      alert("Full Name is required.");
      return;
    }
    if (!phoneNumber.trim()) {
      alert("Phone Number is required.");
      return;
    }
    if (!username.includes("@")) {
      alert("Enter a valid email address.");
      return;
    }

    setLoading(true); // 🔄 Show loading indicator

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        username,
        password
      );
      const astrologerId = userCredential.user.uid;

      // 📌 Save astrologer details in Firestore
      await setDoc(doc(db, "astrologers", astrologerId), {
        uid: astrologerId,
        name: fullName,
        email: username,
        mobileNumber: phoneNumber,
        profileImageUrl: null,
        totalOrders: 0,
        waitTime: 0,
        isOnline: false,
        earnings: 0,
        ratePerMessage: 10,
        audioRatePerMinute: 25,
        videoRatePerMinute: 30,
        experience: null,
        speciality: null,
        languages: [],
        createdAt: Timestamp.now(), // ✅ Add createdAt field
      });

      setCreated(true);
      alert("Astrologer account created successfully!");
    } catch (error) {
      alert("Error creating astrologer: " + error.message);
    }

    setLoading(false); // ✅ Hide loading indicator
  };

  // 📋 Copy Credentials to Clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(
      `Full Name: ${fullName}\nUsername: ${username}\nPhone Number: ${phoneNumber}\nPassword: ${password}`
    );
    alert("Username and Password Copied");
  };

  return (
    <Container>
      <h2>Create New Astrologer</h2>

      {/* 👤 Full Name Input */}
      <Input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      {/* 📞 Phone Number Input */}
      <Input
        type="tel"
        placeholder="Phone Number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      {/* ✉️ Username (Email) Input */}
      <Input
        type="email"
        placeholder="Username (astrologerRohit@upaay.com)"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {/* 🔑 Password (Generated) */}
      <Input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* 🎯 Create Button */}
      <CreateButton onClick={handleCreate} disabled={loading}>
        {loading ? (
          <>
            Creating... <Spinner />
          </>
        ) : (
          "Create"
        )}
      </CreateButton>

      {/* 📤 Share Button (Only After Creation) */}
      {created && (
        <ShareButton onClick={copyToClipboard}>Share Login Details</ShareButton>
      )}
    </Container>
  );
};

export default CreateNewAstrologer;
