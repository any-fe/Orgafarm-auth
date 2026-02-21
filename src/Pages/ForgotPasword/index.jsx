import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setMessage("Parolni tiklash uchun havola emailingizga yuborildi!");
      setEmail("");
    } else {
      setMessage("Iltimos, emailingizni kiriting.");
    }
  };

  const handleBackHome = () => {
    navigate("/");
  };

  const handleGoToRegister = () => {
    navigate("/RegisterPage");
  };

  return (
    <div className="forgot-container">
      <h1>Parolni unutdingizmi?</h1>
      <p>Muammo emas! Quyidagi formani to'ldiring:</p>
      <form onSubmit={handleSubmit} className="forgot-form">
        <input
          type="email"
          placeholder="Email manzilingiz"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="bg-primary" type="submit">Havola yuborish</button>
      </form>
      {message && <div className="message">{message}</div>}

      <div className="button-group">
        <button className="back-home" onClick={handleBackHome}>
          🏠 Asosiy sahifaga qaytish
        </button>
        <button className="register-button" onClick={handleGoToRegister}>
          📝 Ro'yxatdan o'tish
        </button>
      </div>
    </div>
  );
}
