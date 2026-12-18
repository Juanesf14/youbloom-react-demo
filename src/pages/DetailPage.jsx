// src/pages/DetailPage.jsx
import { useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { getUserById } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function DetailPage() {
    const { id } = useParams();
    const fetchUser = useCallback(() => getUserById(id), [id]);
    const { data: user, loading, error, retry } = useFetch(fetchUser);

    return (
        <div className="min-h-screen bg-slate-100">
            <main className="mx-auto max-w-3xl px-4 py-6">
                <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
                    &larr; Back to users
                </Link>

                {loading && <Loader />}
                {error && <ErrorMessage message={error} onRetry={retry} />}

                {!loading && !error && user && (
                    <article className="mt-4 rounded-2xl bg-white p-6 shadow-sm">
                        <h1 className="text-2xl font-semibold text-slate-800">{user.name}</h1>
                        <p className="text-slate-500">@{user.username}</p>

                        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                            <DetailItem label="Email" value={user.email} />
                            <DetailItem label="Phone" value={user.phone} />
                            <DetailItem label="Website" value={user.website} />
                            <DetailItem label="Company" value={user.company.name} />
                            <DetailItem
                                label="Address"
                                value={`${user.address.street}, ${user.address.suite}, ${user.address.city}`}
                            />
                            <DetailItem label="Catch phrase" value={user.company.catchPhrase} />
                        </dl>
                    </article>
                )}
            </main>
        </div>
    );
}

function DetailItem({ label, value }) {
    return (
        <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 text-slate-800">{value}</dd>
        </div>
    );
}