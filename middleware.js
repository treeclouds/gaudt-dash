import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Public routes
  const publicPaths = [
    "/id/goodcity",
    "/id/alternate-route-planner",
    "/id/crowd-management",
    "/goodcity",
    "/alternate-route-planner",
    "/crowd-management",
  ];

  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

  if (isPublicPath) {
    const role = request.cookies.get("role");
    const getUserInfo = request.cookies.get("getUserInfo");
    const cityUser = request.cookies.get("cityUser");

    // ✅ Set cookie SEBELUM page load kalau user anonim & belum ada cityUser
    if (!role && !getUserInfo && !cityUser) {
      const response = NextResponse.next();
      response.cookies.set("cityUser", "ind-varanasi", {
        path: "/",
        sameSite: "none",
        secure: true,
      });
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icons|Cesium).*)"],
};
