export type TUser = {
  email: string;
  password: string;
  role: 'client' | 'creator' | 'admin' | 'super-admin';
};
