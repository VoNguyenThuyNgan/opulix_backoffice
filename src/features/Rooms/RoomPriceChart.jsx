import dayjs from "dayjs";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const RoomPriceChart = ({ data = [] }) => {
  if (!data.length) return null;

  // Map lại dữ liệu từ API
  const chartData = data.map((d) => ({
    time: dayjs(d.calculatedAt).format("HH:mm:ss"), // format theo giờ:phút:giây
    price: d.price,
  }));

  return (
    <div style={{ height: 250 }}>
      <h4>Price History</h4>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#1976d2" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RoomPriceChart;
