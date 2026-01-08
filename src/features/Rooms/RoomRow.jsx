import "./Room.css";
const RoomRow = ({
  room,
  checked,
  toggleSelect,
  onDetail,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="room-list-row">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => toggleSelect(room._id)}
      />
      <span>{room._id}</span>
      <span>{room.title}</span>
      <span>{room.price}$</span>
      <span>{room.maxPeople} people</span>
      <span>{room.roomNumbers?.join(", ")}</span>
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

export default RoomRow;
