import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const expectedFilename = PORTFOLIO_PROFILE.resume.downloadFilename;

  if (filename !== expectedFilename) {
    return NextResponse.json(
      { error: "Resume file not found." },
      { status: 404 }
    );
  }

  const configuredRelative =
    process.env.RESUME_FILE_PATH?.trim() || PORTFOLIO_PROFILE.resume.publicPath;
  const sanitizedRelative = configuredRelative.replace(/^[/\\]+/, "");
  const publicDir = path.resolve(process.cwd(), "public");
  const fullPath = path.resolve(publicDir, sanitizedRelative);

  const isInsidePublic =
    fullPath.startsWith(publicDir + path.sep) || fullPath === publicDir;

  const stat =
    isInsidePublic && fs.existsSync(fullPath) ? fs.statSync(fullPath) : null;

  if (!stat || !stat.isFile() || stat.size === 0) {
    return NextResponse.json(
      {
        available: false,
        error: `Resume PDF is not uploaded yet. Place ${expectedFilename} at public/${sanitizedRelative.replace(/\\/g, "/")}.`,
      },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(fullPath);
  const downloadName =
    process.env.RESUME_DOWNLOAD_NAME?.trim() || expectedFilename;

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${downloadName}"`,
      "Content-Length": String(fileBuffer.byteLength),
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
