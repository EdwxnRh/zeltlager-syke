import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "lager_leitung" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"foto_id" integer
  );
  
  ALTER TABLE "lager" ADD COLUMN "team" varchar;
  ALTER TABLE "lager" ADD COLUMN "finanzhilfe" varchar;
  ALTER TABLE "lager" ADD COLUMN "zeltplatz" varchar;
  ALTER TABLE "lager" ADD COLUMN "zeltplatz_vorjahr" varchar;
  ALTER TABLE "lager" ADD COLUMN "postadresse" varchar;
  ALTER TABLE "lager" ADD COLUMN "abfahrtszeit" varchar;
  ALTER TABLE "lager" ADD COLUMN "rueckkehrzeit" varchar;
  ALTER TABLE "lager" ADD COLUMN "anmeldestart" timestamp(3) with time zone;
  ALTER TABLE "lager" ADD COLUMN "anmeldeschluss" timestamp(3) with time zone;
  ALTER TABLE "lager" ADD COLUMN "absage_tage" numeric DEFAULT 14;
  ALTER TABLE "lager" ADD COLUMN "beitragshinweis" varchar;
  ALTER TABLE "lager" ADD COLUMN "lagershop_preis" varchar;
  ALTER TABLE "lager_leitung" ADD CONSTRAINT "lager_leitung_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lager_leitung" ADD CONSTRAINT "lager_leitung_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."lager"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "lager_leitung_order_idx" ON "lager_leitung" USING btree ("_order");
  CREATE INDEX "lager_leitung_parent_id_idx" ON "lager_leitung" USING btree ("_parent_id");
  CREATE INDEX "lager_leitung_foto_idx" ON "lager_leitung" USING btree ("foto_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "lager_leitung" CASCADE;
  ALTER TABLE "lager" DROP COLUMN "team";
  ALTER TABLE "lager" DROP COLUMN "finanzhilfe";
  ALTER TABLE "lager" DROP COLUMN "zeltplatz";
  ALTER TABLE "lager" DROP COLUMN "zeltplatz_vorjahr";
  ALTER TABLE "lager" DROP COLUMN "postadresse";
  ALTER TABLE "lager" DROP COLUMN "abfahrtszeit";
  ALTER TABLE "lager" DROP COLUMN "rueckkehrzeit";
  ALTER TABLE "lager" DROP COLUMN "anmeldestart";
  ALTER TABLE "lager" DROP COLUMN "anmeldeschluss";
  ALTER TABLE "lager" DROP COLUMN "absage_tage";
  ALTER TABLE "lager" DROP COLUMN "beitragshinweis";
  ALTER TABLE "lager" DROP COLUMN "lagershop_preis";`)
}
