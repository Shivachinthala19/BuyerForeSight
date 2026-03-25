import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchUserById } from '../../services/api';

const getInitials = (name) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const InfoCard = ({ icon, title, children, delay = 0 }) => (
  <div className="detail-card" style={{ animationDelay: `${delay}ms` }}>
    <div className="detail-card-header">
      <span className="detail-card-icon">{icon}</span>
      <span className="detail-card-title">{title}</span>
    </div>
    {children}
  </div>
);

const Row = ({ label, value }) => (
  <div className="detail-row">
    <span className="detail-label">{label}</span>
    <span className="detail-value">{value}</span>
  </div>
);

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUserById(id)
      .then(setUser)
      .catch(() => setError('User not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="state-container">
          <div className="spinner"></div>
          <p className="state-title">Loading user profile…</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="page-wrapper">
        <div className="error-page">
          <div className="error-code">404</div>
          <p className="error-msg">This user could not be found.</p>
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back to Directory
      </button>

      <div className="detail-hero">
        <div className="detail-avatar">{getInitials(user.name)}</div>
        <div className="detail-hero-info">
          <h1>{user.name}</h1>
          <div className="detail-username">@{user.username}</div>
          <div className="detail-catchphrase">"{user.company.catchPhrase}"</div>
        </div>
      </div>

      <div className="detail-grid">
        <InfoCard icon="📇" title="Contact Info" delay={0}>
          <Row label="Email" value={<a href={`mailto:${user.email}`}>{user.email}</a>} />
          <Row label="Phone" value={user.phone} />
          <Row label="Website" value={<a href={`https://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>} />
        </InfoCard>

        <InfoCard icon="📍" title="Address" delay={80}>
          <Row label="Street" value={`${user.address.street}, ${user.address.suite}`} />
          <Row label="City" value={user.address.city} />
          <Row label="Zip Code" value={user.address.zipcode} />
          <Row label="Geo" value={`${user.address.geo.lat}, ${user.address.geo.lng}`} />
        </InfoCard>

        <InfoCard icon="🏢" title="Company" delay={160}>
          <Row label="Name" value={user.company.name} />
          <Row label="Catchphrase" value={user.company.catchPhrase} />
          <Row label="Business" value={user.company.bs} />
        </InfoCard>
      </div>
    </div>
  );
};

export default UserDetail;
