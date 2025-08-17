// pages/Home.jsx
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-300 h-screen flex justify-center items-center">
      <div className="bg-white rounded-lg p-8 text-center shadow-lg w-96">
        <Heading label="Welcome to My" />
        <span className="text-4xl font-extrabold tracking-wide drop-shadow-md">
          <span className="text-green-500">Pay</span>
          <span className="text-slate-700">App</span>
        </span>
        <SubHeading label="Securely send and receive money with ease." />

        <div className="flex flex-col space-y-4 mt-6">
          <Button label="Sign Up" onClick={() => navigate("/signup")} />
          <Button label="Sign In" onClick={() => navigate("/signin")} />
        </div>
      </div>
    </div>
  );
};
