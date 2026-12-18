export default function ErrorMessage({ message, onRetry }) {
    return (
        <div role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            <p>Something went wrong: {message}</p>
            {onRetry && (
                <button type="button" onClick={onRetry} className="mt-2 text-sm font-medium underline">
                    Try Again
                </button>
            )}
        </div>
    );
}