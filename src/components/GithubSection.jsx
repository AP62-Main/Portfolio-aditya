import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { useGitHubRepos } from '../hooks/useGitHubRepos';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function GithubSection() {
  const { repos, loading, error, profile } = useGitHubRepos(siteConfig.githubUsername);
  const hasUsername = Boolean(siteConfig.githubUsername);
  const profileUrl = hasUsername ? `https://github.com/${siteConfig.githubUsername}` : null;

  return (
    <section id="github" className="github section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">06</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">SOURCE CODE</span>
          </div>
          <h2 className="section-header__title">
            I DON&apos;T JUST
            <br />
            LEARN CODE.
            <br />
            <span className="text-red">I BUILD WITH IT.</span>
          </h2>
        </motion.header>

        <div className="github__content">
          {!hasUsername && (
            <motion.div
              className="system-panel github__config-notice"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <span className="github__notice-label">CONFIG // REQUIRED</span>
              <p>
                Add your GitHub username in{' '}
                <code>src/config/siteConfig.js</code> to load live repository data.
              </p>
              <span className="system-panel__corner" aria-hidden="true" />
            </motion.div>
          )}

          {hasUsername && loading && (
            <div className="github__loading">
              <span className="github__loading-dot" />
              FETCHING REPOSITORIES...
            </div>
          )}

          {hasUsername && error && (
            <div className="github__error system-panel">
              <span>CONNECTION FAILED // {error}</span>
            </div>
          )}

          {hasUsername && profile && (
            <motion.div
              className="github__profile system-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="github__profile-header">
                <span className="github__profile-label">OPERATOR PROFILE</span>
                <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="github__profile-link">
                  @{profile.login} ↗
                </a>
              </div>
              <div className="github__profile-stats">
                <div className="github__stat">
                  <span className="github__stat-value">{profile.public_repos}</span>
                  <span className="github__stat-label">REPOSITORIES</span>
                </div>
                <div className="github__stat">
                  <span className="github__stat-value">{profile.followers}</span>
                  <span className="github__stat-label">FOLLOWERS</span>
                </div>
                <div className="github__stat">
                  <span className="github__stat-value">{profile.following}</span>
                  <span className="github__stat-label">FOLLOWING</span>
                </div>
              </div>
              <div className="github__activity">
                <span className="github__activity-label">ACTIVITY // OPEN SOURCE</span>
                <div className="github__activity-bars" aria-hidden="true">
                  {Array.from({ length: 52 }).map((_, i) => (
                    <span
                      key={i}
                      className="github__activity-bar"
                      style={{
                        opacity: 0.15 + ((i * 7 + 3) % 10) * 0.085,
                        height: `${20 + ((i * 13 + 5) % 80)}%`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <span className="system-panel__corner" aria-hidden="true" />
            </motion.div>
          )}

          {hasUsername && repos.length > 0 && (
            <div className="github__repos">
              {repos.map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="system-panel github__repo"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="github__repo-header">
                    <span className="github__repo-name">{repo.name}</span>
                    {repo.language && (
                      <span className="github__repo-lang">{repo.language}</span>
                    )}
                  </div>
                  <p className="github__repo-desc">
                    {repo.description || 'No description provided.'}
                  </p>
                  <div className="github__repo-meta">
                    <span>★ {repo.stargazers_count}</span>
                    <span>UPDATED {formatDate(repo.updated_at)}</span>
                  </div>
                  <span className="system-panel__corner" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
