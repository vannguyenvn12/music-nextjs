import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub],
  callbacks: {
    async jwt({ token, user, account, profile, isNewUser }) {
      console.log('-------------');
      console.log('check jwt', { token, user, account, profile, isNewUser });

      token.test = 'test123';

      return token;
    },
    async session({ session, user, token }) {
      console.log('-------------');
      console.log('check session', { session, user, token });

      session.test = token.test;

      return session;
    },
  },
});
