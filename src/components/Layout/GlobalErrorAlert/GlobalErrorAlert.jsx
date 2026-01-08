// components/GlobalErrorAlert/GlobalErrorAlert.jsx
import "./GlobalErrorAlert.css";

const GlobalErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-alert-overlay">
      <div className="error-alert-box">
        <h4>🚨 Error</h4>
        <p>{message}</p>
        <button onClick={onClose}>Đóng</button>
      </div>
    </div>
  );
};

export default GlobalErrorAlert;
