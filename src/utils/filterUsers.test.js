import { filterUsers } from './filterUsers';

const users = [
    { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz' },
    { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'Shanna@melissa.tv' },
];

describe('filterUsers', () => {
    test('returns every user when the query is empty', () => {
        expect(filterUsers(users, '  ')).toHaveLength(2);
    });

    test('matches the name without caring about case', () => {
        expect(filterUsers(users, 'LEANNE')).toEqual([users[0]]);
    });

    test('matches the email', () => {
        expect(filterUsers(users, 'melissa')).toEqual([users[1]]);
    });
});