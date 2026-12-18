import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { AuthProvider } from '../context/AuthProvider';
import LoginPage from './LoginPage';

function renderLoginPage() {
    return render(
        <MemoryRouter initialEntries={['/login']}>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/" element={<p>Main page</p>} />
                </Routes>
            </AuthProvider>
        </MemoryRouter>
    );
}

beforeEach(() => {
    localStorage.clear();
});

describe('LoginPage', () => {
    test('shows an error when the phone number is empty', async () => {
        const user = userEvent.setup();
        renderLoginPage();

        await user.click(screen.getByRole('button', { name: /login/i }));

        expect(screen.getByRole('alert')).toHaveTextContent('Phone number is required');
    });

    test('shows an error when the country code is missing', async () => {
        const user = userEvent.setup();
        renderLoginPage();

        await user.type(screen.getByLabelText(/phone number/i), '0712345678');
        await user.click(screen.getByRole('button', { name: /login/i }));

        expect(screen.getByRole('alert')).toHaveTextContent('+254');
    });

    test('logs in and redirects with the demo number', async () => {
        const user = userEvent.setup();
        renderLoginPage();

        await user.type(screen.getByLabelText(/phone number/i), '+254712345678');
        await user.click(screen.getByRole('button', { name: /login/i }));

        expect(await screen.findByText('Main page')).toBeInTheDocument();
        expect(localStorage.getItem('auth_phone')).toBe('+254712345678');
    });
});