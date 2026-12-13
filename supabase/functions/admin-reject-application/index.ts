
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import {
  verifyFirebaseToken,
  getFirestoreAccessToken,
} from "../_shared/firebase.ts";

const projectId = Deno.env.get("FIREBASE_PROJECT_ID");
const adminUid = Deno.env.get("ADMIN_UID");

const allowedOrigins = new Set([
  "http://localhost:5173",
]);

const appUrl = Deno.env.get("APP_URL");

if (appUrl) {
  allowedOrigins.add(new URL(appUrl).origin);
}

const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Vary": "Origin",
};

function getCorsHeaders(req: Request) {
  const headers = new Headers(corsHeaders);
  const origin = req.headers.get("Origin");

  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }

  return headers;
}

export default {
  fetch: withSupabase(
    { auth: ["publishable"] },
    async (req, _ctx) => {

      if (req.method === "OPTIONS") {
        return new Response("ok", {
          headers: getCorsHeaders(req),
        });
      }

      if (req.method !== "POST") {
        return Response.json(
          { error: "Method not allowed" },
          { status: 405, headers: getCorsHeaders(req) },
        );
      }

      if (!projectId || !adminUid) {
        return Response.json(
          { error: "Server configuration is incomplete" },
          { status: 500, headers: getCorsHeaders(req) },
        );
      }

      try {

        const {
          firebaseIdToken,
          applicationId,
          reason,
        } = await req.json();

        if (
          typeof firebaseIdToken !== "string" ||
          !firebaseIdToken.trim() ||
          typeof applicationId !== "string" ||
          !applicationId.trim() ||
          typeof reason !== "string" ||
          !reason.trim()
        ) {
          return Response.json(
            {
              error:
                "Firebase token, application ID and rejection reason are required",
            },
            { status: 400, headers: getCorsHeaders(req) },
          );
        }

        const rejectionReason = reason.trim();

        if (
          rejectionReason.length < 10 ||
          rejectionReason.length > 500
        ) {
          return Response.json(
            {
              error:
                "Rejection reason must be between 10 and 500 characters",
            },
            { status: 400, headers: getCorsHeaders(req) },
          );
        }

        const payload = await verifyFirebaseToken(firebaseIdToken);

        if (
          !payload.sub ||
          typeof payload.sub !== "string"
        ) {
          return Response.json(
            { error: "Invalid Firebase user" },
            { status: 401, headers: getCorsHeaders(req) },
          );
        }

        if (payload.sub !== adminUid) {
          return Response.json(
            { error: "Unauthorized administrator" },
            { status: 403, headers: getCorsHeaders(req) },
          );
        }

        const accessToken = await getFirestoreAccessToken();

        if (!accessToken) {
          return Response.json(
            { error: "Firestore access token unavailable" },
            { status: 500, headers: getCorsHeaders(req) },
          );
        }

        const firestoreBase =
          `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;

        const applicationResponse = await fetch(
          `${firestoreBase}/applicants/${encodeURIComponent(applicationId)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        );

        if (applicationResponse.status === 404) {
          return Response.json(
            { error: "Application not found" },
            { status: 404, headers: getCorsHeaders(req) },
          );
        }

        if (!applicationResponse.ok) {
          return Response.json(
            { error: "Failed to fetch application" },
            { status: 500, headers: getCorsHeaders(req) },
          );
        }

        const application = await applicationResponse.json();

        const applicantId =
          application.fields?.applicantId?.stringValue;

        const currentStatus =
          application.fields?.status?.stringValue;

        if (!applicantId) {
          return Response.json(
            { error: "Application applicant ID is missing" },
            { status: 400, headers: getCorsHeaders(req) },
          );
        }

        const allowedStatuses = [
          "pending",
          "under_review",
          "needs_information",
        ];

        if (!allowedStatuses.includes(currentStatus)) {
          return Response.json(
            {
              error:
                "Application cannot be rejected in its current status",
            },
            { status: 409, headers: getCorsHeaders(req) },
          );
        }

        const commitResponse = await fetch(
          `${firestoreBase}:commit`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              writes: [
                {
                  update: {
                    name: application.name,
                    fields: {
                      status: {
                        stringValue: "rejected",
                      },
                      rejectionReason: {
                        stringValue: rejectionReason,
                      },
                      rejectedBy: {
                        stringValue: payload.sub,
                      },
                      rejectedAt: {
                        timestampValue: new Date().toISOString(),
                      },
                    },
                  },
                  updateMask: {
                    fieldPaths: [
                      "status",
                      "rejectionReason",
                      "rejectedBy",
                      "rejectedAt",
                    ],
                  },
                  currentDocument: {
                    updateTime: application.updateTime,
                  },
                },
              ],
            }),
          },
        );

        if (!commitResponse.ok) {
          const errorDetails = await commitResponse.text();

          console.error("Firestore commit failed:", errorDetails);

          if (
            commitResponse.status === 409 ||
            commitResponse.status === 400
          ) {
            return Response.json(
              {
                error:
                  "Application changed. Refresh and try again.",
              },
              { status: 409, headers: getCorsHeaders(req) },
            );
          }

          throw new Error("Could not reject application");
        }

        return Response.json(
          {
            success: true,
            message: "Application rejected successfully",
            applicantId,
            applicationId,
          },
          {
            status: 200,
            headers: getCorsHeaders(req),
          },
        );

      } catch (error) {
        console.error("Reject application error:", error);

        return Response.json(
          { error: "Internal server error" },
          { status: 500, headers: getCorsHeaders(req) },
        );
      }
    },
  ),
};
