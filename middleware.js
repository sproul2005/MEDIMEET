import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isProtectedRoute = createRouteMatcher([
  "/doctors(.*)",
  "/onboarding(.*)",
  "/doctor(.*)",
  "/admin(.*)",
  "/vido-call(.*)",
  "/appointment(.*)",
]);


export default clerkMiddleware(async (auth,req)=>{
  const {userId}= await auth();

  if(!userId && isProtectedRoute(req)){
    const {redirectToSignIn}=await auth();
    return redirectToSignIn();
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
    Match all routes except:
    - Next.js internals (_next)
    - Static files (html, css, js, images, fonts, etc.)
    */
    '/((?!_next|.*\\.(?:ico|png|jpg|jpeg|gif|svg|css|js|map|json|txt|woff|woff2|ttf|eot|otf|mp4|webm|ogg|mp3|wav|flac|aac|pdf|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
