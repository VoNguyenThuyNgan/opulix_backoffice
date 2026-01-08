import { useState } from "react";
import "./Room.css";

const RoomCreateModal = ({ onClose, onCreate }) => {
  const [form, setForm] = useState({
    title: "",
    price: 0,
    maxPeople: 1,
    desc: "",
    roomNumbers: [],
  });

  const [roomNumberInput, setRoomNumberInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsedValue =
      name === "price" || name === "maxPeople" ? parseInt(value) : value;

    setForm((prev) => ({ ...prev, [name]: parsedValue }));
  };

  const handleAddRoomNumber = () => {
    const num = parseInt(roomNumberInput);
    if (!isNaN(num) && !form.roomNumbers.includes(num)) {
      setForm((prev) => ({
        ...prev,
        roomNumbers: [...prev.roomNumbers, num],
      }));
      setRoomNumberInput("");
    }
  };

  const handleRemoveRoomNumber = (num) => {
    setForm((prev) => ({
      ...prev,
      roomNumbers: prev.roomNumbers.filter((n) => n !== num),
    }));
  };

  const handleSubmit = () => {
    if (!form.title || !form.price || !form.maxPeople) {
      alert("Please fill in all required fields.");
      return;
    }

    onCreate(form); // gửi dữ liệu ra component cha
    onClose();
  };

  return (
    <div className="modal-overlay room-modal">
      <div className="room-modal-content">
        <h2>Create Room</h2>

        <div className="room-form-grid">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Price ($) *</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Max People *</label>
            <input
              type="number"
              name="maxPeople"
              value={form.maxPeople}
              onChange={handleChange}
            />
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
            <label>Room Numbers</label>
            <div className="room-numbers-input">
              <input
                type="number"
                value={roomNumberInput}
                onChange={(e) => setRoomNumberInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddRoomNumber();
                  }
                }}
              />
              <button onClick={handleAddRoomNumber}>Add</button>
            </div>

            <div className="room-tag-list">
              {form.roomNumbers.map((num) => (
                <span className="room-tag" key={num}>
                  {num}
                  <button onClick={() => handleRemoveRoomNumber(num)}>×</button>
                </span>
              ))}
            </div>
          </div>
        </div>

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

export default RoomCreateModal;
