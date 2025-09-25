// LogoutButton.jsx
import { signOut } from "../services/auth";
import { useUserStore } from "../store/user-store";
import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
  const clearUser = useUserStore((state) => state.clearUser);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // ✅ Firebase se logout
      await signOut();

      // ✅ Zustand store se user clear
      clearUser();

      // ✅ Redirect to home page
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-semibold"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
