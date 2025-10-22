import React, { useEffect, useState } from "react";
import { db as firestore } from "../../firebase.config"; // Ensure Firebase is configured
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { Button, Table, Modal, Spin, message } from "antd";
import moment from "moment";

const Explore = () => {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [selectedUpload, setSelectedUpload] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // 🔹 Fetch uploads from Firestore
  useEffect(() => {
    const fetchUploads = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "uploads"));
        const uploadData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUploads(uploadData);
      } catch (error) {
        console.error("Error fetching uploads:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUploads();
  }, []);

  // 🔹 Handle Delete Upload
  const handleDelete = async (uploadId) => {
    setDeleteLoading(true);
    try {
      await deleteDoc(doc(firestore, "uploads", uploadId));
      setUploads((prev) => prev.filter((upload) => upload.id !== uploadId));
      message.success("Upload deleted successfully");
    } catch (error) {
      console.error("Error deleting upload:", error);
      message.error("Failed to delete upload");
    } finally {
      setDeleteLoading(false);
      setIsModalVisible(false);
    }
  };

  // 🔹 Table Columns
  const columns = [
    {
      title: "Astrologer ID",
      dataIndex: "astrologerId",
      key: "astrologerId",
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <span style={{ fontWeight: "bold", color: type === "Video" ? "red" : "black" }}>
          {type}
        </span>
      ),
    },
    {
      title: "Content",
      dataIndex: "url",
      key: "url",
      render: (url, record) => (
        <>
          {record.type === "Image" && (
            <img src={url} alt="Upload" style={{ width: 60, height: 60, borderRadius: 8 }} />
          )}
          {record.type === "Video" && (
            <video src={url} width={80} height={60} controls />
          )}
          {record.type === "Text" && <span>{record.text.substring(0, 30)}...</span>}
        </>
      ),
    },
    {
      title: "Date",
      dataIndex: "timestamp",
      key: "timestamp",
      render: (timestamp) => moment(timestamp.seconds * 1000).format("DD/MM/YYYY HH:mm"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (record) => (
        <Button danger onClick={() => {
          setSelectedUpload(record);
          setIsModalVisible(true);
        }}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px", backgroundColor: "#f4f4f4", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px" }}>Admin - Manage Astrologer Uploads</h2>

      {loading ? (
        <Spin size="large" />
      ) : (
        <Table
          columns={columns}
          dataSource={uploads}
          rowKey="id"
          bordered
          pagination={{ pageSize: 10 }}
        />
      )}

      {/* 🔹 Delete Confirmation Modal */}
      <Modal
        title="Confirm Deletion"
        visible={isModalVisible}
        onOk={() => handleDelete(selectedUpload?.id)}
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={deleteLoading}
      >
        <p>Are you sure you want to delete this upload?</p>
      </Modal>
    </div>
  );
};

export default Explore;
