import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabase = createClient(supabaseUrl, publicAnonKey);

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  if (data.session) {
    localStorage.setItem('access_token', data.session.access_token);
    localStorage.setItem('user_email', email);
  }

  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;

  localStorage.removeItem('access_token');
  localStorage.removeItem('user_email');
  localStorage.removeItem('user_role');
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function isAuthenticated() {
  return !!localStorage.getItem('access_token');
}

export function getUserRole() {
  return localStorage.getItem('user_role') || 'user';
}

export function setUserRole(role: string) {
  localStorage.setItem('user_role', role);
}
