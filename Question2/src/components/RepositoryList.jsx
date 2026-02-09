import './RepositoryList.css';

function RepositoryList({ repos }) {
  if (!repos || repos.length === 0) {
    return <p className="no-repos">No repositories found.</p>;
  }

  return (
    <div className="repository-list">
      <h3 className="repos-heading">Latest Repositories</h3>
      {repos.map((repo) => (
        <div key={repo.id} className="repo-card">
          <div className="repo-header">
            <a 
              href={repo.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="repo-name"
            >
              {repo.name}
            </a>
            <span className="repo-visibility">{repo.private ? 'Private' : 'Public'}</span>
          </div>
          {repo.description && (
            <p className="repo-description">{repo.description}</p>
          )}
          <div className="repo-stats">
            {repo.language && (
              <span className="repo-language">
                <span className="language-dot"></span>
                {repo.language}
              </span>
            )}
            <span className="repo-stars">⭐ {repo.stargazers_count}</span>
            <span className="repo-forks">🍴 {repo.forks_count}</span>
          </div>
          <p className="repo-updated">
            Updated: {new Date(repo.updated_at).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default RepositoryList;
