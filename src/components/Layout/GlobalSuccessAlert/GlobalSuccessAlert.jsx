// components/Layout/GlobalSuccessAlert/GlobalSuccessAlert.jsx
import "./GlobalSuccessAlert.css";

const GlobalSuccessAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="global-success-alert">
      <div className="success-content">
        <span>{message}</span>
        <button onClick={onClose}>&times;</button>
      </div>
    </div>
  );
};

export default GlobalSuccessAlert;
