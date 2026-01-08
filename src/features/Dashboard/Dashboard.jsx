import axios from "axios";
import { useEffect, useState } from "react";
import TransactionList from "./components/TransactionList/TransactionList";
import WidgetCard from "./components/WidgetCard/WidgetCard";

const Dashboard = () => {
  const [userCount, setUserCount] = useState(null);
  const [orderCount, setOrderCount] = useState(null);
  const [earnings, setEarnings] = useState(8000);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const userRes = await axios.get("http://localhost:5000/api/auth/count");
        const orderRes = await axios.get(
          "http://localhost:5000/api/transactions/count"
        );
        // const earningRes = await axios.get(
        //   "http://localhost:5000/api/transactions/earnings"
        // );

        // setEarnings(`$${earningRes.data.earnings.toLocaleString()}`);
        setUserCount(userRes.data.count);
        setOrderCount(orderRes.data.count);
      } catch (err) {
        console.error("Failed to fetch counts:", err);
      }
    };

    fetchCounts();
  }, []);
  return (
    <div className="dashboard">
      <div className="dashboard-top">
        <WidgetCard type="user" value={userCount} />
        <WidgetCard type="order" value={orderCount} />
        <WidgetCard type="earning" value={earnings} />
        <WidgetCard type="balance" value={"$8,210"} />
      </div>
      <div className="dashboard-bottom">
        <h3>Latest Transactions</h3>
        <TransactionList />
      </div>
    </div>
  );
};

export default Dashboard;
