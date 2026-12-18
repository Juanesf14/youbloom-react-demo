export default function SearchBar({ value, onChange }) {
    return (
        <div>
            <label htmlFor="search" className="sr-only">
                Search users
            </label>
            <input
                id="search"
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Search by name, username or email"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
        </div>
    );
}