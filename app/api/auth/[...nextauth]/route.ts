import { authOptions } from "@/lib/auth";
import NextAuth from "next-auth";

// this will handle the authentication routes for our application,
//  NextAuth will automatically handle the routes for sign in, sign out,
//  callback, etc. based on the configuration provided in authOptions
const handler=NextAuth(authOptions);
// we are exporting the handler for both GET and POST requests,
//  because NextAuth will handle both types of requests for authentication routes
export{handler as GET,handler as POST};