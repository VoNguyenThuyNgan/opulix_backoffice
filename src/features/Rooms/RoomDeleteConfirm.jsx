import "./Room.css";

const RoomDeleteConfirm = ({ room, onClose, onConfirm }) => {
  if (!room) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Confirm Delete</h3>
        <p>
          Are you sure you want to delete <strong>{room.name}</strong>?
        </p>
        <div className="modal-actions">
          <button className="delete-btn" onClick={() => onConfirm(room._id)}>
            Confirm
          </button>
          <button className="close-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomDeleteConfirm;
