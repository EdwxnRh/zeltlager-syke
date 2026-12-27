import { existsSync } from 'fs'
import path from 'path'

import { getServerSideURL } from '@/utilities/getURL'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Einmalig: Beim ersten Einspielen kam nur ein Bild im Speicher an. Fehlende Dateien nachreichen,
  // ohne Texte oder Seiten anzufassen. Vom Team ersetzte Bilder heißen anders und bleiben unberührt.
  // Muss vor den Tabellenänderungen laufen: Die sperren „media“, und die Live-Seite könnte nicht mehr antworten.
  const { rows } = await db.execute(sql`SELECT "id", "filename" FROM "media" WHERE "filename" LIKE 'lagerszene-%'`)
  for (const { id, filename } of rows as { id: number; filename: string }[]) {
    const filePath = path.join(process.cwd(), 'src/endpoints/seed/bilder', filename)
    const status = await fetch(new URL(`/api/media/file/${filename}`, getServerSideURL()), {
      cache: 'no-store',
      signal: AbortSignal.timeout(20_000),
    }).then(
      (r) => r.status,
      () => 0,
    )
    if (status !== 404 || !existsSync(filePath)) continue
    payload.logger.info(`Bild nachgereicht: ${filename}`)
    await payload.update({
      collection: 'media',
      id,
      data: {},
      filePath,
      overwriteExistingFiles: true,
      req,
      context: { disableRevalidate: true },
    })
  }

  await db.execute(sql`
   ALTER TABLE "pages_blocks_lb_leute_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_plan_orte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_plan" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_plan" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_lb_leute_leute" CASCADE;
  DROP TABLE "pages_blocks_lb_plan_orte" CASCADE;
  DROP TABLE "pages_blocks_lb_plan" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_leute_leute" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_plan_orte" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_plan" CASCADE;
  ALTER TABLE "lager_leitung" DROP CONSTRAINT "lager_leitung_foto_id_media_id_fk";
  
  DROP INDEX "lager_leitung_foto_idx";
  ALTER TABLE "lager" ADD COLUMN "leitung_foto_id" integer;
  ALTER TABLE "lager" ADD CONSTRAINT "lager_leitung_foto_id_media_id_fk" FOREIGN KEY ("leitung_foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "lager_leitung_foto_idx" ON "lager" USING btree ("leitung_foto_id");
  ALTER TABLE "lager_leitung" DROP COLUMN "foto_id";
  DELETE FROM "media" WHERE "filename" = 'lagerszene-g-plan.webp';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_lb_leute_leute" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"foto_id" integer
  );
  
  CREATE TABLE "pages_blocks_lb_plan_orte" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"x" numeric,
  	"y" numeric,
  	"text" varchar,
  	"bild_id" integer
  );
  
  CREATE TABLE "pages_blocks_lb_plan" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"bild_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_leute_leute" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"foto_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_plan_orte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"x" numeric,
  	"y" numeric,
  	"text" varchar,
  	"bild_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_plan" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"bild_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "lager" DROP CONSTRAINT "lager_leitung_foto_id_media_id_fk";
  
  DROP INDEX "lager_leitung_foto_idx";
  ALTER TABLE "lager_leitung" ADD COLUMN "foto_id" integer;
  ALTER TABLE "pages_blocks_lb_leute_leute" ADD CONSTRAINT "pages_blocks_lb_leute_leute_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_leute_leute" ADD CONSTRAINT "pages_blocks_lb_leute_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_leute"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan_orte" ADD CONSTRAINT "pages_blocks_lb_plan_orte_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan_orte" ADD CONSTRAINT "pages_blocks_lb_plan_orte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan" ADD CONSTRAINT "pages_blocks_lb_plan_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan" ADD CONSTRAINT "pages_blocks_lb_plan_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" ADD CONSTRAINT "_pages_v_blocks_lb_leute_leute_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" ADD CONSTRAINT "_pages_v_blocks_lb_leute_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_leute"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" ADD CONSTRAINT "_pages_v_blocks_lb_plan_orte_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" ADD CONSTRAINT "_pages_v_blocks_lb_plan_orte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan" ADD CONSTRAINT "_pages_v_blocks_lb_plan_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan" ADD CONSTRAINT "_pages_v_blocks_lb_plan_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_leute_leute_order_idx" ON "pages_blocks_lb_leute_leute" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_leute_leute_parent_id_idx" ON "pages_blocks_lb_leute_leute" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_leute_leute_foto_idx" ON "pages_blocks_lb_leute_leute" USING btree ("foto_id");
  CREATE INDEX "pages_blocks_lb_plan_orte_order_idx" ON "pages_blocks_lb_plan_orte" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_plan_orte_parent_id_idx" ON "pages_blocks_lb_plan_orte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_plan_orte_bild_idx" ON "pages_blocks_lb_plan_orte" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_plan_order_idx" ON "pages_blocks_lb_plan" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_plan_parent_id_idx" ON "pages_blocks_lb_plan" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_plan_path_idx" ON "pages_blocks_lb_plan" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_plan_bild_idx" ON "pages_blocks_lb_plan" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_order_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_parent_id_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_foto_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("foto_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_order_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_parent_id_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_bild_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_order_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_plan_parent_id_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_path_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_plan_bild_idx" ON "_pages_v_blocks_lb_plan" USING btree ("bild_id");
  ALTER TABLE "lager_leitung" ADD CONSTRAINT "lager_leitung_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "lager_leitung_foto_idx" ON "lager_leitung" USING btree ("foto_id");
  ALTER TABLE "lager" DROP COLUMN "leitung_foto_id";`)
}
