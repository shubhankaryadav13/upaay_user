import React, { useState } from "react";
import {
  getCollectionCount,
} from "../../utils/firebaseUtils";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  CssBaseline,
  Divider,
  Box,
  Typography,
  Button,
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountCircle,
  Refresh as RefreshIcon,
  Visibility as VisibilityIcon,
  UploadFile,
  TrendingUp,
  Group,
  People,
  MonetizationOn,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

// 🔹 Styled Components for Layout
const Container = styled.div`
  display: flex;
`;

const MainContent = styled.main`
  flex-grow: 1;
  padding: 15px 24px;
  background: #f4f5f7;
  min-height: 100vh;
`;

const Sidebar = styled(Drawer)`
  width: 240px;
  flex-shrink: 0;
  & .MuiDrawer-paper {
    width: 240px;
    background: linear-gradient(
      to bottom,
      #1f130a,
      #0e0703
    ); /* Rich Dark Brown to Deep Black */
    color: #f5c518; /* Golden Text */
  }
`;

/* Update Menu Items for Better Readability */
const MenuItem = styled(ListItem)`
  &:hover {
    background: rgba(245, 197, 24, 0.2); /* Soft Golden Glow */
  }
  & .MuiListItemText-primary {
    /* font-weight: bold; */
    color: #fff; /* Soft Gold for Readability */
  }

  @media (max-width: 768px) {
    & .MuiListItemText-primary {
      /* font-weight: bold; */
      color: #1f130a; /* Soft Gold for Readability */
    }
  }
`;

const CardContainer = styled.div`
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  background: ${(props) => props.bg || "#1f130a"};
  text-align: center;
  color: #fff;
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 15px rgba(255, 204, 0, 0.3);
  }
`;

const StyledButton = styled(Button)`
  width: 100%;
  background: linear-gradient(to right, #ffcc00, #ff9900);
  color: #1f130a;
  font-weight: bold;
  margin-top: 10px;
  &:hover {
    background: linear-gradient(to right, #ff9900, #ffcc00);
  }
`;

const StyledIcon = styled.div`
  color: #ffcc00;
  font-size: 32px;
`;

