import { SignatureV4 } from "@aws-sdk/signature-v4";
import { Sha256 } from "@aws-crypto/sha256-browser";
import { HttpRequest } from "@aws-sdk/protocol-http";
import { formatUrl } from "@aws-sdk/util-format-url";

const signer = new SignatureV4({
  service: "execute-api",
  region: "ap-southeast-1",
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY,
  },
  sha256: Sha256,
});

const toQuery = (searchParams) => {
  const q = {};
  for (const [k, v] of searchParams) {
    if (q[k] === undefined) q[k] = v;
    else if (Array.isArray(q[k])) q[k].push(v);
    else q[k] = [q[k], v];
  }
  return q;
};

export async function presignUrl(rawUrl, ttl = 3600) {
  const u = new URL(rawUrl);
  const req = new HttpRequest({
    protocol: u.protocol.replace(":", ""),
    hostname: u.hostname,
    path: u.pathname || "/",
    query: toQuery(u.searchParams),
    method: "GET",
    headers: { host: u.hostname },
  });

  const signed = await signer.presign(req, { expiresIn: ttl });
  return formatUrl(signed);
}
