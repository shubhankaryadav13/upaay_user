import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { db, storage } from "../../firebase.config"; // Import Firebase config
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { Card, CircularProgress } from "@mui/material";
import { updateToDatabase } from "../../utils/firebaseUtils";

// 🎨 Styled Components
const Container = styled.div`
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const LoadingConainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  padding-top: 70%;
  justify-content: center;
  background: rgba(255, 255, 255, 0.8);
  z-index: 10;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const ProfileImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  margin: 0 auto 15px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
`;

const NumberInput = styled(Input).attrs({ type: "number" })``;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0;
`;

const Label = styled.label`
  font-size: 16px;
`;

const AddButton = styled.button`
  background: green;
  color: white;
  border: none;
  padding: 6px 10px;
  margin-left: 5px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: darkgreen;
  }
`;

const RemoveButton = styled.button`
  background: red;
  color: white;
  border: none;
  padding: 6px 10px;
  margin-left: 5px;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: darkred;
  }
`;

const SaveButton = styled.button`
  width: 100%;
  padding: 10px;
  background: #007bff;
  color: white;
  font-size: 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 20px;

  &:hover {
    background: #0056b3;
  }
`;

const DeleteImageButton = styled.button`
  width: 100%;
  padding: 8px;
  background: #dc3545;
  color: white;
  font-size: 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 5px;

  &:hover {
    background: #b22b3b;
  }
