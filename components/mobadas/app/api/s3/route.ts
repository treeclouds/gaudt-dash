import { NextRequest, NextResponse } from 'next/server';
import { getUrl } from 'aws-amplify/storage/server';
import { runWithAmplifyServerContext } from '@/utils/amplifyServerUtils';

/**
 * GET /api/s3?key=s3path/to/file
 */
export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get('key');
  if (!key) {
    return NextResponse.json({ error: 'missing key' }, { status: 400 });
  }

  const link = await runWithAmplifyServerContext({
    nextServerContext: null,
    operation: (contextSpec) => 
      getUrl(contextSpec, {
        path: key,
        options: { expiresIn: 30 },       // 秒（デフォ 900）
      }),
  });
  
  return NextResponse.json({ url: link.url });
}

// import { NextRequest, NextResponse } from 'next/server';
// import parseGeoraster from "georaster";
// import { Amplify } from "aws-amplify";
// import outputs from "@/amplify_outputs.json";
// import { getUrl } from "aws-amplify/storage";
// Amplify.configure(outputs);

// export async function GET(req: NextRequest) {
//   const key = req.nextUrl.searchParams.get('key');
//   if (!key) {
//     return NextResponse.json({ error: 'missing key' }, { status: 400 });
//   }

//   const { url } = await getUrl({ path: key });
//   const raster = await parseGeoraster(url.toString() as unknown as ArrayBuffer);
//   return NextResponse.json({ raster: raster });
// }