import React, { useState } from "react";
import { db as firestore, storage } from "../../firebase.config";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Button, Input, Select, Upload, message, Spin, List } from "antd";
import { UploadOutlined, SearchOutlined } from "@ant-design/icons";
import styled from "styled-components";

const { TextArea } = Input;
const { Option } = Select;

// 🔹 Styled Components
const Container = styled.div`
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: auto;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const StyledButton = styled(Button)`
  width: 100%;
  margin-top: 10px;
`;

const UploadNew = () => {
  const [searchName, setSearchName] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedAstrologer, setSelectedAstrologer] = useState(null);
  const [postType, setPostType] = useState("");
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // 🔹 Search Astrologers by Name
  const handleSearch = async () => {
    if (!searchName) {
      alert("Please enter a name to search.");
      return;
    }

    try {
      const astrologersRef = collection(firestore, "astrologers");
      const q = query(astrologersRef, where("name", "==", searchName));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert("No astrologers found with this name.");
        setSearchResults([]);
        setSelectedAstrologer(null);
      } else {
        const results = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setSearchResults(results);

        // Auto-select if only one astrologer found
        if (results.length === 1) {
          setSelectedAstrologer(results[0]);
          message.success(`Selected: ${results[0].name}`);
        }
      }
    } catch (error) {
      console.error("Error searching astrologers:", error);
      alert("Search failed.");
    }
  };

  // 🔹 Handle File Selection
  const handleFileChange = (info, type) => {
    if (info.file.status === "done") {
      if (type === "Image") {
        setImageFile(info.file.originFileObj);
      } else if (type === "Video") {
        setVideoFile(info.file.originFileObj);
      }
      message.success(`${info.file.name} selected.`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} upload failed.`);
    }
  };

  // 🔹 Handle Upload
  const handleUpload = async () => {
    if (!selectedAstrologer) {
      alert("Please select an astrologer.");
      return;
    }
    if (!postType) {
      alert("Please select a post type.");
      return;
    }
    if (!caption) {
      alert("Please add a caption.");
      return;
    }
    if (
      (postType === "Image" && !imageFile) ||
      (postType === "Video" && !videoFile)
    ) {
      alert(`Please select a ${postType.toLowerCase()} file.`);
      return;
    }

    setUploading(true);
    const uploadsCollection = collection(firestore, "uploads");
    const astrologerUploadsRef = collection(
      firestore,
      "astrologers",
      selectedAstrologer.id,
      "uploads"
    );
    const timestamp = new Date();
    const contentId = doc(uploadsCollection).id;

    let uploadData = {
      contentId,
      astrologerId: selectedAstrologer.id,
      text: caption,
      type: postType,
      timestamp,
      uploadedByAdmin: true,
      likes: 0,
      comments: 0,
    };

    try {
      if (postType !== "Text") {
        const fileRef = ref(storage, `uploads/${contentId}`);
        const fileToUpload = postType === "Image" ? imageFile : videoFile;
        await uploadBytes(fileRef, fileToUpload);
        const downloadUrl = await getDownloadURL(fileRef);
        uploadData.url = downloadUrl;
      }

      await setDoc(doc(uploadsCollection, contentId), uploadData);
      await setDoc(doc(astrologerUploadsRef, contentId), {
        timestamp,
        contentId,
      });

      alert("Upload successful!");
      setCaption("");
      setImageFile(null);
      setVideoFile(null);
      setPostType("");
    } catch (error) {
      alert("Error uploading content.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Container>
      <Title>Upload New Content</Title>

      {/* 🔹 Search Astrologer */}
      <Input
        placeholder="Search Astrologer by entering Full Name"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
        suffix={
          <SearchOutlined
            style={{ cursor: "pointer" }}
            onMouseDown={(e) => e.preventDefault()} // Prevents focus loss
            onClick={handleSearch}
          />
        }
      />

      {/* 🔹 Display Search Results */}
      {searchResults.length > 0 && (
        <List
          bordered
          dataSource={searchResults}
          renderItem={(item) => (
            <List.Item
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedAstrologer(item)}
            >
              <input
                type="checkbox"
                checked={selectedAstrologer?.id === item.id}
                onChange={() => setSelectedAstrologer(item)}
                style={{ marginRight: "8px" }}
              />
              {item.name} (ID: {item.id})
            </List.Item>
          )}
          style={{ marginTop: 10, maxHeight: 150, overflowY: "auto" }}
        />
      )}

      {/* 🔹 Select Post Type */}
      <Select
        style={{ width: "100%", marginTop: "16px" }}
        placeholder="Select Post Type"
        onChange={(value) => setPostType(value)}
      >
        <Option value="Text">Text</Option>
        <Option value="Image">Image</Option>
        <Option value="Video">Video</Option>
      </Select>

      {/* 🔹 Caption Field (Required for all) */}
      <TextArea
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder="Write a caption..."
        rows={3}
        maxLength={500}
        style={{ marginTop: "16px" }}
      />

      {/* 🔹 Upload Image */}
      {postType === "Image" && (
        <>
          <Upload
            style={{
              margin: "10px 0px",
            }}
            beforeUpload={(file) => {
              setImageFile(file);
              return false; // Prevent automatic upload
            }}
            accept="image/*"
            maxCount={1}
            showUploadList={false}
          >
            <Button
              style={{
                margin: "10px 0px",
              }}
              icon={<UploadOutlined />}
            >
              Upload Image
            </Button>
          </Upload>
          {imageFile && (
            <>
              <p>📷 Selected: {imageFile.name}</p>
              <img
                src={URL.createObjectURL(imageFile)}
                alt="Preview"
                style={{
                  width: "100%",
                  maxWidth: 180,
                  marginTop: 10,
                  borderRadius: 8,
                }}
              />
            </>
          )}
        </>
      )}

      {postType === "Video" && (
        <>
          <Upload
            style={{
              margin: "10px 0px",
            }}
            beforeUpload={(file) => {
              setVideoFile(file);
              return false; // Prevent automatic upload
            }}
            accept="video/*"
            maxCount={1}
            showUploadList={false}
          >
            <Button
              style={{
                margin: "10px 0px",
              }}
              icon={<UploadOutlined />}
            >
              Upload Video
            </Button>
          </Upload>
          {videoFile && (
            <>
              <p>🎥 Selected: {videoFile.name}</p>
              <video
                controls
                style={{
                  width: "100%",
                  maxWidth: 220,
                  marginTop: 10,
                  borderRadius: 8,
                }}
              >
                <source
                  src={URL.createObjectURL(videoFile)}
                  type={videoFile.type}
                />
                Your browser does not support the video tag.
              </video>
            </>
          )}
        </>
      )}

      {/* 🔹 Upload Button */}
      <StyledButton
        type="primary"
        onClick={handleUpload}
        disabled={uploading}
        // style={{ backgroundColor: "#1f130a" }}
      >
        {uploading ? <Spin size="small" /> : "Upload"}
      </StyledButton>
    </Container>
  );
};

export default UploadNew;