`;

const AstrologerScreen = () => {
  const { id } = useParams(); // Get astrologer ID from URL
  const [astrologer, setAstrologer] = useState(null);
  const [originalData, setOriginalData] = useState({});
  const [isChanged, setIsChanged] = useState(false);
  const [newArrayValues, setNewArrayValues] = useState({});
  const [newProfileImage, setNewProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAstrologer = async () => {
      setLoading(true);
      const docRef = doc(db, "astrologers", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setAstrologer(data);
        setOriginalData(data);
      }
      setLoading(false);
    };

    fetchAstrologer();
  }, [id]);

  // 🛠 Function to Check if Changes Were Made
  useEffect(() => {
    setIsChanged(JSON.stringify(astrologer) !== JSON.stringify(originalData));
  }, [astrologer, originalData]);

  // 🔄 Handle Input Changes
  const handleChange = (field, value) => {
    setAstrologer((prev) => {
      let newValue = value;

      // 🔹 Convert numeric fields properly
      if (typeof prev[field] === "number") {
        newValue = Number(value) || null;
      }

      // 🔹 Ensure boolean values remain booleans
      if (typeof prev[field] === "boolean") {
        newValue = value === "true" || value === true;
      }

      // 🔹 Ensure arrays remain arrays
      if (Array.isArray(prev[field]) && typeof value === "string") {
        newValue = value.split(",").map((item) => item.trim());
      }

      return { ...prev, [field]: newValue };
    });
  };

  // 🔄 Handle Boolean Changes
  const handleBooleanChange = (field) => {
    setAstrologer((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // 🔄 Handle Adding to Array
  const handleAddToArray = (field) => {
    if (newArrayValues[field]?.trim()) {
      setAstrologer((prev) => ({
        ...prev,
        [field]: [...(prev[field] || []), newArrayValues[field].trim()],
      }));
      setNewArrayValues((prev) => ({ ...prev, [field]: "" })); // Clear input
    }
  };

  // 🔄 Handle Removing from Array
  const handleRemoveFromArray = (field, index) => {
    setAstrologer((prev) => {
      const updatedArray = prev[field].filter((_, i) => i !== index);
      return { ...prev, [field]: updatedArray.length ? updatedArray : [] };
    });
  };

  // 📤 Upload Profile Image
  const uploadProfileImage = async () => {
    if (!newProfileImage) return;

    const isConfirmed = window.confirm(
      "Are you sure you want to upload this profile image?"
    );
    if (!isConfirmed) return;

    try {
      const storageRef = ref(storage, `astrologers/profile_images/${id}.jpg`);
      await uploadBytes(storageRef, newProfileImage);
      const downloadURL = await getDownloadURL(storageRef);

      setAstrologer((prev) => ({ ...prev, profileImageUrl: downloadURL }));

      const success = await updateToDatabase("astrologers", id, {
        profileImageUrl: downloadURL,
      });

      if (success) {
        alert("✅ Profile image uploaded and saved successfully!");
      } else {
        alert("⚠️ Upload succeeded but failed to update Firestore.");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("❌ Failed to upload profile image. Please try again.");
    }
  };

  const removeProfileImage = async () => {
    if (!astrologer.profileImageUrl) return;

    const isConfirmed = window.confirm(
      "Are you sure you want to remove this profile image?"
    );
    if (!isConfirmed) return;

    try {
      const storageRef = ref(storage, `astrologers/profile_images/${id}.jpg`);
      await deleteObject(storageRef);
      setAstrologer((prev) => ({ ...prev, profileImageUrl: null }));

      const success = await updateToDatabase("astrologers", id, {
        profileImageUrl: null,
      });

      if (success) {
        alert("✅ Profile image removed successfully!");
      } else {
        alert("⚠️ Profile image deleted but failed to update Firestore.");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("❌ Failed to remove profile image. Please try again.");
    }
  };

  // 🔄 Save Changes to Firestore
  const saveChanges = async () => {
    if (!astrologer) return;
    if (!isChanged) return;

    const docRef = doc(db, "astrologers", id);

    // 🛠 Ensure Correct Data Types
    const formattedData = Object.keys(astrologer).reduce((acc, key) => {
      let value = astrologer[key];

      // 🔹 Convert numbers properly
      if (typeof value === "string" && !isNaN(value) && value.trim() !== "") {
        value = Number(value);
      }

      // 🔹 Ensure arrays are always arrays
      if (Array.isArray(value) && !value.length) {
        value = [];
      }

      // 🔹 Ensure booleans remain booleans
      if (
        typeof value === "string" &&
        (value === "true" || value === "false")
      ) {
        value = value === "true";
      }

      // 🔹 Ensure null values don't override existing Firestore fields
      if (value === null || value === undefined) {
        value = "";
      }

      acc[key] = value;
      return acc;
    }, {});

    await updateDoc(docRef, formattedData);
    setOriginalData(astrologer);
    setIsChanged(false);
    alert("Astrologer details updated!");
  };

  if (!astrologer) return <p>Loading...</p>;

  return (
    <Container>
      <h2 style={{ marginBottom: "30px" }}>Astrologer Profile Overview</h2>

      {/* 🔹 Profile Card */}

      {astrologer.profileImageUrl ? (
        <ProfileImage src={astrologer.profileImageUrl} alt="Profile" />
      ) : (
        <ProfileImage
          src={
            newProfileImage
              ? URL.createObjectURL(newProfileImage)
              : "https://www.kindpng.com/picc/m/80-807524_no-profile-hd-png-download.png"
          }
          alt="Profile"
        />
      )}

      <input
        type="file"
        onChange={(e) => setNewProfileImage(e.target.files[0])}
      />

      <DeleteImageButton
        style={{
          opacity: newProfileImage ? 1 : 0.4,
          background: "green",
          marginTop: "10px",
        }}
        onClick={async () => {
          setLoading(true);
          await uploadProfileImage();
          setLoading(false);
        }}
      >
        Upload New Image
      </DeleteImageButton>

      {astrologer.profileImageUrl && (
        <DeleteImageButton
          style={{ marginTop: "10px" }}
          onClick={async () => {
            setLoading(true);
            await removeProfileImage();
            setLoading(false);
          }}
        >
          Remove Image
        </DeleteImageButton>
      )}

      <div
        style={{
          height: "1px",
          backgroundColor: "gray",
          width: "100%",
          margin: "40px 0px",
        }}
      />

      {/* 🔹 Action Buttons */}
      <h3 style={{ marginBottom: "15px" }}>Activity</h3>

      <div
        style={{
          width: "80%",
          margin: "10px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "10px",
        }}
      >
        <div
          style={{
            flex: 1,
          }}
        >
          <h4>Earnings Via AudioCalls :</h4>
          <p>
            Total Talktime -{" "}
            {astrologer.totalEarningViaAudioCalls.totalAudioCallTime
              ? formatAudioCallTime(
                  astrologer.totalEarningViaAudioCalls.totalAudioCallTime
                )
              : "..."}
          </p>
          <p>
            Total Earning - ₹
            {astrologer.totalEarningViaAudioCalls?.totalEarning || "..."}
          </p>
        </div>

        <div
          style={{
            width: "1px",
            alignSelf: "stretch",
            margin: "20px 0px",
            backgroundColor: "#707070",
          }}
        />

        <div
          style={{
            flex: 1,
          }}
        >
          <h4>Earnings Via Chat :</h4>
          <p>
            Total Earning - ₹ ₹
            {astrologer.totalEarningViaChat?.totalEarning || "..."}
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "40px",
        }}
      >
        <DeleteImageButton
          style={{ background: "black" }}
          onClick={() => navigate(`/astrologer/${id}/audiocalls`)}
        >
          View Recent Audiocalls
        </DeleteImageButton>

        <DeleteImageButton
          style={{ background: "black" }}
          onClick={() => navigate(`/astrologer/${id}/chats`)}
        >
          View Recent Chats
        </DeleteImageButton>

        <DeleteImageButton
          style={{ background: "black" }}
          onClick={() => navigate(`/manage-payouts/${id}`)}
        >
          Payouts
        </DeleteImageButton>
      </div>

      <div
        style={{
          height: "1px",
          backgroundColor: "gray",
          width: "100%",
          margin: "40px 0px",
        }}
      />

      {/* 🔹 Profile Edit Fields */}
      <h3 style={{ marginBottom: "20px" }}>Edit Profile Details</h3>
      {/* 🔄 Render Editable Fields */}
      {Object.keys(astrologer).map((key) => {
        const value = astrologer[key];

        if (key === "profileImageUrl" || key === "uid" || key === "history")
          return null; // Skip profile image and UID

        // Format field names properly (camelCase → Readable Text)
        const formattedKey = key
          .replace(/([A-Z])/g, " $1") // Add space before capital letters
          .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter

        return (
          <div
            key={key}
            style={{
              marginBottom: "16px",
              marginTop: "10px",
              textAlign: "left",
            }}
          >
            {/* 🔹 Field Name Above Input */}
            <label
              style={{
                fontWeight: "bold",
                display: "block",
                marginBottom: "4px",
              }}
            >
              {formattedKey}
            </label>

            {/* 🔹 Render Different Inputs Based on Data Type */}
            {key === "createdAt" ? (
              <p>{new Date(value.seconds * 1000).toLocaleString()}</p>
            ) : typeof value === "string" || value === null ? (
              <Input
                value={value || ""}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={key}
              />
            ) : typeof value === "number" ? (
              <NumberInput
                value={value}
                onChange={(e) => handleChange(key, Number(e.target.value))}
                placeholder={key}
              />
            ) : typeof value === "boolean" ? (
              <CheckboxContainer>
                <input
                  type="checkbox"
                  checked={value}
                  onChange={() => handleBooleanChange(key)}
                />
                <Label>{formattedKey}</Label>
              </CheckboxContainer>
            ) : Array.isArray(value) ? (
              <div>
                {value.map((item, index) => (
                  <div
                    key={index}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <Input
                      value={item}
                      onChange={(e) => {
                        const updatedArray = [...value];
                        updatedArray[index] = e.target.value;
                        handleChange(key, updatedArray);
                      }}
                    />
                    <RemoveButton
                      onClick={() => handleRemoveFromArray(key, index)}
                    >
                      X
                    </RemoveButton>
                  </div>
                ))}
                <Input
                  placeholder={`Add ${key}`}
                  value={newArrayValues[key] || ""}
                  onChange={(e) =>
                    setNewArrayValues({
                      ...newArrayValues,
                      [key]: e.target.value,
                    })
                  }
                />
                <AddButton onClick={() => handleAddToArray(key)}>Add</AddButton>
              </div>
            ) : null}
          </div>
        );
      })}

      <SaveButton
        onClick={async () => {
          setLoading(true);
          await saveChanges();
          setLoading(false);
        }}
        disabled={!isChanged}
        style={{
          opacity: isChanged ? 1 : 0.5,
          cursor: isChanged ? "pointer" : "not-allowed",
        }}
      >
        Save Changes
      </SaveButton>

      {loading && (
        <LoadingConainer>
          <CircularProgress />
        </LoadingConainer>
      )}
    </Container>
  );
};

export default AstrologerScreen;

function formatAudioCallTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    `${hours} hour${hours !== 1 ? "s" : ""} ` +
    `${minutes} minute${minutes !== 1 ? "s" : ""} ` +
    `${seconds} second${seconds !== 1 ? "s" : ""}`
  );
}
