import { Link } from 'react-router';

export default function UserCard({ user }) {
    return (
        <Link
            to={`/users/${user.id}`}
            className="block h-full rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
            <h2 className="text-lg font-bold text-slate-800">{user.name}</h2>
            <p className="text-sm text-slate-500">@{user.username}</p>
            <p className="mt-3 text-sm text-slate-600">{user.email}</p>
            <p className="text-sm text-slate-600">{user.company.name}</p>
        </Link>
    );
}