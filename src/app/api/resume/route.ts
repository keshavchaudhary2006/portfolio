import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

function resolveResumeTarget() {
  const configuredRelative =
    process.env.RESUME_FILE_PATH?.trim() || PORTFOLIO_PROFILE.resume.publicPath;
  const sanitizedRelative = configuredRelative.replace(/^[/\\]+/, "");
  const publicDir = path.resolve(process.cwd(), "public");
  const fullPath = path.resolve(publicDir, sanitizedRelative);

  // Prevent path traversal outside `public/`
  const isInsidePublic =
    fullPath.startsWith(publicDir + path.sep) || fullPath === publicDir;

  const downloadFilename =
    process.env.RESUME_DOWNLOAD_NAME?.trim() ||
    PORTFOLIO_PROFILE.resume.downloadFilename;

  return {
    isInsidePublic,
    fullPath,
    urlPath: PORTFOLIO_PROFILE.resume.urlPath,
    expectedLocation: `public/${sanitizedRelative.replace(/\\/g, "/")}`,
    downloadFilename,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const checkOnly = searchParams.get("check") === "1";

  const target = resolveResumeTarget();
  const stat =
    target.isInsidePublic && fs.existsSync(target.fullPath)
      ? fs.statSync(target.fullPath)
      : null;

  // Require a non-empty real file
  const exists = Boolean(stat && stat.isFile() && stat.size > 0);

  if (checkOnly) {
    return NextResponse.json(
      {
        available: exists,
        urlPath: target.urlPath,
        expectedLocation: target.expectedLocation,
        filename: target.downloadFilename,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  if (!exists) {
    return NextResponse.json(
      {
        available: false,
        error: `Resume PDF is not uploaded yet. Place ${target.downloadFilename} at ${target.expectedLocation}.`,
      },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(target.fullPath);
  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${target.downloadFilename}"`,
      "Content-Length": String(fileBuffer.byteLength),
      "Cache-Control": "no-store",
    },
  });
}