const Home = () => {
  const [userCount, setUserCount] = useState(null);
  const [astrologerCount, setAstrologerCount] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const fetchUserCount = async () => {
    setUserCount(await getCollectionCount("users"));
  };

  const fetchAstrologerCount = async () => {
    setAstrologerCount(await getCollectionCount("astrologers"));
  };

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  // Sidebar Menu Items
  const menuItems = [
    {
      text: "Upload Something",
      icon: <UploadFile />,
      link: "/upload-new",
      bg: "#fff",
      textColor: "#1f130a",
    },
    // { text: "Upload Something", icon: <UploadFile />, link: "/upload-new", bg: "linear-gradient(to right, #ffce9a, #fae7c4)" },
    {
      text: "Today's & Trending Uploads",
      icon: <TrendingUp />,
      link: "/explore",
      bg: "#fff",
      textColor: "#1f130a",
    },
    // { text: "Today's & Trending Uploads", icon: <TrendingUp />, link: "/explore", bg: "linear-gradient(to right, #d1cf8c, #fbdcc2)" },
    { text: "Users", icon: <People />, link: "/users", bg: "#fff" },
    { text: "Astrologers", icon: <Group />, link: "/astrologers", bg: "#fff" },
    {
      text: "User Payments",
      icon: <MonetizationOn />,
      link: "/user-transactions",
      bg: "#fff",
    },
    {
      text: "Astrologer Payouts",
      icon: <MonetizationOn />,
      link: "/astrologer-payouts",
      bg: "#fff",
    },
  ];

  const drawerContent = (
    <div>
      <Typography
        variant="h6"
        style={{ padding: "16px", textAlign: "center", fontWeight: "bold" }}
      >
        Upaay Admin
      </Typography>
      <Divider />
      <List>
        {menuItems.map((item, index) => (
          <MenuItem button key={index} component={Link} to={item.link}>
            <StyledIcon>{item.icon}</StyledIcon>
            <ListItemText primary={item.text} style={{ marginLeft: "12px" }} />
          </MenuItem>
        ))}
      </List>
    </div>
  );

  return (
    <Container>
      <CssBaseline />

      {/* 🔹 Permanent Sidebar for Desktop */}
      <Sidebar
        variant="permanent"
        sx={{ display: { xs: "none", md: "block" } }}
      >
        {drawerContent}
      </Sidebar>

      {/* 🔹 Mobile Header with Collapsible Drawer */}
      <AppBar
        position="fixed"
        sx={{ display: { md: "none" }, background: "#1f130a" }}
      >
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Upaay Admin
          </Typography>
          <IconButton color="inherit">
            <AccountCircle />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* 🔹 Mobile Sidebar (Drawer) */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={toggleDrawer}
        sx={{ display: { md: "none" } }}
      >
        {drawerContent}
      </Drawer>

      {/* 🔹 Main Content Area */}
      <MainContent>
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            fontWeight: "bold",
            textAlign: "left",
            paddingLeft: "12px",
            marginBottom: "20px",
          }}
        >
          Welcome back, Admin!
        </Typography>

        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
        >
          {menuItems.slice(0, 2).map((item, index) => (
            <CardComponent
              key={index}
              title={item.text}
              link={item.link}
              icon={item.icon}
              textColor={item.textColor}
              bg={item.bg}
            />
          ))}
        </Box>

        {/* Users & Astrologers Count */}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
          mt={2}
        >
          <CountCard
            title="Users"
            count={userCount}
            fetchCount={fetchUserCount}
            link="/users"
          />
          <CountCard
            title="Astrologers"
            count={astrologerCount}
            fetchCount={fetchAstrologerCount}
            link="/astrologers"
          />
        </Box>

        {/* Payments Section */}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
          mt={2}
        >
          {menuItems.slice(4, 6).map((item, index) => (
            <CardComponent
              key={index}
              title={item.text}
              link={item.link}
              icon={item.icon}
              textColor={item.textColor}
            />
          ))}
        </Box>

        <Box
          sx={{
            width: "100%",
            height: "180px", // Adjust height as needed
            backgroundImage:
              "url('https://www.shutterstock.com/image-vector/space-planet-star-3d-cartoon-260nw-2452890249.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative",
            borderRadius: "12px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
            overflow: "hidden",
            marginTop: "20px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/store")}
        >
          {/* 🔹 Dark Overlay */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.7)", // Darkened effect
              borderRadius: "12px",
            }}
          />

          {/* 🔹 Text on Top */}
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#FFD700", // Bright Golden Text
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Manage My Upaay Store
            </Typography>
          </Box>
        </Box>
      </MainContent>
    </Container>
  );
};

// 🔹 Count Card for Users & Astrologers
const CountCard = ({ title, count, fetchCount, link }) => {
  return (
    <CardContainer>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold" color={"#f5c518"}>
          {title}
        </Typography>
        <IconButton onClick={fetchCount} size="small" sx={{ color: "#ffcc00" }}>
          {count === null ? <VisibilityIcon /> : <RefreshIcon />}
        </IconButton>
      </Box>
      <Typography variant="h4" fontWeight="bold" mt={1}>
        {count !== null ? count : "..."}
      </Typography>
      <StyledButton variant="contained" component={Link} to={link}>
        View {title}
      </StyledButton>
    </CardContainer>
  );
};

// 🔹 Styled Card Component for Sections
const CardComponent = ({ title, link, icon, bg, textColor }) => {
  return (
    <CardContainer bg={bg}>
      <Box display="flex" justifyContent="center" alignItems="center" mb={1}>
        <StyledIcon
          style={{
            color: textColor ? textColor : "#f5c518",
          }}
        >
          {icon}
        </StyledIcon>
        <Typography
          variant="h6"
          fontWeight="bold"
          color={textColor ? textColor : "#f5c518"}
          ml={1}
        >
          {title}
        </Typography>
      </Box>
      <StyledButton variant="contained" component={Link} to={link}>
        Go
      </StyledButton>
    </CardContainer>
  );
};

export default Home;
