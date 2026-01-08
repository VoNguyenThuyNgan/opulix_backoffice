import "./Hotel.css";

const HotelDeleteConfirm = ({ hotel, onClose, onConfirm }) => {
  if (!hotel) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Confirm Delete</h3>
        <p>
          Are you sure you want to delete <strong>{hotel.name}</strong>?
        </p>
        <div className="modal-actions">
          <button className="delete-btn" onClick={() => onConfirm(hotel._id)}>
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

export default HotelDeleteConfirm;
