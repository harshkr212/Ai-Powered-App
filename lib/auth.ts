import { error } from "console";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import connectToDatabase from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

//NextAuthOptions is the type for the configuration object that we will pass to NextAuth,
//  it includes the providers, callbacks, session, etc. that we want to configure for our authentication
export const authOptions:NextAuthOptions = {
    // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
        name:"Credentials",
        credentials:{
            email:{label:"Email",type:"email",placeholder:"Enter your email"},
            password:{label:"Password",type:"password",placeholder:"Enter your password"}
        },

        async authorize(credentials){

            if(!credentials?.email || !credentials?.password){
                  throw new Error("Email and password are required");
            }
            try{
                 await connectToDatabase();
                 const user=await User.findOne({email:credentials.email});
                 if(!user){
                     throw new Error("Invalid email or password");
                 }
                const isValid= await bcrypt.compare(credentials.password,user.password);
                if(!isValid){
                    throw new Error("Invalid  password");
                }
                 return {id:user._id.toString(),email:user.email};
            }
            catch(error){}
                throw new Error("Invalid email or password");
        }
    })
  ],
// Callbacks are asynchronous functions you can use to control what happens when an action is performed.
// For example, you can use the jwt callback to add custom properties to the JWT token, or the session
//  callback to add custom properties to the session object.
  callbacks:{
    async jwt({token,user}){
        if(user){
            token.id=user.id;
        }
        return token;
  },
  async session({session,token}){
    if(session.user){
        session.user.id=token.id as string;
    }
    return session;
  }
},
pages:{
    signIn:"login",
    error:"/login"
},
session:{
    strategy:"jwt",
    maxAge:24*60*60*10 // 10 day
    },
    secret:process.env.NEXTAUTH_SECRET
}