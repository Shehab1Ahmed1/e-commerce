// import { getToken } from "next-auth/jwt"
// import { NextRequest, NextResponse } from "next/server"
// export async function  middleware(request:NextRequest){
//     let token = await getToken({req:request})
//     if(token){
//         return NextResponse.next()
//     }
//     else{
//         return NextResponse.redirect(new URL("/login" , request.url))
//     }
// }
// export const config = {
//   matcher: ['/cart'],
// }

// import { getToken } from "next-auth/jwt";
// import { NextRequest, NextResponse } from "next/server";

// export async function middleware(request:NextRequest){
// let token = await getToken({req:request})
// if(token){
//     return NextResponse.next()
// }
// else {
//     return NextResponse.redirect(new URL("/login",request.url))
// }

// }

// export const config ={
//     matcher:["/cart"]
// }


import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request:NextRequest) {

    const token = await getToken({req:request})
    if(token){
        if(request.nextUrl.pathname === "/login" || request.nextUrl.pathname === "/register"){
            return NextResponse.redirect(new URL("/",request.url))
        }
        else {return NextResponse.next()}
    }else{
        if(request.nextUrl.pathname === "/cart" || request.nextUrl.pathname === "/checkout"){return NextResponse.redirect(new URL("/login",request.url))}
        else{return NextResponse.next()}
    }

}

export const config = {
    matcher:["/cart","/login","/register"],
}