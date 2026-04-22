import NextAuth,{DefaultSession} from "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      // id is added to the session user object, you can add any other properties you want to include in the session user object
      id: string
      //here you can add any other properties you want to include in the session user object
      //DefaultSession["user"] is used to include the default properties of the user object provided by NextAuth
    } & DefaultSession["user"];
  }
}