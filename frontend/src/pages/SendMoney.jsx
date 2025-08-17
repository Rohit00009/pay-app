import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export const SendMoney = ({ onBalanceUpdate }) => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const name = searchParams.get("name");
  const [amount, setAmount] = useState(0);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTransfer = async () => {
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/v1/account/transfer",
        { to: id, amount },
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        }
      );

      // update frontend balance immediately if passed from parent
      if (onBalanceUpdate) onBalanceUpdate(res.data.balance);

      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        setSuccess(false);
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      setLoading(false);
      console.error("Transfer failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Transfer failed");
    }
  };

  return (
    <div className="flex justify-center h-screen bg-gray-100 relative">
      <div className="h-full flex flex-col justify-center">
        <div className="border h-min text-card-foreground max-w-md p-4 space-y-8 w-96 bg-white shadow-lg rounded-lg">
          {/* Header row */}
          <div className="flex items-center justify-between p-4">
            <h2 className="text-3xl font-bold">Send Money</h2>
            <div
              className="flex items-center cursor-pointer text-lg font-medium"
              onClick={() => navigate("/dashboard")}
            >
              <span className="text-2xl mr-2">&#8592;</span>
              Back
            </div>
          </div>

          {/* Recipient */}
          <div className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-2xl text-white">
                  {name?.[0].toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl font-semibold">{name}</h3>
            </div>

            {/* Amount input & button */}
            <div className="space-y-4 mt-6">
              <div className="space-y-2">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor="amount"
                >
                  Amount (in Rs)
                </label>
                <input
                  onChange={(e) => setAmount(e.target.value)}
                  type="number"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  id="amount"
                  placeholder="Enter amount"
                  disabled={loading}
                />
              </div>

              <button
                onClick={handleTransfer}
                disabled={loading}
                className={`justify-center rounded-md text-sm font-medium ring-offset-background transition-colors h-10 px-4 py-2 w-full ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 text-white"
                }`}
              >
                {loading ? "Processing..." : "Initiate Transfer"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {success && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg p-6 shadow-lg text-center">
            <h2 className="text-2xl font-bold text-green-600">Success!</h2>
            <p className="mt-2">Amount sent successfully.</p>
          </div>
        </div>
      )}
    </div>
  );
};
