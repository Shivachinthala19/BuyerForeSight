import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../../services/api';

const getInitials = (name) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => setError('Failed to load users. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  const sorted = [...filtered].sort((a, b) => {
    let aVal = sortKey === 'name' ? a.name : a.company.name;
    let bVal = sortKey === 'name' ? b.name : b.company.name;
    const cmp = aVal.localeCompare(bVal);
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const SortArrow = ({ k }) => {
    if (sortKey !== k) return <span className="sort-icon">↕</span>;
    return <span className="sort-icon">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner"></div>
        <p className="state-title">Loading users…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container">
        <div className="state-icon">⚠️</div>
        <p className="state-title">{error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <h1 style={{ color: "#dfe0e1ff" }}>User Directory</h1>
        <p style={{ color: "#e3e4e6ff" }}>Browse, search, and explore all registered users.</p>
      </div>

      <div className="stats-bar">
        <span className="stat-chip">
          Total <strong>{users.length}</strong> users
        </span>
        {search && (
          <span className="stat-chip">
            Showing <strong>{sorted.length}</strong> results
          </span>
        )}
      </div>

      <div className="controls-bar">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            id="user-search"
            className="search-input"
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch('')} title="Clear search">
              ✕
            </button>
          )}
        </div>

        <div className="sort-group">
          <span className="sort-label">Sort by:</span>
          <button
            id="sort-name"
            className={`sort-btn ${sortKey === 'name' ? 'active' : ''}`}
            onClick={() => handleSort('name')}
          >
            Name <SortArrow k="name" />
          </button>
          <button
            id="sort-company"
            className={`sort-btn ${sortKey === 'company' ? 'active' : ''}`}
            onClick={() => handleSort('company')}
          >
            Company <SortArrow k="company" />
          </button>
        </div>
      </div>

      <div className="table-container">
        {sorted.length === 0 ? (
          <div className="state-container">
            <div className="state-icon">🔎</div>
            <p className="state-title">No users found</p>
            <p className="state-sub">Try adjusting your search query.</p>
          </div>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((user, index) => (
                <tr
                  key={user.id}
                  id={`user-row-${user.id}`}
                  onClick={() => navigate(`/user/${user.id}`)}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <td>
                    <div className="td-name">
                      <div className="avatar">{getInitials(user.name)}</div>
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-username">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="td-email">
                    <a
                      href={`mailto:${user.email}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {user.email}
                    </a>
                  </td>
                  <td className="td-phone">{user.phone}</td>
                  <td>
                    <span className="company-badge">{user.company.name}</span>
                  </td>
                  <td className="arrow-icon">→</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default UserTable;
