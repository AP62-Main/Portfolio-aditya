import { useEffect, useState } from 'react';

export function useGitHubRepos(username) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!username) return;

    let cancelled = false;

    async function fetchGitHub() {
      setLoading(true);
      setError(null);

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('Unable to load GitHub data');
        }

        const profileData = await profileRes.json();
        const reposData = await reposRes.json();

        if (!cancelled) {
          setProfile(profileData);
          setRepos(Array.isArray(reposData) ? reposData : []);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchGitHub();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return { repos, loading, error, profile };
}
