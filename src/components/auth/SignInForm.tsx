import { useState } from "react";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Button from "../ui/button/Button";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { signIn } from "../../services/authService";
import logo from "../../images/KONA Logo.png";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const reqBody = {
        username: email,
        password: password,
      };
      const response = await signIn(reqBody);
      console.log("--------->",response);
      if(response.token){
        const { token, userDetail } = response;
        login(token);
        navigate("/");
        localStorage.setItem("userDetail", JSON.stringify(userDetail));
      }
      else{
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.error("Login Failed", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 rounded-lg shadow-lg bg-gradient-to-b from-[#4a3b2f] to-[#3a2f26]">
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="shield icon" className="w-40 h-15 mb-2" />
          <h1 className="text-2xl font-bold text-yellow-400">Coding System</h1>
          <p className="text-center text-sm text-gray-300 mt-1">
            Enter your credentials to access the medical coding platform
          </p>
        </div>

        <button className="w-full py-2 mb-4 text-white bg-black rounded-md font-semibold">
          Login
        </button>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>
              Username <span className="text-red-500">*</span>
            </Label>
            <Input
              type="text"
              placeholder="Enter your username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#1a1f2e] text-white"
            />
          </div>
          <div>
            <Label>
              Password <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#1a1f2e] text-white"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
              >
                {showPassword ? (
                  <EyeIcon className="w-5 h-5 text-gray-400" />
                ) : (
                  <EyeCloseIcon className="w-5 h-5 text-gray-400" />
                )}
              </span>
            </div>
          </div>
          <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold" size="sm">
            Sign in
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          By signing in, you agree to our{" "}
          <span className="underline cursor-pointer">Terms of Service</span> and{" "}
          <span className="underline cursor-pointer">Privacy Policy</span>.
          <br />
          Need help? Contact{" "}
          <a href="mailto:support@grelinhealth.com" className="underline">
            support@konorcm.com
          </a>
        </div>
      </div>
    </div>
  );
}
