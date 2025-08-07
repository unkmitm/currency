import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/currency")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          💱 Live Crypto Prices
        </h1>

        {error && (
          <p className="text-red-500 text-center font-medium mb-4">{error}</p>
        )}

        {data && data.bitcoin && data.ethereum ? (
          <ul className="space-y-4 text-lg text-gray-700">
            <li className="flex justify-between">
              <span>Bitcoin (BTC):</span>
              <span className="font-semibold">${data.bitcoin.usd}</span>
            </li>
            <li className="flex justify-between">
              <span>Ethereum (ETH):</span>
              <span className="font-semibold">${data.ethereum.usd}</span>
            </li>
          </ul>
        ) : (
          !error && (
            <p className="text-center text-gray-500 font-medium">
              Loading prices...
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;
