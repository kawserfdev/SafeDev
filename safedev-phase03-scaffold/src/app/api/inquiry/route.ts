import { NextResponse, type NextRequest } from "next/server";
import {
  INQUIRY_LIMITS,
  type InquiryErrorResponse,
} from "@/lib/inquiry/contract";
import { processInquirySubmission } from "@/lib/inquiry/processor";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isSameOriginRequest(request: NextRequest): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (
    secFetchSite &&
    secFetchSite !== "same-origin" &&
    secFetchSite !== "none"
  ) {
    return false;
  }

  const host = request.headers.get("host") ?? request.nextUrl.host;
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const parsedOrigin = new URL(origin);
      return parsedOrigin.host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const parsedReferer = new URL(referer);
      return parsedReferer.host === host;
    } catch {
      return false;
    }
  }

  return true;
}

function jsonError(
  httpStatus: number,
  body: InquiryErrorResponse,
): NextResponse<InquiryErrorResponse> {
  return NextResponse.json(body, {
    status: httpStatus,
    headers: { "Cache-Control": "no-store" },
  });
}

function prefersHtmlRedirect(request: NextRequest, contentType: string): boolean {
  const accept = request.headers.get("accept") ?? "";
  const isFormEncoded =
    contentType.startsWith("application/x-www-form-urlencoded") ||
    contentType.startsWith("multipart/form-data");
  return (
    isFormEncoded &&
    accept.includes("text/html") &&
    !accept.includes("application/json")
  );
}

function buildSafeContactRedirect(
  request: NextRequest,
  previewState: "validated" | "invalid" | "error",
  serviceSlug?: string | null,
): NextResponse {
  const target = new URL("/contact", request.url);
  target.searchParams.set("preview", previewState);
  if (serviceSlug) {
    target.searchParams.set("service", serviceSlug);
  }
  return NextResponse.redirect(target, {
    status: 303,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return jsonError(403, {
      ok: false,
      status: "forbidden-origin",
      retryable: false,
      message: "Cross-origin inquiry submissions are not permitted.",
    });
  }

  const rawContentType = (
    (request.headers.get("content-type") ?? "").split(";")[0] ?? ""
  )
    .trim()
    .toLowerCase();

  const isJson = rawContentType === "application/json";
  const isUrlEncoded = rawContentType === "application/x-www-form-urlencoded";
  const isMultipart = rawContentType === "multipart/form-data";

  if (!isJson && !isUrlEncoded && !isMultipart) {
    return jsonError(415, {
      ok: false,
      status: "unsupported-media-type",
      retryable: false,
      message: "Unsupported request content type.",
    });
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (
      Number.isFinite(declaredBytes) &&
      declaredBytes > INQUIRY_LIMITS.maxBodyBytes
    ) {
      return jsonError(413, {
        ok: false,
        status: "payload-too-large",
        retryable: false,
        message: "Request body exceeds the maximum allowed size.",
      });
    }
  }

  let payload: Record<string, unknown>;

  try {
    if (isMultipart) {
      const formData = await request.formData();
      let approxBytes = 0;
      const record: Record<string, unknown> = {};
      for (const [key, value] of formData.entries()) {
        if (typeof value !== "string") {
          return jsonError(400, {
            ok: false,
            status: "validation-error",
            retryable: false,
            message: "File uploads are not supported on this form.",
          });
        }
        approxBytes += Buffer.byteLength(key, "utf8") + Buffer.byteLength(value, "utf8");
        if (approxBytes > INQUIRY_LIMITS.maxBodyBytes) {
          return jsonError(413, {
            ok: false,
            status: "payload-too-large",
            retryable: false,
            message: "Request body exceeds the maximum allowed size.",
          });
        }
        record[key] = value;
      }
      payload = record;
    } else {
      const rawBuffer = await request.arrayBuffer();
      if (rawBuffer.byteLength > INQUIRY_LIMITS.maxBodyBytes) {
        return jsonError(413, {
          ok: false,
          status: "payload-too-large",
          retryable: false,
          message: "Request body exceeds the maximum allowed size.",
        });
      }

      const rawText = new TextDecoder("utf-8").decode(rawBuffer);

      if (isJson) {
        const parsed: unknown = JSON.parse(rawText || "{}");
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return jsonError(400, {
            ok: false,
            status: "validation-error",
            retryable: false,
            message: "Invalid inquiry payload format.",
          });
        }
        payload = parsed as Record<string, unknown>;
      } else {
        const params = new URLSearchParams(rawText);
        const record: Record<string, unknown> = {};
        for (const [key, value] of params.entries()) {
          record[key] = value;
        }
        payload = record;
      }
    }
  } catch {
    return jsonError(400, {
      ok: false,
      status: "validation-error",
      retryable: false,
      message: "Unable to parse inquiry submission.",
    });
  }

  const result = await processInquirySubmission(payload);

  if (prefersHtmlRedirect(request, rawContentType)) {
    if (result.body.ok) {
      return buildSafeContactRedirect(
        request,
        "validated",
        result.body.serviceSlug,
      );
    }
    if (result.body.status === "validation-error") {
      return buildSafeContactRedirect(request, "invalid");
    }
    return buildSafeContactRedirect(request, "error");
  }

  return NextResponse.json(result.body, {
    status: result.httpStatus,
    headers: { "Cache-Control": "no-store" },
  });
}
