import "../../Dashboard.css";
const WidgetCard = ({ type, value }) => {
  let data;

  switch (type) {
    case "user":
      data = { title: "Users", color: "#4a90e2" };
      break;
    case "order":
      data = { title: "Orders", color: "#50e3c2" };
      break;
    case "earning":
      data = { title: "Earnings", color: "#f5a623" };
      break;
    case "balance":
      data = { title: "Balance", color: "#7b61ff" };
      break;
    default:
      break;
  }

  return (
    <div
      className="widget-card"
      style={{ borderLeft: `6px solid ${data.color}` }}
    >
      <h4>{data.title}</h4>
      <p>{value ?? "Loading..."}</p>
    </div>
  );
};

export default WidgetCard;
