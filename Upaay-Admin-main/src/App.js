import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./routes/home/Home";
import Users from "./routes/users/AllUsers";
import Astrologers from "./routes/astrologers/AllAstrologers";
import UserScreen from "./routes/users/UserScreen";
import AstrologerScreen from "./routes/astrologers/AstrologerScreen";
import UploadNew from "./routes/uploads/UploadNew";
import Explore from "./routes/uploads/Explore";
import CreateNewAstrologer from "./routes/astrologers/CreateNewAstrologer";
import AstrologerPayouts from "./routes/astrologers/AstrologerPayouts";
import UserPayments from "./routes/users/UserPayments";
import UpaayStore from "./routes/store/UpaayStore";
import Signin from "./routes/auth/Signin";
import { auth } from "./firebase.config";
import { onAuthStateChanged } from "firebase/auth";
import { CircularProgress } from "@mui/material";
import AstrologerRecentAudioCalls from "./routes/astrologers/AstrologerRecentAudiocalls";
import AstrologerRecentChats from "./routes/astrologers/AstrologerRecentChats";
import AstrologerRecentChatMessagesScreen from "./routes/astrologers/AstrologerRecentChatMessagesScreen";
import ManageAstrologerPayouts from "./routes/payouts/ManageAstrologerPayouts";
import AllOrders from "./routes/store/orders/AllOrders";

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });

    return () => unsubscribe(); // Cleanup on unmount
  }, []);

  if (authLoading) {
    return (
      <div style={{ padding: 20 }}>
        <CircularProgress />
      </div>
    );
  }

  if (!user) {
    return <Signin />;
  }

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/user/:id" element={<UserScreen />} />
          <Route path="/astrologers" element={<Astrologers />} />
          <Route path="/astrologer/:id" element={<AstrologerScreen />} />
          <Route
            path="/astrologer/:astrologerId/audiocalls"
            element={<AstrologerRecentAudioCalls />}
          />
          <Route
            path="/astrologer/:astrologerId/chats"
            element={<AstrologerRecentChats />}
          />
          <Route
            path="/astrologer/chat/:chatId"
            element={<AstrologerRecentChatMessagesScreen />}
          />
          <Route
            path="/create-new-astrologer"
            element={<CreateNewAstrologer />}
          />
          <Route
            path="/manage-payouts/:astrologerId"
            element={<ManageAstrologerPayouts />}
          />
          <Route path="/upload-new" element={<UploadNew />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/astrologer-payouts" element={<AstrologerPayouts />} />
          <Route path="/user-transactions" element={<UserPayments />} />
          <Route path="/store" element={<UpaayStore />} />
          <Route path="/orders" element={<AllOrders />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
