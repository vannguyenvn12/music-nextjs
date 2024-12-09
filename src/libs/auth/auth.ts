import { authApi } from '@/apis/auth-api';
import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub],
  callbacks: {
    async jwt({ token, user, trigger, account }) {
      if (trigger === 'signIn' || trigger === 'signUp') {
        console.log('-------------');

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

      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user = token.user;

      return session;
    },
  },
});
