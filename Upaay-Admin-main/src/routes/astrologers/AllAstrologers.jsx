import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { retrievePaginatedData } from "../../utils/firebaseUtils";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";

const Astrologers = () => {
  const [astrologers, setAstrologers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredAstrologers, setFilteredAstrologers] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const perPage = 10; // Number of astrologers per page
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAstrologers();
  }, []);

  const loadAstrologers = async () => {
    setLoading(true);

    const { data, lastDoc: newLastDoc } = await retrievePaginatedData(
      "astrologers",
      perPage,
      lastDoc
    );
    setAstrologers((prev) => [...prev, ...data]); // Append new astrologers

    setFilteredAstrologers((prev) => [...prev, ...data]); // Update search list
    if (data.length === perPage) {
      setLastDoc(newLastDoc);
    } else {
      setLastDoc(null);
    }

    setLoading(false);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    if (e.target.value.trim() === "") {
      setFilteredAstrologers(astrologers);
    } else {
      setFilteredAstrologers(
        astrologers.filter(
          (astrologer) =>
            astrologer.name
              ?.toLowerCase()
              .includes(e.target.value.toLowerCase()) ||
            astrologer.id.includes(e.target.value)
        )
      );
    }
  };

  return (
    <Container>
      <Title>Astrologers</Title>

      {/* 🔎 Search Input */}
      <SearchInput
        type="text"
        placeholder="Search by name or UID"
        value={search}
        onChange={handleSearch}
      />

      <AddButton onClick={() => navigate("/create-new-astrologer")}>
        Add a New Astrologer
      </AddButton>

      {/* 📜 List of Astrologers */}
      <CardList>
        {filteredAstrologers.map((astrologer) => (
          <Card key={astrologer.id}>
            {/* 🖼️ Profile Image */}
            <ProfileImage
              src={
                astrologer.profileImageUrl ||
                "https://w7.pngwing.com/pngs/507/691/png-transparent-nakshatra-hindu-astrology-horoscope-astrological-sign-astrology-decor-aries-ascendant-thumbnail.png"
              }
              alt={astrologer.name}
            />

            {/* 📋 Astrologer Details */}
            <Details>
              <Name>{astrologer.name}</Name>
              <UID>UID: {astrologer.id}</UID>
            </Details>

            {/* 💰 Earnings */}
            <Earnings>₹{astrologer.earnings || 0}</Earnings>

            {/* 🔍 View Button */}
            <ViewButton to={`/astrologer/${astrologer.id}`}>View</ViewButton>
          </Card>
        ))}
      </CardList>

      {/* 🔄 Load More Button */}
      {lastDoc && (
        <LoadMoreButton onClick={loadAstrologers}>Load More</LoadMoreButton>
      )}

      {loading && (
        <LoadingConainer>
          <CircularProgress />
        </LoadingConainer>
      )}
    </Container>
  );
};

export default Astrologers;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  position: relative;

  @media (max-width: 768px) {
    width: 90%;
    max-width: 90%;
  }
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

const Title = styled.h1`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
`;

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Card = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 14px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.05);
`;

const ProfileImage = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 2px solid #ddd;
  object-fit: cover;
`;

const Details = styled.div`
  flex: 1;
  margin-left: 12px;
`;

const Name = styled.h2`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 4px;
`;

const UID = styled.p`
  font-size: 14px;
  color: gray;
`;

const Earnings = styled.p`
  font-size: 16px;
  font-weight: bold;
  color: #1e9b4d;
  margin-right: 12px;
`;

const ViewButton = styled(Link)`
  background-color: #007bff;
  color: white;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.2s;

  &:hover {
    background-color: #0056b3;
  }
`;

const LoadMoreButton = styled.button`
  margin-top: 20px;
  padding: 10px 16px;
  background: #007bff;
  color: white;
  font-size: 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  display: block;
  width: 100%;
  text-align: center;

  &:disabled {
    background: #aaa;
    cursor: not-allowed;
  }

  &:hover:enabled {
    background: #0056b3;
  }
`;

const AddButton = styled.button`
  width: 100%;
  background: linear-gradient(45deg, #ffc107, #ff9800);
  color: white;
  font-size: 16px;
  padding: 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  margin-bottom: 16px;
  transition: background 0.3s;

  &:hover {
    background: linear-gradient(45deg, #ff9800, #ff5722);
  }
`;
