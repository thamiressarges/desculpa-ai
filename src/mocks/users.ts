export type User = {
  id: string;
  name: string;
  email: string;
};

export const USERS: User[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Usuário Exemplo Um',
    email: 'usuario.um@exemplo.com',
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'Usuária Exemplo Dois',
    email: 'usuario.dois@exemplo.com',
  },
];

export const MOCK_USER_ID = USERS[0]!.id;
