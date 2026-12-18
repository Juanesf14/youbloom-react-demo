import { useMemo, useState } from "react";
import { getUsers } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';
import { filterUsers } from '../utils/filterUsers';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function MainPage() {
    const { data: users, loading, error, retry } = useFetch(getUsers);
    const [query, setQuery] = useState('');
    const { phone, logout } = useAuth();
    const filteredUsers = useMemo(() => filterUsers(users ?? [], query), [users, query]);

    return (
        <div className="min-h-screen bg-slate-100">
            <header className="bg-white shadow-sm">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
                    <h1 className="text-xl font-semibold text-slate-800">Users</h1>
                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-slate-500 sm:inline">{phone}</span>
                        <button
                            expor type="button"
                            onClick={logout}
                            className="text-sm font-medium text-slate-600 hover:text-red-600"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-6">
                <SearchBar value={query} onChange={setQuery} />

                {loading && <Loader />}
                {error && <ErrorMessage message={error} onRetry={retry} />}

                {!loading && !error && filteredUsers.length === 0 && (
                    <p className="mt-10 text-center text-slate-500">No users match "{query}".</p>
                )}

                {!loading && !error && filteredUsers.length > 0 && (
                    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map((user) => (
                            <li key={user.id}>
                                <UserCard user={user} />
                            </li>
                        ))}
                    </ul>
                )}
            </main>
        </div>
    );
}