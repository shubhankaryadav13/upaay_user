import React, { useEffect, useState } from "react";
import { db as firestore, storage } from "../../firebase.config";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";
import { updateToDatabase } from "../../utils/firebaseUtils";

const Container = styled.div`
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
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

function UserScreen() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [isChanged, setIsChanged] = useState(false);
  const [newArrayValues, setNewArrayValues] = useState({});
  const [newProfileImage, setNewProfileImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🛠 Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const docRef = doc(firestore, "users", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setUser(data);
          setOriginalData(data); // Store initial data for comparison
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [id]);

  // 🛠 Track changes to enable/disable save button
  useEffect(() => {
    setIsChanged(JSON.stringify(user) !== JSON.stringify(originalData));
  }, [user, originalData]);

  // 🔹 Handle input change
  const handleChange = (field, value) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  // 🔹 Handle saving changes
  const saveChanges = async () => {
    if (!isChanged) return;

    const docRef = doc(firestore, "users", id);
    await updateDoc(docRef, user);

    setOriginalData(user);
    setIsChanged(false);
    alert("Astrologer details updated!");
  };

  // 🔹 Handle adding values to arrays (like languages)
  const handleAddToArray = (field) => {
    if (!newArrayValues[field]?.trim()) return;
    setUser((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), newArrayValues[field].trim()],
    }));
    setNewArrayValues((prev) => ({ ...prev, [field]: "" })); // Clear input
  };

  // 🔹 Handle removing values from arrays
  const handleRemoveFromArray = (field, index) => {
    setUser((prev) => {
      const updatedArray = prev[field].filter((_, i) => i !== index);
      return { ...prev, [field]: updatedArray.length ? updatedArray : [] };
    });
  };

  // 🔹 Upload Profile Image (With Confirmation)
  // const uploadProfileImage = async () => {
  //   if (!newProfileImage) return;
  //   const isConfirmed = window.confirm(
  //     "Are you sure you want to upload this profile image?"
  //   );
  //   if (!isConfirmed) return;

  //   const storageRef = ref(storage, `users/profileImages/${id}.jpg`);
  //   await uploadBytes(storageRef, newProfileImage);
  //   const downloadURL = await getDownloadURL(storageRef);
  //   setUser((prev) => ({ ...prev, profileImageUrl: downloadURL }));
  // };

  const uploadProfileImage = async () => {
    if (!newProfileImage) return;

    const isConfirmed = window.confirm(
      "Are you sure you want to upload this profile image?"
    );
    if (!isConfirmed) return;

    try {
      const storageRef = ref(storage, `users/profileImages/${id}.jpg`);
      await uploadBytes(storageRef, newProfileImage);
      const downloadURL = await getDownloadURL(storageRef);

      setUser((prev) => ({ ...prev, profileImageUrl: downloadURL }));

      const success = await updateToDatabase("users", id, {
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

  // 🔹 Remove Profile Image (With Confirmation)
  const removeProfileImage = async () => {
    if (!user.profileImageUrl) return;
    const isConfirmed = window.confirm(
      "Are you sure you want to remove this profile image?"
    );
    if (!isConfirmed) return;

    const storageRef = ref(storage, `users/profileImages/${id}.jpg`);
    await deleteObject(storageRef);
    setUser((prev) => ({ ...prev, profileImageUrl: null }));
  };

  return (
    <Container>
      <Title>User Profile</Title>

      {/* 🖼 Profile Picture */}
      {user.profileImageUrl ? (
        <ProfileImage src={user.profileImageUrl} alt="Profile" />
      ) : (
        <ProfileImage
          src={
            "https://www.kindpng.com/picc/m/80-807524_no-profile-hd-png-download.png"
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
        }}
        onClick={async () => {
          setLoading(true);
          await uploadProfileImage();
          setLoading(false);
        }}
      >
        Upload New Image
      </DeleteImageButton>

      {user.profileImageUrl && (
        <DeleteImageButton
          style={{
            marginTop: "10px",
          }}
          onClick={removeProfileImage}
        >
          Remove Image
        </DeleteImageButton>
      )}

      {Object.keys(user).map((key) => {
        const value = user[key];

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
            ) : Array.isArray(value) ? (
              <div>
                {value.map((item, index) => (
                  <div
                    key={index}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <Input
                      type="text"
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
            ) : typeof value === "number" ? (
              <Input
                type="number"
                value={value}
                onChange={(e) => handleChange(key, Number(e.target.value))}
              />
            ) : (
              <Input
                type="text"
                value={value || ""}
                onChange={(e) => handleChange(key, e.target.value)}
              />
            )}
          </div>
        );
      })}

      {/* 🔹 Save Button */}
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
}

export default UserScreen;
