import { NextRequest,  } from 'next/server';

/*
 GET / 404 in 374ms (compile: -44367µs, proxy.ts: 372ms, render: 46ms)
 ⨯ [Error: The Middleware file "/middleware" must export a function named `middleware` or a default function.]
 */
export async function proxy(request: NextRequest) {
  await Promise.resolve(12)
}

// Works if add "default"
// export default async function proxy(request: NextRequest) {
//   await Promise.resolve(12)
// }

// any config
export const config = {
  matcher: ['/:path*'],
};