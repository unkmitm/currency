const axios = require("axios");
require("dotenv").config();

const currency = async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: "bitcoin,ethereum",
          vs_currencies: "usd",
        }
      }
    );

    console.log("Response data:", response.data);

    const data = response.data;
    const bitcoinPrice = data.bitcoin ? data.bitcoin.usd : null;
    const ethereumPrice = data.ethereum ? data.ethereum.usd : null;

    res.status(200).json({
      bitcoin: { usd: bitcoinPrice },
      ethereum: { usd: ethereumPrice },
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ message: "Error Fetching Datas" });
  }
};

module.exports = { currency };
