import React from 'react'
import {useQuery} from '@tanstack/react-query'
import { fetchCoins } from '../Api/CryptoApi'
import Loader from '../Components/Loader';
import { Link } from 'react-router';
function Dashboard() {
    const {
        data,
        isLoading,
        isError
    }=useQuery({
queryKey:["coins"],
queryFn:fetchCoins,
staleTime:300000,

    });
    if (isLoading) return <Loader/>;
    if (isError)
        return <h2>Error detected</h2>

 return (
  <div className="container">
    <h1>Top Cryptocurrencies</h1>

    <div className="coin-grid">
      {data.map((coin) => (
        <Link
          key={coin.id}
          to={`/coin/${coin.id}`}
          className="coin-card"
        >
          <div className="coin-header">
            <img src={coin.image} alt={coin.name} />

            <div>
              <h3 className="coin-name">{coin.name}</h3>
              <p className="coin-symbol">
                {coin.symbol.toUpperCase()}
              </p>
            </div>
          </div>

          <h2 className="price">
            ${coin.current_price.toLocaleString()}
          </h2>

          <p
            className={
              coin.price_change_percentage_24h >= 0
                ? "green"
                : "red"
            }
          >
            {coin.price_change_percentage_24h.toFixed(2)}%
          </p>
        </Link>
      ))}
    </div>
  </div>
);
}

export default Dashboard