// import { NextAuthOptions } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { jwtDecode } from "jwt-decode";
// export const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//       },
//       authorize: async (credentials, req) => {
//         let response = await fetch(`${process.env.API}/auth/signin`, {
//           method: "POST",
//           body: JSON.stringify({
//             email: credentials?.email,
//             password: credentials?.password,
//           }),
//           headers: { "Content-Type": "application/json" },
//         });
//         let payload = await response.json();
//         console.log(payload);
//         if(payload.message === "success") {
//             let {id}:{id:string} = jwtDecode(payload.token)
//             return {
//             id,
//             user:payload.user,
//             token:payload.token
//         };}
//         else{
//             throw new Error(payload.message || "wrong credentials")
//         }
//       },
//     }),
//   ],
//   pages: {
//     signIn: "/login"
//   },
//   callbacks:{
//     async jwt ({token , user}){
//         if(user){
//             token.user = user?.user;
//             token.token=user?.token;
//         }



//         return token
//     },
//     async session({session,token}){
//         session.user=token.user

//         return session
//     }
//   }
// };



///----------------------2-----------
// import { NextAuthOptions } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import { jwtDecode } from "jwt-decode";

// export const authOptions :NextAuthOptions ={
//   providers:[
//     Credentials({
//       name:"Credentials",
//       credentials:{
//         email:{},
//         password:{}
//       },
//      authorize:async (credentials)=>{
//       let response = await fetch(`${process.env.API}/auth/signin`,{
//         method:"POST",
//         body:JSON.stringify({
//           email:credentials?.email,
//           password:credentials?.password
//         }),
//          headers: { "Content-Type": "application/json" },
//         })
//       let payload =await response.json()
//       console.log(payload)
//       if(payload.message==="success"){
//         let {id}:{id:string} = jwtDecode(payload.token)

//         return {
//           id,
//           user:payload.user,
//           token:payload.token
//         }
//       }
//       else{
//         throw new Error(payload.message || "wrong credentials")
//       }
//      },
//     })
//   ],
//   pages:{
//     signIn:"/login"
//   },
//   callbacks:{
//     async jwt ({token,user}){
//       if(user){token.user = user?.user
//       token.token=user?.token
//     }
//       return token
//     },
//     async session({session,token}){
//       session.user=token.user
//       return session
//     }

//   }
// }
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode"
export const authOptions : NextAuthOptions ={
  providers:[
    Credentials({
      name:"Credential",
      credentials:{
        email:{},
        password:{},
      },
      authorize: async (credentials)=>{
        const response =await fetch(`${process.env.API}/auth/signin`,{
          method:"POST",
          body:JSON.stringify({
            email:credentials?.email,
            password:credentials?.password
          }),
          headers:{"Content-Type":"application/json"}
        })
        const payload= await response.json()
        if(payload.message==="success"){
          const {id}:{id:string} =jwtDecode(payload.token)
          return {
            id,
            user:payload.user,
            token:payload.token
          }
        }
        else{
          throw new Error(payload.message || "wrong credentials")
        }
      }
    })
  ],
  pages:{
    signIn:"/login"
  },
  callbacks:{
    async jwt ({token ,user}){
      if (user){
      token.user=user.user
      token.token=user.token
    }
      return token
    },
    async session ({session,token}) {
      session.user = token.user
      return session
    }
  }
}