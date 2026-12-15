import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_lb_fotoband" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'foto',
  	"titel" varchar,
  	"text" varchar,
  	"bild_id" integer,
  	"platzhalter" varchar DEFAULT 'Platzhalter für ein großes Foto',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_fotoband" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'foto',
  	"titel" varchar,
  	"text" varchar,
  	"bild_id" integer,
  	"platzhalter" varchar DEFAULT 'Platzhalter für ein großes Foto',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Zeltlager Syke: da wo man Abenteuer erlebt';
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "handschrift" SET DEFAULT 'Zehn Tage Natur, Abenteuer und Freundschaft für Kinder von 8 bis 14 Jahren.';
  ALTER TABLE "pages_blocks_lb_intro" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Alles, was Eltern wissen müssen.';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick';
  ALTER TABLE "pages_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'Unser Team';
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Zeltlager Syke: da wo man Abenteuer erlebt';
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "handschrift" SET DEFAULT 'Zehn Tage Natur, Abenteuer und Freundschaft für Kinder von 8 bis 14 Jahren.';
  ALTER TABLE "_pages_v_blocks_lb_intro" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Alles, was Eltern wissen müssen.';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick';
  ALTER TABLE "_pages_v_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'Unser Team';
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "infozeile" varchar;
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "mehr_text" varchar;
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "mehr_link" varchar;
  ALTER TABLE "pages_blocks_lb_intro" ADD COLUMN "foto_id" integer;
  ALTER TABLE "pages_blocks_lb_team" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "infozeile" varchar;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "mehr_text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "mehr_link" varchar;
  ALTER TABLE "_pages_v_blocks_lb_intro" ADD COLUMN "foto_id" integer;
  ALTER TABLE "_pages_v_blocks_lb_team" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_blocks_lb_fotoband" ADD CONSTRAINT "pages_blocks_lb_fotoband_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_fotoband" ADD CONSTRAINT "pages_blocks_lb_fotoband_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_fotoband" ADD CONSTRAINT "_pages_v_blocks_lb_fotoband_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_fotoband" ADD CONSTRAINT "_pages_v_blocks_lb_fotoband_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_fotoband_order_idx" ON "pages_blocks_lb_fotoband" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_fotoband_parent_id_idx" ON "pages_blocks_lb_fotoband" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_fotoband_path_idx" ON "pages_blocks_lb_fotoband" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_fotoband_bild_idx" ON "pages_blocks_lb_fotoband" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_fotoband_order_idx" ON "_pages_v_blocks_lb_fotoband" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_fotoband_parent_id_idx" ON "_pages_v_blocks_lb_fotoband" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_fotoband_path_idx" ON "_pages_v_blocks_lb_fotoband" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_fotoband_bild_idx" ON "_pages_v_blocks_lb_fotoband" USING btree ("bild_id");
  ALTER TABLE "pages_blocks_lb_intro" ADD CONSTRAINT "pages_blocks_lb_intro_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_intro" ADD CONSTRAINT "_pages_v_blocks_lb_intro_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_intro_foto_idx" ON "pages_blocks_lb_intro" USING btree ("foto_id");
  CREATE INDEX "_pages_v_blocks_lb_intro_foto_idx" ON "_pages_v_blocks_lb_intro" USING btree ("foto_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_lb_fotoband" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_fotoband" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_lb_fotoband" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_fotoband" CASCADE;
  ALTER TABLE "pages_blocks_lb_intro" DROP CONSTRAINT "pages_blocks_lb_intro_foto_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_lb_intro" DROP CONSTRAINT "_pages_v_blocks_lb_intro_foto_id_media_id_fk";
  
  DROP INDEX "pages_blocks_lb_intro_foto_idx";
  DROP INDEX "_pages_v_blocks_lb_intro_foto_idx";
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Unser Zeltlager im Überblick';
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "handschrift" SET DEFAULT 'zehn Tage Natur, Abenteuer und Freundschaft';
  ALTER TABLE "pages_blocks_lb_intro" ALTER COLUMN "handschrift" SET DEFAULT 'Dein Sommer beginnt im Zelt.';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Das Zeltlager 2027';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:';
  ALTER TABLE "pages_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'das Herzstück vom Lager';
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Unser Zeltlager im Überblick';
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "handschrift" SET DEFAULT 'zehn Tage Natur, Abenteuer und Freundschaft';
  ALTER TABLE "_pages_v_blocks_lb_intro" ALTER COLUMN "handschrift" SET DEFAULT 'Dein Sommer beginnt im Zelt.';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Das Zeltlager 2027';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:';
  ALTER TABLE "_pages_v_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'das Herzstück vom Lager';
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "infozeile";
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "mehr_text";
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "mehr_link";
  ALTER TABLE "pages_blocks_lb_intro" DROP COLUMN "foto_id";
  ALTER TABLE "pages_blocks_lb_team" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "infozeile";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "mehr_text";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "mehr_link";
  ALTER TABLE "_pages_v_blocks_lb_intro" DROP COLUMN "foto_id";
  ALTER TABLE "_pages_v_blocks_lb_team" DROP COLUMN "text";`)
}
