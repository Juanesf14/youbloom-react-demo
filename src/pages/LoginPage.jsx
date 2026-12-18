import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { validatePhone } from '../utils/validators';
import { DEMO_PHONE, mockLogin } from '../services/authService';

export default function LoginPage() {
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const { isAuthenticated, login } = useAuth();
    const navigate = useNavigate();

    // Already logged in: skip the form
    if (isAuthenticated) return <Navigate to="/" replace />;

    const handleChange = (event) => {
        setPhone(event.target.value);
        setError('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationError = validatePhone(phone);
        if (validationError) {
            setError(validationError);
            return;
        }

        if (!mockLogin(phone)) {
            setError(`Invalid phone number. Use the demo number ${DEMO_PHONE}`);
            return;
        }

        login(phone.trim());
        navigate('/', { replace: true });
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-md"
            >
                <h1 className="mb-6 text-2xl font-semibold text-slate-800">Sign in</h1>

                <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
                    Phone number
                </label>
                <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={handleChange}
                    placeholder="+254712345678"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'phone-error' : undefined}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />

                {error && (
                    <p id="phone-error" role="alert" className="mt-2 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="mt-6 w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
                >
                    Login
                </button>

                <p className="mt-4 text-center text-xs text-slate-500">Demo number: {DEMO_PHONE}</p>
            </form>
        </main>
    );
}