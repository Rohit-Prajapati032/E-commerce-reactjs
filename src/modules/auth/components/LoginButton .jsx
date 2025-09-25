import { FcGoogle } from "react-icons/fc";  
import { useAuth } from "../hooks/auth-hook";

const LoginButton = () => {
  const { loginWithGoogle } = useAuth();
  const handleLogin = async () => {
    await loginWithGoogle();
  };

  return (
 <button
      onClick={handleLogin}
      className="flex items-center justify-center gap-2 w-full text-white-700   rounded-lg transition duration-200 px-3 py-2 bg-red-600 hover:bg-red-700 font-semibold"
    >
      <FcGoogle className="text-2xl" />
      <span>Login</span>
    </button>

  );
};

export default LoginButton;
