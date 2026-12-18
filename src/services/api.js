const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path) {
    const response = await fetch(`${BASE_URL}${path}`);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}
export const getUsers = () => request('/users');
export const getUsersById = (id) => request(`/users/${id}`)