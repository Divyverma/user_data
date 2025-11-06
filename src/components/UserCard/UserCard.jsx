import "./UserCard.css";

export default function UserCard({ name, email, companyName, onViewDetails }) {
  return (
    <div className="user-card">
      <div className="user-card-row">
        <h3 className="user-card-name">{name}</h3>
        <p className="user-card-muted">{email}</p>
        <p className="user-card-muted">
          Company: <strong>{companyName}</strong>
        </p>
      </div>

      <button
        className="btn"
        onClick={onViewDetails}
        aria-label={`View details for ${name}`}
      >
        View Details
      </button>
    </div>
  );
}
