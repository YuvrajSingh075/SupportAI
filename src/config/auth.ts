import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectDb from "./db";
import User from "@/models/user.models";
import bcrypt from "bcryptjs";
import Google from "next-auth/providers/google";

const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: 'Email', type: 'text' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials, req) {
                let email = credentials?.email
                let password = credentials?.password

                if (!email || !password) {
                    throw new Error("email or password is not found")
                }

                await connectDb()
                let user = await User.findOne({ email })
                if (!user) {
                    throw new Error("User not found")
                }
                let isMatch = await bcrypt.compare(password, user.password)

                if (!isMatch) {
                    throw new Error("incorrect Password")
                }

                return {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                }
            }
        }),
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,        // ! use igonre type of id
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        })
    ],
    callbacks: {
        //Sigup with google
        async signIn({account, user}){
            if(account?.provider=="google"){
                await connectDb()
                let existUser = await User.findOne({email:user?.email})
                if(!existUser){
                    existUser = await User.create({
                        name: user?.name,
                        email: user?.email
                    })
                }
                user.id = existUser._id as string
            }
            return true
        },

        //token ke ander user details daal di
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.name = user.name
                token.email = user.email
            }
            return token
        },
        //session ke ander user ki details daalni hai token se
        session({ session, token }) {
            if (session.user) {
                session.user.id = token.id
                session.user.name = token.name
                session.user.email = token.email
            }
            return session
        }
    },
    session: {
        strategy:'jwt',
        maxAge: 30 * 24 * 60 * 60 * 1000 //30days
    },
    pages: {
        signIn: '/login',
        error: '/login'
    },
    secret: process.env.NEXT_AUTH_SECRET
}

export default authOptions;

//sign in
//token generate
//token ke ander user details daal di
//session ke ander user ki details daalni hai token se
