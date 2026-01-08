import { useEffect, useState } from "react";
import api from "../../services/api";

import "./Hotel.css";

const HotelCreateModal = ({ onClose, onCreate }) => {
  const [form, setForm] = useState({
    name: "",
    type: "",
    city: "",
    address: "",
    distance: "",
    photos: [],
    desc: "",
    rating: 3,
    featured: false,
    cheapestPrice: 0,
    rooms: [], // mảng ID (string)
  });

  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    api.get("/rooms").then((res) => {
      setRooms(res.data);
    });
  }, []);

  const handleAddRoom = (roomId) => {
    if (!roomId || form.rooms.includes(roomId)) return; // tránh thêm trùng
    setForm((prev) => ({
      ...prev,
      rooms: [...prev.rooms, roomId],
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
    const parsedValue =
      name === "rating" || name === "cheapestPrice"
        ? parseFloat(value)
        : name === "featured"
        ? value === "true"
        : value;

    setForm((prev) => ({ ...prev, [name]: parsedValue }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.type || !form.city || !form.cheapestPrice) {
      alert("Please fill in required fields");
      return;
    }

    onCreate(form); // gửi lên cha
    onClose();
  };

  return (
    <div className="modal-overlay hotel-modal">
      <div className="hotel-modal-content">
        <h2>Create Hotel</h2>

        <div className="hotel-form-grid">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <input
              type="text"
              name="type"
              value={form.type}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Distance (m)</label>
            <input
              type="text"
              name="distance"
              value={form.distance}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Rating</label>
            <input
              type="number"
              name="rating"
              value={form.rating}
              onChange={handleChange}
              min={0}
              max={5}
            />
          </div>

          <div className="form-group">
            <label>Featured</label>
            <select
              name="featured"
              value={form.featured}
              onChange={handleChange}
            >
              <option value={true}>Yes</option>
              <option value={false}>No</option>
            </select>
          </div>

          <div className="form-group">
            <label>Cheapest Price</label>
            <input
              type="number"
              name="cheapestPrice"
              value={form.cheapestPrice}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="desc"
            value={form.desc}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Photos (URLs)</label>
          <input
            type="text"
            placeholder="Enter image URL"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.target.value.trim()) {
                e.preventDefault();
                setForm((prev) => ({
                  ...prev,
                  photos: [...prev.photos, e.target.value.trim()],
                }));
                e.target.value = "";
              }
            }}
          />
        </div>

        <ul className="photo-preview">
          {form.photos.map((url, i) => (
            <li key={i}>
              <img src={url} alt="Preview" width="80" />
              <button
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    photos: prev.photos.filter((_, index) => index !== i),
                  }))
                }
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <label>Selected Rooms</label>
        <div className="room-tag-list">
          {form.rooms.map((roomId) => {
            const room = rooms.find((r) => r._id === roomId);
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
            -- Select room to add --
          </option>
          {rooms
            .filter((r) => !form.rooms.includes(r._id))
            .map((room) => (
              <option key={room._id} value={room._id}>
                {room.title} ({room._id})
              </option>
            ))}
        </select>

        <div className="modal-actions">
          <button className="save-btn" onClick={handleSubmit}>
            Create
          </button>
          <button className="close-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCreateModal;
