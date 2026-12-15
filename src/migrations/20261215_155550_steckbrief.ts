import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_lb_steckbrief_zeilen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_steckbrief" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'steckbrief',
  	"titel" varchar DEFAULT 'Steckbrief.',
  	"text" varchar DEFAULT 'Das Zeltlager Syke in zehn Zeilen.',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_steckbrief_zeilen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_steckbrief" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'steckbrief',
  	"titel" varchar DEFAULT 'Steckbrief.',
  	"text" varchar DEFAULT 'Das Zeltlager Syke in zehn Zeilen.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Das Wichtigste.';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick.';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "blick_button_text" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_team" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_packliste" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_fotos" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_faq" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_aufruf" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_kontakt" ALTER COLUMN "titel" SET DEFAULT 'Kontakt.';
  ALTER TABLE "pages_blocks_lb_kontakt" ALTER COLUMN "kalender_anzeigen" SET DEFAULT false;
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Das Wichtigste.';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick.';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "blick_button_text" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_team" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_packliste" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_fotos" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_faq" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_aufruf" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "handschrift" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_kontakt" ALTER COLUMN "titel" SET DEFAULT 'Kontakt.';
  ALTER TABLE "_pages_v_blocks_lb_kontakt" ALTER COLUMN "kalender_anzeigen" SET DEFAULT false;
  ALTER TABLE "header" ALTER COLUMN "untertitel" DROP DEFAULT;
  ALTER TABLE "header" ALTER COLUMN "kontakt_text" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_info_reiter" ADD COLUMN "zusatz_label" varchar;
  ALTER TABLE "pages_blocks_lb_info_reiter" ADD COLUMN "zusatz_titel" varchar;
  ALTER TABLE "pages_blocks_lb_info_reiter" ADD COLUMN "zusatz_text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ADD COLUMN "zusatz_label" varchar;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ADD COLUMN "zusatz_titel" varchar;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ADD COLUMN "zusatz_text" varchar;
  ALTER TABLE "pages_blocks_lb_steckbrief_zeilen" ADD CONSTRAINT "pages_blocks_lb_steckbrief_zeilen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_steckbrief"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_steckbrief" ADD CONSTRAINT "pages_blocks_lb_steckbrief_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_steckbrief_zeilen" ADD CONSTRAINT "_pages_v_blocks_lb_steckbrief_zeilen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_steckbrief"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_steckbrief" ADD CONSTRAINT "_pages_v_blocks_lb_steckbrief_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_steckbrief_zeilen_order_idx" ON "pages_blocks_lb_steckbrief_zeilen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_steckbrief_zeilen_parent_id_idx" ON "pages_blocks_lb_steckbrief_zeilen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_steckbrief_order_idx" ON "pages_blocks_lb_steckbrief" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_steckbrief_parent_id_idx" ON "pages_blocks_lb_steckbrief" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_steckbrief_path_idx" ON "pages_blocks_lb_steckbrief" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_steckbrief_zeilen_order_idx" ON "_pages_v_blocks_lb_steckbrief_zeilen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_steckbrief_zeilen_parent_id_idx" ON "_pages_v_blocks_lb_steckbrief_zeilen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_steckbrief_order_idx" ON "_pages_v_blocks_lb_steckbrief" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_steckbrief_parent_id_idx" ON "_pages_v_blocks_lb_steckbrief" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_steckbrief_path_idx" ON "_pages_v_blocks_lb_steckbrief" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_lb_steckbrief_zeilen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_steckbrief" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_steckbrief_zeilen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_steckbrief" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_lb_steckbrief_zeilen" CASCADE;
  DROP TABLE "pages_blocks_lb_steckbrief" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_steckbrief_zeilen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_steckbrief" CASCADE;
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Alles, was Eltern wissen müssen.';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick';
  ALTER TABLE "pages_blocks_lb_info" ALTER COLUMN "blick_button_text" SET DEFAULT 'Alle Fragen und Antworten';
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "handschrift" SET DEFAULT 'zum Eintragen in den Familienkalender';
  ALTER TABLE "pages_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'Unser Team';
  ALTER TABLE "pages_blocks_lb_packliste" ALTER COLUMN "handschrift" SET DEFAULT 'Für dich zum Abhaken';
  ALTER TABLE "pages_blocks_lb_fotos" ALTER COLUMN "handschrift" SET DEFAULT 'so war es letzten Sommer';
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "handschrift" SET DEFAULT 'frisch vom Zeltplatz';
  ALTER TABLE "pages_blocks_lb_faq" ALTER COLUMN "handschrift" SET DEFAULT 'noch Fragen? Schreib uns!';
  ALTER TABLE "pages_blocks_lb_aufruf" ALTER COLUMN "handschrift" SET DEFAULT 'die Zelte warten schon';
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "handschrift" SET DEFAULT 'einmal ausdrucken, bitte';
  ALTER TABLE "pages_blocks_lb_kontakt" ALTER COLUMN "titel" SET DEFAULT 'Sprechen Sie uns an';
  ALTER TABLE "pages_blocks_lb_kontakt" ALTER COLUMN "kalender_anzeigen" SET DEFAULT true;
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "titel" SET DEFAULT 'Alles, was Eltern wissen müssen.';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "untertitel" SET DEFAULT 'Auf einen Blick';
  ALTER TABLE "_pages_v_blocks_lb_info" ALTER COLUMN "blick_button_text" SET DEFAULT 'Alle Fragen und Antworten';
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "handschrift" SET DEFAULT 'zum Eintragen in den Familienkalender';
  ALTER TABLE "_pages_v_blocks_lb_team" ALTER COLUMN "handschrift" SET DEFAULT 'Unser Team';
  ALTER TABLE "_pages_v_blocks_lb_packliste" ALTER COLUMN "handschrift" SET DEFAULT 'Für dich zum Abhaken';
  ALTER TABLE "_pages_v_blocks_lb_fotos" ALTER COLUMN "handschrift" SET DEFAULT 'so war es letzten Sommer';
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "handschrift" SET DEFAULT 'frisch vom Zeltplatz';
  ALTER TABLE "_pages_v_blocks_lb_faq" ALTER COLUMN "handschrift" SET DEFAULT 'noch Fragen? Schreib uns!';
  ALTER TABLE "_pages_v_blocks_lb_aufruf" ALTER COLUMN "handschrift" SET DEFAULT 'die Zelte warten schon';
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "handschrift" SET DEFAULT 'einmal ausdrucken, bitte';
  ALTER TABLE "_pages_v_blocks_lb_kontakt" ALTER COLUMN "titel" SET DEFAULT 'Sprechen Sie uns an';
  ALTER TABLE "_pages_v_blocks_lb_kontakt" ALTER COLUMN "kalender_anzeigen" SET DEFAULT true;
  ALTER TABLE "header" ALTER COLUMN "untertitel" SET DEFAULT 'seit über zwanzig Sommern';
  ALTER TABLE "header" ALTER COLUMN "kontakt_text" SET DEFAULT 'Kontakt';
  ALTER TABLE "pages_blocks_lb_info_reiter" DROP COLUMN "zusatz_label";
  ALTER TABLE "pages_blocks_lb_info_reiter" DROP COLUMN "zusatz_titel";
  ALTER TABLE "pages_blocks_lb_info_reiter" DROP COLUMN "zusatz_text";
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" DROP COLUMN "zusatz_label";
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" DROP COLUMN "zusatz_titel";
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" DROP COLUMN "zusatz_text";`)
}
