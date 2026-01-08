import "./Hotel.css";

const HotelDetailModal = ({ hotel, onClose }) => {
  if (!hotel) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Hotel Details</h2>
        {/* <p>
          <strong>ID:</strong> {hotel.id}
        </p> */}
        <p>
          <strong>Name:</strong> {hotel.name}
        </p>
        <p>
          <strong>Type:</strong> {hotel.type}
        </p>
        <p>
          <strong>City:</strong> {hotel.city}
        </p>
        <p>
          <strong>Rooms:</strong>{" "}
          {hotel.rooms?.map((room) => room.title).join(", ")}
        </p>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default HotelDetailModal;
