
/* eslint-disable */
//   --------------1-------------
// import NextAuth, { User } from "next-auth";
// import { JWT } from "next-auth/jwt";
// declare module "next-auth" {
//   interface User {
//     user: {
//       name: string;
//       email: string;
//       role: string;
//     };
//     token: string;
//   }
//   interface Session {
//     user: User["user"];
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT extends User {
//     idToken?: string;
//   }
// }


// ----------------2--------------------
// import NextAuth, { User } from "next-auth";
// import { JWT } from "next-auth/jwt";
// declare module "next-auth" {
//     interface User {
//         user:{
//             email:string,
//             password:string,
//             role:string
//         },
//         token:string
//     }
//     interface Session {
//         user:User["user"]
//     }
// }
// declare module "next-auth/jwt" {
//     interface JWT extends User{
//         idToken?:string
//     }
// }

import { JWT } from "next-auth/jwt";
import NextAuth , {User} from "next-auth"
declare module "next-auth" {
    interface User {
        user :{
            email:string,
            name:string,
            role:string,
        },
        token:string
    }
    interface Session {
        user: User["user"]
    }

}

declare module "next-auth/jwt" {
    interface JWT extends User{
        isToken?:string
    }
}