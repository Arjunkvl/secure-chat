import crypto from "crypto";

export default function genSha(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
