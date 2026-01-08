import axios from "axios";
import { useEffect, useState } from "react";
import "./Room.css";
import RoomPriceChart from "./RoomPriceChart"; // đúng nếu export default


const RoomDetailModal = ({ room, onClose }) => {
  console.log("RoomPriceChart is", RoomPriceChart);

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!room?._id) return;
    console.log("Fetching price history for room:", room._id);

    const fetchRoomDetail = async () => {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/rooms/${room._id}/price-history`
      );
      console.log("Room detail response:", res.data);
      setDetail(res.data);
      setLoading(false);
    };

    fetchRoomDetail();
  }, [room]);

  if (!room) return null;

    return (
    <div className="modal-overlay">
      <div className="modal-content large">
        <h2>Room Details</h2>

        {loading ? (
          <p>Loading pricing data...</p>
        ) : (
          <>
            <p><strong>Title:</strong> {detail.title}</p>
            <p><strong>Description:</strong> {room.desc}</p>

            <p>
              <strong>Base Price:</strong> ${detail.price}
            </p>

            <p className="dynamic-price">
              <strong>Current Price:</strong> ${detail.dynamicPrice}
            </p>

            <p>
              <strong>Max People:</strong> {room.maxPeople}
            </p>

            <p>
              <strong>Room Numbers:</strong>{" "}
              {Array.isArray(room.roomNumbers)
                ? room.roomNumbers.join(", ")
                : "N/A"}
            </p>

            {/* 📊 BIỂU ĐỒ */}
            {/* <RoomPriceChart data={detail.priceHistory} /> */}
          </>
        )}

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default RoomDetailModal;

