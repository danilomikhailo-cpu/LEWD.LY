import { Router, type IRouter } from "express";
import { randomUUID } from "crypto";
import { eq, desc } from "drizzle-orm";
import { db, identitiesTable } from "@workspace/db";
import {
  CreateIdentityBody,
  GetIdentityParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function rowToResponse(row: typeof identitiesTable.$inferSelect) {
  return {
    id: row.id,
    username: row.username,
    stageName: row.stageName,
    legalName: row.legalName,
    age: row.age,
    gender: row.gender,
    height: row.height,
    measurements: row.measurements,
    cupSize: row.cupSize ?? null,
    bodyType: row.bodyType,
    shortBio: row.shortBio,
    aboutMe: row.aboutMe,
    tags: row.tags,
    links: {
      onlyfans: row.linksOnlyfans,
      fansly: row.linksFansly,
      twitter: row.linksTwitter,
      instagram: row.linksInstagram,
      linktree: row.linksLinktree,
    },
    payments: {
      cashapp: row.paymentsCashapp,
      venmo: row.paymentsVenmo,
      paypal: row.paymentsPaypal,
      crypto: row.paymentsCrypto,
    },
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/identities", async (req, res): Promise<void> => {
  req.log.info("Listing identities");
  const rows = await db
    .select()
    .from(identitiesTable)
    .orderBy(desc(identitiesTable.createdAt))
    .limit(20);
  res.json(rows.map(rowToResponse));
});

router.post("/identities", async (req, res): Promise<void> => {
  const parsed = CreateIdentityBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid identity body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const d = parsed.data;
  const id = randomUUID().replace(/-/g, "").slice(0, 12);

  const [row] = await db
    .insert(identitiesTable)
    .values({
      id,
      username: d.username,
      stageName: d.stageName,
      legalName: d.legalName,
      age: d.age,
      gender: d.gender,
      height: d.height,
      measurements: d.measurements,
      cupSize: d.cupSize ?? null,
      bodyType: d.bodyType,
      shortBio: d.shortBio,
      aboutMe: d.aboutMe,
      tags: d.tags,
      linksOnlyfans: d.links.onlyfans,
      linksFansly: d.links.fansly,
      linksTwitter: d.links.twitter,
      linksInstagram: d.links.instagram,
      linksLinktree: d.links.linktree,
      paymentsCashapp: d.payments.cashapp,
      paymentsVenmo: d.payments.venmo,
      paymentsPaypal: d.payments.paypal,
      paymentsCrypto: d.payments.crypto,
    })
    .returning();

  req.log.info({ id }, "Identity saved");
  res.status(201).json(rowToResponse(row));
});

router.get("/identities/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetIdentityParams.safeParse({ id: raw });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select()
    .from(identitiesTable)
    .where(eq(identitiesTable.id, params.data.id));

  if (!row) {
    res.status(404).json({ error: "Identity not found" });
    return;
  }

  res.json(rowToResponse(row));
});

export default router;
