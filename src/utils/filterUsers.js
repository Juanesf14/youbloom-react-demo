export function filterUsers(users, query) {
    const term = query.trim().toLowerCase();
    if (!term) return users;

    return users.filter((user) =>
        [user.name, user.username, user.email].some((field) =>
            field.toLowerCase().includes(term)
        )
    );
}