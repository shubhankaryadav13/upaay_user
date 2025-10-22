import React from "react";
import { useParams } from "react-router-dom";

function ManageAstrologerPayouts() {
  const { astrologerId } = useParams();
  return <div>No payouts configured yet</div>;
}

export default ManageAstrologerPayouts;
