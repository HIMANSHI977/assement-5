import { fetchCoinDetails } from "../Api/CryptoApi";
import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Loader from './Loader';

function CoinDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["coin", id],
    queryFn: () => fetchCoinDetails(id),
    staleTime: 300000,
    refetchInterval: 10000,
    
  });
console.log(id);
console.log(error);
  if (isLoading) return <Loader />;

  if (isError) return <h2 className="error">Failed to load coin details.</h2>;

  return (
    <div className="details-container">

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Dashboard
      </button>

      <div className="details-top">

        <img
          src={data.image.large}
          alt={data.name}
        />

        <div>

          <h1>{data.name}</h1>

          <h2 className="current-price">
            ${data.market_data.current_price.usd.toLocaleString()}
          </h2>

        </div>

      </div>

      <p className="description">
        {data.description.en
          ? data.description.en.replace(/<[^>]+>/g, "").slice(0, 300) + "..."
          : "No description available."}
      </p>

      <div className="stats">

        <div className="stat-box">
          <h3>Market Cap</h3>
          <p>${data.market_data.market_cap.usd.toLocaleString()}</p>
        </div>

        <div className="stat-box">
          <h3>24H High</h3>
          <p>${data.market_data.high_24h.usd.toLocaleString()}</p>
        </div>

        <div className="stat-box">
          <h3>24H Low</h3>
          <p>${data.market_data.low_24h.usd.toLocaleString()}</p>
        </div>

        <div className="stat-box">
          <h3>Rank</h3>
          <p>{data.market_cap_rank}</p>
        </div>

      </div>

    </div>
  );
}

export default CoinDetails;