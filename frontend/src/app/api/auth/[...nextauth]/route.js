import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const nextAuthUrl = process.env.NEXTAUTH_URL;

const handler = NextAuth({
  ...(nextAuthUrl && { trustHost: true }),
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? [GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })] : []),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      try {
        const target = new URL(url, baseUrl);
        if (target.origin === new URL(baseUrl).origin) return target.href;
      } catch {}
      return `${new URL(baseUrl).origin}/app`;
    },
  },
  pages: {
    signIn: "/app/login",
  },
});

export { handler as GET, handler as POST };
