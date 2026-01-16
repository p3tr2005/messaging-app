import { email, minLength, nonEmpty, object, pipe, string, trim } from 'valibot';

export const SignUpSchema = object({
  name: pipe(string(), nonEmpty('Name is required.'), trim()),
  email: pipe(
    string(),
    nonEmpty('Email is required.'),
    email('Must be valid email address.'),
    trim()
  ),
  password: pipe(
    string(),
    nonEmpty('Password is required.'),
    minLength(6, 'Must be at least 6 characters.'),
    trim()
  ),
});

export const SignInSchema = object({
  name: pipe(string(), nonEmpty('Name is required.'), trim()),
  password: pipe(
    string(),
    nonEmpty('Password is required.'),
    minLength(6, 'Must be at least 6 characters.'),
    trim()
  ),
});
