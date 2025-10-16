// Legacy supabase helper stub — replaced by Mongo API routes.
// This file provides minimal compatible functions used by older imports.
import { NGO } from '@/types/ngo.types';
import { User } from '@/types/user.types';

export const getClient = async () => {
  // Previously returned a Supabase client. Keep as a noop for compatibility.
  return null;
};

export const addUser = async (user: User) => {
  // Forward to new API route
  return fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  });
};

export const addNgo = async (ngo: NGO) => {
  return fetch('/api/ngos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ngo),
  });
};
