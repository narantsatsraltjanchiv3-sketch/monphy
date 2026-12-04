/**
 * Load MonPhy content into DynamoDB (and images into S3 on AWS).
 *
 *   npm run seed:local                      → DynamoDB Local, placeholder images kept inline
 *   IMAGES_BUCKET=… IMAGES_TABLE=… FORMULAS_TABLE=… npm run seed:aws
 *                                           → real AWS (uses your AWS CLI profile)
 *
 * The content comes from the frontend seed files, so there is one source of truth.
 */
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  BatchWriteCommand,
  DynamoDBDocumentClient,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { IMAGES, TOPICS } from "../../frontend/src/content/images";
import { FORMULA_TOPICS, FORMULAS } from "../../frontend/src/content/formulas";
import { env } from "../src/lib/env";

const target = process.argv.includes("--target")
  ? process.argv[process.argv.indexOf("--target") + 1]
  : "local";
if (target !== "local" && target !== "aws")
  throw new Error("--target must be local or aws");
const local = target === "local";
const bucket = (process.env.IMAGES_BUCKET ?? "").trim();
if (!local && !bucket)
  throw new Error("Set IMAGES_BUCKET (see the stack outputs) for --target aws");

const ddb = DynamoDBDocumentClient.from(
  local
    ? new DynamoDBClient({
        endpoint: env.dynamoEndpoint || "http://localhost:8000",
        region: "local",
        credentials: { accessKeyId: "local", secretAccessKey: "local" },
      })
    : new DynamoDBClient({}),
  { marshallOptions: { removeUndefinedValues: true } },
);
const s3 = local ? null : new S3Client({});

async function writeAll(table: string, items: Record<string, unknown>[]) {
  for (let i = 0; i < items.length; i += 25) {
    let batch = {
      [table]: items.slice(i, i + 25).map((Item) => ({ PutRequest: { Item } })),
    };
    for (let attempt = 0; attempt < 5 && Object.keys(batch).length; attempt++) {
      const out = await ddb.send(
        new BatchWriteCommand({ RequestItems: batch }),
      );
      batch = (out.UnprocessedItems ?? {}) as typeof batch;
      if (Object.keys(batch).length)
        await new Promise((r) => setTimeout(r, 200 * 2 ** attempt));
    }
  }
  console.log(`✓ ${items.length} items → ${table}`);
}

/** Delete rows that are no longer in the content (e.g. a removed topic), so the table matches exactly. */
async function removeStale(
  table: string,
  keys: [string, string],
  items: Record<string, unknown>[],
) {
  const keep = new Set(items.map((i) => `${i[keys[0]]}|${i[keys[1]]}`));
  const stale: Record<string, unknown>[] = [];
  let start: Record<string, unknown> | undefined;
  do {
    const out = await ddb.send(
      new ScanCommand({
        TableName: table,
        ProjectionExpression: "#a, #b",
        ExpressionAttributeNames: { "#a": keys[0], "#b": keys[1] },
        ExclusiveStartKey: start,
      }),
    );
    for (const k of out.Items ?? [])
      if (!keep.has(`${k[keys[0]]}|${k[keys[1]]}`)) stale.push(k);
    start = out.LastEvaluatedKey;
  } while (start);
  for (let i = 0; i < stale.length; i += 25) {
    await ddb.send(
      new BatchWriteCommand({
        RequestItems: {
          [table]: stale
            .slice(i, i + 25)
            .map((Key) => ({ DeleteRequest: { Key } })),
        },
      }),
    );
  }
  if (stale.length)
    console.log(`✓ removed ${stale.length} old items from ${table}`);
}

// ----- images -----
const imageRows: Record<string, unknown>[] = TOPICS.map((t, order) => ({
  grade: t.grade,
  sk: `TOPIC#${t.id}`,
  name: t.name,
  order,
}));
let uploaded = 0;
for (const [order, img] of IMAGES.entries()) {
  const row: Record<string, unknown> = {
    grade: img.grade,
    sk: `IMAGE#${img.id}`,
    topicId: img.topicId,
    title: img.title,
    description: img.description,
    width: img.width,
    height: img.height,
    tags: img.tags,
    order,
  };
  if (local) row.src = img.src;
  else if (img.src.startsWith("/images/")) {
    // Real image file from frontend/public/images → S3
    const file = fileURLToPath(
      new URL(`../../frontend/public${img.src}`, import.meta.url),
    );
    const key = img.src.slice(1);
    await s3!.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: await readFile(file),
        ContentType: "image/webp",
        CacheControl: "public, max-age=604800",
      }),
    );
    row.key = key;
    uploaded++;
  } else {
    // Generated placeholder SVG → S3. Replace later with the real <id>.webp (see docs/adding-images.md).
    const svg = decodeURIComponent(img.src.slice(img.src.indexOf(",") + 1));
    const key = `images/${img.id}.svg`;
    await s3!.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: svg,
        ContentType: "image/svg+xml",
        CacheControl: "public, max-age=86400",
      }),
    );
    row.key = key;
    uploaded++;
  }
  imageRows.push(row);
}
await writeAll(env.imagesTable, imageRows);
await removeStale(env.imagesTable, ["grade", "sk"], imageRows);
if (!local) console.log(`✓ ${uploaded} images → s3://${bucket}/images/`);

// ----- formulas -----
const formulaRows: Record<string, unknown>[] = [
  ...FORMULA_TOPICS.map((t, order) => ({
    topicId: t.id,
    sk: "#TOPIC",
    name: t.name,
    icon: t.icon,
    description: t.description,
    order,
  })),
  ...FORMULAS.map((f, order) => ({
    topicId: f.topicId,
    sk: `F#${f.id}`,
    name: f.name,
    latex: f.latex,
    latexEn: f.latexEn,
    variables: f.variables,
    usage: f.usage,
    example: f.example,
    grades: f.grades,
    order,
  })),
];
await writeAll(env.formulasTable, formulaRows);
await removeStale(env.formulasTable, ["topicId", "sk"], formulaRows);
console.log("Done.");
