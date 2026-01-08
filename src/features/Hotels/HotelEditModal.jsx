import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllRooms } from "../Rooms/roomSlice";
import "./Hotel.css";

const HotelEditModal = ({ hotel, onClose, onSave }) => {
  const dispatch = useDispatch();
  const roomsList = useSelector((state) => state.room.rooms);
  const [form, setForm] = useState({
    name: "",
    type: "",
    city: "",
    rooms: [],
    photos: [],
  });

  useEffect(() => {
    dispatch(getAllRooms());
  }, [dispatch]);

  useEffect(() => {
    if (hotel) {
      setForm({
        name: hotel.name,
        type: hotel.type,
        city: hotel.city,
        rooms: hotel.rooms.map((r) => r._id), // đảm bảo là mảng ID
        photos: hotel.photos || [],
      });
    }
  }, [hotel]);

  const availableRooms = roomsList.filter(
    (room) => !form.rooms.includes(room._id)
  );

  const handleAddRoom = (room) => {
    setForm((prev) => ({
      ...prev,
      rooms: [...prev.rooms, room],
    }));
  };

  const handleRemoveRoom = (room) => {
    setForm((prev) => ({
      ...prev,
      rooms: prev.rooms.filter((r) => r !== room),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSave(form); // gửi data mới về
    onClose(); // đóng modal
  };

  if (!hotel) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content wide">
        <h2>Edit Hotel</h2>

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Type</label>
        <input
          type="text"
          name="type"
          value={form.type}
          onChange={handleChange}
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          value={form.city}
          onChange={handleChange}
        />

        <label>Selected Rooms</label>
        <div className="room-tag-list">
          {form.rooms.map((roomId) => {
            const room = roomsList.find((r) => r._id === roomId);
            return (
              <span className="room-tag" key={roomId}>
                {room?.title || roomId}
                <button onClick={() => handleRemoveRoom(roomId)}>×</button>
              </span>
            );
          })}
        </div>

        <label>Available Rooms</label>
        <select onChange={(e) => handleAddRoom(e.target.value)} defaultValue="">
          <option value="" disabled>
            -- Select room --
          </option>
          {availableRooms.map((room) => (
            <option key={room._id} value={room._id}>
              {room.title}
            </option>
          ))}
        </select>

        <label>Photo URLs (comma separated)</label>
        <textarea
          name="photos"
          value={form.photos?.join(", ") || ""}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              photos: e.target.value
                .split(",")
                .map((url) => url.trim())
                .filter((url) => url),
            }))
          }
        />

        <div className="modal-actions">
          <button className="save-btn" onClick={handleSubmit}>
            Save
          </button>
          <button className="close-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelEditModal;
