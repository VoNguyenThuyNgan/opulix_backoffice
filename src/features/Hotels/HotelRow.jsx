import "./Hotel.css";
const HotelRow = ({
  hotel,
  checked,
  toggleSelect,
  onDetail,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="hotel-list-row">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => toggleSelect(hotel._id)}
      />
      <span>{hotel._id}</span>
      <span>{hotel.name}</span>
      <span>{hotel.type}</span>
      <span>{hotel.rooms?.map((room) => room.title).join(", ")}</span>
      <span>{hotel.city}</span>
      <span className="action-buttons">
        <button className="detail" onClick={onDetail}>
          Detail
        </button>
        <button className="edit" onClick={onEdit}>
          Edit
        </button>
        <button className="delete" onClick={onDelete}>
          Delete
        </button>
      </span>
    </div>
  );
};

export default HotelRow;
