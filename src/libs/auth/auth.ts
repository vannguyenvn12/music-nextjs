import { authApi } from '@/apis/auth-api';
import NextAuth, { User } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import { IAuthResponse } from '../models/auth-model';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub,
    Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        name: {},
        username: {},
        password: {},
      },
      authorize: async (credentials) => {
        let user: IAuthResponse | null = null;

        if (credentials.name) {
          user = await authApi.signUp({
            name: credentials.name as string,
            username: credentials.username as string,
            password: credentials.password as string,
          });

          console.log('check user', user);
        } else {
          user = await authApi.signIn({
            username: credentials.username as string,
            password: credentials.password as string,
          });
        }

        if (user.message !== 'success') return null;

        return user.data as User;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, account }) {
      if (
        (trigger === 'signIn' || trigger === 'signUp') &&
        account?.provider === 'github'
      ) {
        // Call API to sign up (sign in) a new user in the backend
        const data = await authApi.signInSocial({
          name: user.name!,
          username: user.email!,
          provider: account?.provider?.toUpperCase() || 'GITHUB',
          profilePicture: user.image!,
        });

        token.accessToken = data.data.accessToken;
        token.user = data.data.user;
      }

      if (
        (trigger === 'signIn' || trigger === 'signUp') &&
        account?.provider === 'credentials'
      ) {
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user = token.user;

      return session;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60,
  },
});
