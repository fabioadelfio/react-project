import React from "react";

const MovieCard = ({ item, type = "film", onClick }) => {
  const getImage = () => {
    if (type === "film") return item.poster || "/movie-placeholder.jpg";
    if (type === "actor") return item.photo || "/actor-placeholder.jpg";
    return "https://via.placeholder.com/250x350/333/fff?text=" + item.name;
  };

  const getTitle = () => {
    if (type === "film") return item.title;
    return item.name;
  };

  const getSubtitle = () => {
    if (type === "film") return item.year;
    if (type === "actor") return item.nationality;
    return `${item.films_count || 0} film`;
  };

  return (
    <div
      className="card bg-dark text-white h-100 shadow-sm movie-card"
      onClick={onClick}
      style={{
        cursor: "pointer",
        borderRadius: "12px",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <img
        src={getImage()}
        alt={getTitle()}
        className="card-img-top"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/250x350/333/fff?text=No+Image";
        }}
      />
      <div className="card-body text-center p-2">
        <h6 className="mb-0">{getTitle()}</h6>
        {getSubtitle() && (
          <small className="text-light d-block">{getSubtitle()}</small>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
