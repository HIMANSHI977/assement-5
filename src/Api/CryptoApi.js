export const fetchCoins = async () => {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch coins");
  }

  return response.json();
};

export const fetchCoinDetails = async (id) => {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch coin details (${response.status})`);
  }

  return response.json();
};