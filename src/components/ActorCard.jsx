import React from "react";
import { useNavigate } from "react-router-dom";

const ActorCard = ({ actor }) => {
  const navigate = useNavigate();

  return (
    <div
      className="card bg-dark text-white h-100 shadow-sm actor-card"
      onClick={() => navigate(`/actor/${actor.id}`)}
      style={{
        cursor: "pointer",
        borderRadius: "12px",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease"
      }}
    >
      <img
        src={actor.photo || "/actor-placeholder.jpg"}
        alt={actor.name}
        className="card-img-top"
        style={{
          objectFit: "cover",
          height: "300px"
        }}
      />
      <div className="card-body text-center p-2">
        <h6 className="mb-0">{actor.name}</h6>
      </div>
    </div>
  );
};

export default ActorCard;

