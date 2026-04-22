
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    try{
        // email and password are required to register a user, so we will check if they are present in the request body or not
        const {email,password}=await request.json();
        if(!email || !password){
            return NextResponse.json({error:"Email and password are required"},
                {status:400});
        }
        // this will connect to the database and then we can perform any database operations
       await connectToDatabase();
       // this will check if a user with the same email already exists in the database or not,
       //  if it exists then we will return an error response, otherwise we will create a new user
       const existingUser=await User.findOne({email:email});
       if(existingUser){
        return NextResponse.json({error:"User already exists"},
            {status:400});
       }
       // this will create a new user in the database with the provided email and password
       await User.create({email,password});
       return NextResponse.json({message:"User registered successfully"},
       {status:201});

    }
    catch(error){
        console.error("Error registering user:",error);
        return NextResponse.json({error:"Failed to register user"},{status:500});
    }

}