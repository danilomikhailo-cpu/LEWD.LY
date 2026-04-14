import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const identitiesTable = pgTable("identities", {
  id: text("id").primaryKey(),
  username: text("username").notNull(),
  stageName: text("stage_name").notNull(),
  legalName: text("legal_name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  height: text("height").notNull(),
  measurements: text("measurements").notNull(),
  cupSize: text("cup_size"),
  bodyType: text("body_type").notNull(),
  shortBio: text("short_bio").notNull(),
  aboutMe: text("about_me").notNull(),
  tags: text("tags").array().notNull(),
  linksOnlyfans: text("links_onlyfans").notNull(),
  linksFansly: text("links_fansly").notNull(),
  linksTwitter: text("links_twitter").notNull(),
  linksInstagram: text("links_instagram").notNull(),
  linksLinktree: text("links_linktree").notNull(),
  paymentsCashapp: text("payments_cashapp").notNull(),
  paymentsVenmo: text("payments_venmo").notNull(),
  paymentsPaypal: text("payments_paypal").notNull(),
  paymentsCrypto: text("payments_crypto").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertIdentitySchema = createInsertSchema(identitiesTable).omit({ createdAt: true });
export type InsertIdentity = z.infer<typeof insertIdentitySchema>;
export type IdentityRow = typeof identitiesTable.$inferSelect;
