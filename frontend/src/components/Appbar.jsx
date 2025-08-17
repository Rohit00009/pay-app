import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Appbar = () => {
  const [initial, setInitial] = useState("U");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:3000/api/v1/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const username = res.data.user.username || res.data.user.firstname;
        if (username) setInitial(username[0].toUpperCase());
      })
      .catch((err) => {
        console.error("Failed to fetch user:", err);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove token
    navigate("/"); // navigate to home page
  };

  return (
    <div className="shadow h-14 flex justify-between items-center px-4">
      <span className="text-2xl font-extrabold tracking-wide drop-shadow-md">
        <span className="text-green-500">Pay</span>
        <span className="text-slate-700">App</span>
      </span>

      <div className="flex items-center space-x-4">
        <div className="flex flex-col justify-center h-full">Hello</div>

        {/* User Initial */}
        <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center items-center text-xl">
          {initial}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="px-3 py-1 rounded-md bg-red-500 text-white text-sm hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
};
