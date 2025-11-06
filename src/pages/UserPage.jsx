import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar.jsx";
import UserCard from "../components/UserCard/UserCard.jsx";
import UserDetail from "../components/UserDetail/UserDetail.jsx";

export default function UserPage() {
  const [query, setQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, query]);

  return (
    <div className="users-page">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search users by name..."
        ariaLabel="Search users by name"
      />

      {loading && <div className="status">Loading users…</div>}

      {!loading && error && (
        <div className="status" role="alert">{error}</div>
      )}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="status">No users found for “{query}”.</div>
          ) : (
            <div className="users-grid" aria-live="polite">
              {filtered.map((u) => (
                <UserCard
                  key={u.id}
                  name={u.name}
                  email={u.email}
                  companyName={u.company?.name ?? "N/A"}
                  onViewDetails={() => setSelectedUser(u)}
                />
              ))}
            </div>
          )}
        </>
      )}

      <UserDetail user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}
