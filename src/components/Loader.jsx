export default function Loader() {
    return (
        <div role="status" className="flex justify-center py-10">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600" />
            <span className="sr-only">Loading</span>
        </div>
    );
}