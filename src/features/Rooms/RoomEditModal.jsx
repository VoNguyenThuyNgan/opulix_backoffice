import { useEffect, useState } from "react";
import "./Room.css";

const RoomEditModal = ({ room, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    maxPeople: "",
    desc: "",
    roomNumbers: [],
  });

  const [newRoomNumber, setNewRoomNumber] = useState("");

  useEffect(() => {
    console.log("Room prop in modal:", room);
    if (room) {
      setForm({
        title: room.title || "",
        price: room.price || "",
        maxPeople: room.maxPeople || "",
        desc: room.desc || "",
        roomNumbers: Array.isArray(room.roomNumbers) ? room.roomNumbers : [], // fallback nếu không phải mảng
      });
    }
  }, [room]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddRoomNumber = () => {
    const num = parseInt(newRoomNumber, 10);
    if (!isNaN(num) && !form.roomNumbers.includes(num)) {
      setForm((prev) => ({
        ...prev,
        roomNumbers: [...prev.roomNumbers, num],
      }));
      setNewRoomNumber("");
    }
  };

  const handleRemoveRoomNumber = (num) => {
    setForm((prev) => ({
      ...prev,
      roomNumbers: prev.roomNumbers.filter((n) => n !== num),
    }));
  };

  const handleSubmit = () => {
    const updatedRoom = {
      ...form,
      price: Number(form.price),
      maxPeople: Number(form.maxPeople),
    };

    console.log("FormData FE: ", updatedRoom);
    onSave(updatedRoom);
    onClose();
  };

  if (!room) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content wide">
        <h2>Edit Room</h2>

        <label>Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />

        <label>Max People</label>
        <input
          type="number"
          name="maxPeople"
          value={form.maxPeople}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea name="desc" value={form.desc} onChange={handleChange} />

        <label>Room Numbers</label>
        <div className="room-tag-list">
          {form.roomNumbers.map((num) => (
            <span key={num} className="room-tag">
              {num}
              <button onClick={() => handleRemoveRoomNumber(num)}>×</button>
            </span>
          ))}
        </div>

        <div className="room-number-input">
          <input
            type="number"
            placeholder="Add room number"
            value={newRoomNumber}
            onChange={(e) => setNewRoomNumber(e.target.value)}
          />
          <button onClick={handleAddRoomNumber}>Add</button>
        </div>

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

export default RoomEditModal;
