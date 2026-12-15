import "server-only";

import { put } from "@vercel/blob";
import { createHash } from "node:crypto";

export type PilotSignupSource = "homepage" | "join" | "website";

type SavePilotSignupInput = {
  email: string;
  source: PilotSignupSource;
};

export async function savePilotSignup({ email, source }: SavePilotSignupInput) {
  const id = createHash("sha256").update(email).digest("hex");
  const record = {
    schemaVersion: 1,
    email,
    source,
    submittedAt: new Date().toISOString(),
  };

  await put(`pilot-signups/${id}.json`, JSON.stringify(record), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}
