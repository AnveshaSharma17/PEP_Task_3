import './UserProfile.css';

function UserProfile({ user }) {
  return (
    <div className="user-profile">
      <img 
        src={user.avatar_url} 
        alt={`${user.login}'s avatar`} 
        className="user-avatar"
      />
      <div className="user-info">
        <h2 className="user-name">{user.name || user.login}</h2>
        <p className="user-username">@{user.login}</p>
        {user.bio && <p className="user-bio">{user.bio}</p>}
        <div className="user-stats">
          <div className="stat">
            <span className="stat-number">{user.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat">
            <span className="stat-number">{user.following}</span>
            <span className="stat-label">Following</span>
          </div>
          <div className="stat">
            <span className="stat-number">{user.public_repos}</span>
            <span className="stat-label">Repositories</span>
          </div>
        </div>
        {user.location && (
          <p className="user-location">📍 {user.location}</p>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
