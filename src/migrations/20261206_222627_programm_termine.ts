import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_lb_karten_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam', 'doc', 'heart', 'shield', 'star', 'wave', 'boot', 'mail', 'pill', 'music', 'bag', 'drop', 'tel');
  CREATE TYPE "public"."enum_pages_blocks_lb_karten_darstellung" AS ENUM('karten', 'aufkleber', 'tipps');
  CREATE TYPE "public"."enum_pages_blocks_lb_karten_hintergrund" AS ENUM('weiss', 'mist');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam', 'doc', 'heart', 'shield', 'star', 'wave', 'boot', 'mail', 'pill', 'music', 'bag', 'drop', 'tel');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_darstellung" AS ENUM('karten', 'aufkleber', 'tipps');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_hintergrund" AS ENUM('weiss', 'mist');
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum_pages_blocks_lb_team_karten_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" ADD VALUE 'tel';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'doc';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'heart';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'shield';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'star';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'wave';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'boot';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'mail';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'pill';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'music';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'bag';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'drop';
  ALTER TYPE "public"."enum_lager_auf_einen_blick_icon" ADD VALUE 'tel';
  CREATE TABLE "pages_blocks_lb_countdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"vorher" varchar DEFAULT 'Noch',
  	"nachher" varchar DEFAULT 'bis zur Abfahrt ins Zeltlager!',
  	"waehrend" varchar DEFAULT 'Das Zeltlager läuft gerade! Viele Grüße vom Zeltplatz.',
  	"danach" varchar DEFAULT 'Das war ein toller Sommer! Der nächste Termin folgt bald.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_termine_termine" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"datum" timestamp(3) with time zone,
  	"uhrzeit" varchar,
  	"ohne_datum" varchar,
  	"titel" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_termine" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'termine',
  	"handschrift" varchar DEFAULT 'zum Eintragen in den Familienkalender',
  	"titel" varchar DEFAULT 'Wichtige Termine',
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_karten_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_lb_karten_karten_icon" DEFAULT 'compass',
  	"titel" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'infos',
  	"handschrift" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"darstellung" "enum_pages_blocks_lb_karten_darstellung" DEFAULT 'karten',
  	"hintergrund" "enum_pages_blocks_lb_karten_hintergrund" DEFAULT 'weiss',
  	"button_text" varchar,
  	"button_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_aufruf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"handschrift" varchar DEFAULT 'die Zelte warten schon',
  	"titel" varchar DEFAULT 'Bist du diesen Sommer dabei?',
  	"text" varchar,
  	"button_text" varchar DEFAULT 'Kind anmelden',
  	"zweiter_text" varchar DEFAULT 'Fragen? Schreib uns',
  	"zweiter_link" varchar DEFAULT '#kontakt',
  	"hinweis_ohne_link" varchar DEFAULT 'Anmeldung öffnet bald',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_downloads_dokumente" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"datei_id" integer,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'dokumente',
  	"handschrift" varchar DEFAULT 'einmal ausdrucken, bitte',
  	"titel" varchar DEFAULT 'Dokumente zum Herunterladen',
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_countdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"vorher" varchar DEFAULT 'Noch',
  	"nachher" varchar DEFAULT 'bis zur Abfahrt ins Zeltlager!',
  	"waehrend" varchar DEFAULT 'Das Zeltlager läuft gerade! Viele Grüße vom Zeltplatz.',
  	"danach" varchar DEFAULT 'Das war ein toller Sommer! Der nächste Termin folgt bald.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_termine_termine" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"datum" timestamp(3) with time zone,
  	"uhrzeit" varchar,
  	"ohne_datum" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_termine" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'termine',
  	"handschrift" varchar DEFAULT 'zum Eintragen in den Familienkalender',
  	"titel" varchar DEFAULT 'Wichtige Termine',
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_karten_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_lb_karten_karten_icon" DEFAULT 'compass',
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'infos',
  	"handschrift" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"darstellung" "enum__pages_v_blocks_lb_karten_darstellung" DEFAULT 'karten',
  	"hintergrund" "enum__pages_v_blocks_lb_karten_hintergrund" DEFAULT 'weiss',
  	"button_text" varchar,
  	"button_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_aufruf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"handschrift" varchar DEFAULT 'die Zelte warten schon',
  	"titel" varchar DEFAULT 'Bist du diesen Sommer dabei?',
  	"text" varchar,
  	"button_text" varchar DEFAULT 'Kind anmelden',
  	"zweiter_text" varchar DEFAULT 'Fragen? Schreib uns',
  	"zweiter_link" varchar DEFAULT '#kontakt',
  	"hinweis_ohne_link" varchar DEFAULT 'Anmeldung öffnet bald',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_downloads_dokumente" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"datei_id" integer,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'dokumente',
  	"handschrift" varchar DEFAULT 'einmal ausdrucken, bitte',
  	"titel" varchar DEFAULT 'Dokumente zum Herunterladen',
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_lb_faq_fragen" ADD COLUMN "thema" varchar;
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" ADD COLUMN "thema" varchar;
  ALTER TABLE "pages_blocks_lb_countdown" ADD CONSTRAINT "pages_blocks_lb_countdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_termine_termine" ADD CONSTRAINT "pages_blocks_lb_termine_termine_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_termine"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_termine" ADD CONSTRAINT "pages_blocks_lb_termine_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_karten_karten" ADD CONSTRAINT "pages_blocks_lb_karten_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_karten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_karten" ADD CONSTRAINT "pages_blocks_lb_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_aufruf" ADD CONSTRAINT "pages_blocks_lb_aufruf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_downloads_dokumente" ADD CONSTRAINT "pages_blocks_lb_downloads_dokumente_datei_id_media_id_fk" FOREIGN KEY ("datei_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_downloads_dokumente" ADD CONSTRAINT "pages_blocks_lb_downloads_dokumente_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_downloads" ADD CONSTRAINT "pages_blocks_lb_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_countdown" ADD CONSTRAINT "_pages_v_blocks_lb_countdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_termine_termine" ADD CONSTRAINT "_pages_v_blocks_lb_termine_termine_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_termine"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD CONSTRAINT "_pages_v_blocks_lb_termine_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_karten_karten" ADD CONSTRAINT "_pages_v_blocks_lb_karten_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_karten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_karten" ADD CONSTRAINT "_pages_v_blocks_lb_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_aufruf" ADD CONSTRAINT "_pages_v_blocks_lb_aufruf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_downloads_dokumente" ADD CONSTRAINT "_pages_v_blocks_lb_downloads_dokumente_datei_id_media_id_fk" FOREIGN KEY ("datei_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_downloads_dokumente" ADD CONSTRAINT "_pages_v_blocks_lb_downloads_dokumente_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_downloads" ADD CONSTRAINT "_pages_v_blocks_lb_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_countdown_order_idx" ON "pages_blocks_lb_countdown" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_countdown_parent_id_idx" ON "pages_blocks_lb_countdown" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_countdown_path_idx" ON "pages_blocks_lb_countdown" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_termine_termine_order_idx" ON "pages_blocks_lb_termine_termine" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_termine_termine_parent_id_idx" ON "pages_blocks_lb_termine_termine" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_termine_order_idx" ON "pages_blocks_lb_termine" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_termine_parent_id_idx" ON "pages_blocks_lb_termine" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_termine_path_idx" ON "pages_blocks_lb_termine" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_karten_karten_order_idx" ON "pages_blocks_lb_karten_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_karten_karten_parent_id_idx" ON "pages_blocks_lb_karten_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_karten_order_idx" ON "pages_blocks_lb_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_karten_parent_id_idx" ON "pages_blocks_lb_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_karten_path_idx" ON "pages_blocks_lb_karten" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_aufruf_order_idx" ON "pages_blocks_lb_aufruf" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_aufruf_parent_id_idx" ON "pages_blocks_lb_aufruf" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_aufruf_path_idx" ON "pages_blocks_lb_aufruf" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_downloads_dokumente_order_idx" ON "pages_blocks_lb_downloads_dokumente" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_downloads_dokumente_parent_id_idx" ON "pages_blocks_lb_downloads_dokumente" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_downloads_dokumente_datei_idx" ON "pages_blocks_lb_downloads_dokumente" USING btree ("datei_id");
  CREATE INDEX "pages_blocks_lb_downloads_order_idx" ON "pages_blocks_lb_downloads" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_downloads_parent_id_idx" ON "pages_blocks_lb_downloads" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_downloads_path_idx" ON "pages_blocks_lb_downloads" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_countdown_order_idx" ON "_pages_v_blocks_lb_countdown" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_countdown_parent_id_idx" ON "_pages_v_blocks_lb_countdown" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_countdown_path_idx" ON "_pages_v_blocks_lb_countdown" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_termine_termine_order_idx" ON "_pages_v_blocks_lb_termine_termine" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_termine_termine_parent_id_idx" ON "_pages_v_blocks_lb_termine_termine" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_termine_order_idx" ON "_pages_v_blocks_lb_termine" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_termine_parent_id_idx" ON "_pages_v_blocks_lb_termine" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_termine_path_idx" ON "_pages_v_blocks_lb_termine" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_karten_karten_order_idx" ON "_pages_v_blocks_lb_karten_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_karten_karten_parent_id_idx" ON "_pages_v_blocks_lb_karten_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_karten_order_idx" ON "_pages_v_blocks_lb_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_karten_parent_id_idx" ON "_pages_v_blocks_lb_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_karten_path_idx" ON "_pages_v_blocks_lb_karten" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_aufruf_order_idx" ON "_pages_v_blocks_lb_aufruf" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_aufruf_parent_id_idx" ON "_pages_v_blocks_lb_aufruf" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_aufruf_path_idx" ON "_pages_v_blocks_lb_aufruf" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_downloads_dokumente_order_idx" ON "_pages_v_blocks_lb_downloads_dokumente" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_downloads_dokumente_parent_id_idx" ON "_pages_v_blocks_lb_downloads_dokumente" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_downloads_dokumente_datei_idx" ON "_pages_v_blocks_lb_downloads_dokumente" USING btree ("datei_id");
  CREATE INDEX "_pages_v_blocks_lb_downloads_order_idx" ON "_pages_v_blocks_lb_downloads" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_downloads_parent_id_idx" ON "_pages_v_blocks_lb_downloads" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_downloads_path_idx" ON "_pages_v_blocks_lb_downloads" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_lb_countdown" CASCADE;
  DROP TABLE "pages_blocks_lb_termine_termine" CASCADE;
  DROP TABLE "pages_blocks_lb_termine" CASCADE;
  DROP TABLE "pages_blocks_lb_karten_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_aufruf" CASCADE;
  DROP TABLE "pages_blocks_lb_downloads_dokumente" CASCADE;
  DROP TABLE "pages_blocks_lb_downloads" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_countdown" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_termine_termine" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_termine" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_karten_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_aufruf" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_downloads_dokumente" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_downloads" CASCADE;
  ALTER TABLE "pages_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DEFAULT 'tent'::text;
  DROP TYPE "public"."enum_pages_blocks_lb_info_reiter_icon";
  CREATE TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "pages_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DEFAULT 'tent'::"public"."enum_pages_blocks_lb_info_reiter_icon";
  ALTER TABLE "pages_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" USING "icon"::"public"."enum_pages_blocks_lb_info_reiter_icon";
  ALTER TABLE "pages_blocks_lb_team_karten" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_lb_team_karten" ALTER COLUMN "icon" SET DEFAULT 'kid'::text;
  DROP TYPE "public"."enum_pages_blocks_lb_team_karten_icon";
  CREATE TYPE "public"."enum_pages_blocks_lb_team_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "pages_blocks_lb_team_karten" ALTER COLUMN "icon" SET DEFAULT 'kid'::"public"."enum_pages_blocks_lb_team_karten_icon";
  ALTER TABLE "pages_blocks_lb_team_karten" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_lb_team_karten_icon" USING "icon"::"public"."enum_pages_blocks_lb_team_karten_icon";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DEFAULT 'sun'::text;
  DROP TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon";
  CREATE TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DEFAULT 'sun'::"public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" USING "icon"::"public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon";
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DEFAULT 'tent'::text;
  DROP TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DEFAULT 'tent'::"public"."enum__pages_v_blocks_lb_info_reiter_icon";
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" USING "icon"::"public"."enum__pages_v_blocks_lb_info_reiter_icon";
  ALTER TABLE "_pages_v_blocks_lb_team_karten" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_lb_team_karten" ALTER COLUMN "icon" SET DEFAULT 'kid'::text;
  DROP TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "_pages_v_blocks_lb_team_karten" ALTER COLUMN "icon" SET DEFAULT 'kid'::"public"."enum__pages_v_blocks_lb_team_karten_icon";
  ALTER TABLE "_pages_v_blocks_lb_team_karten" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" USING "icon"::"public"."enum__pages_v_blocks_lb_team_karten_icon";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DEFAULT 'sun'::text;
  DROP TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon";
  CREATE TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DEFAULT 'sun'::"public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" USING "icon"::"public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon";
  ALTER TABLE "lager_auf_einen_blick" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "lager_auf_einen_blick" ALTER COLUMN "icon" SET DEFAULT 'cal'::text;
  DROP TYPE "public"."enum_lager_auf_einen_blick_icon";
  CREATE TYPE "public"."enum_lager_auf_einen_blick_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  ALTER TABLE "lager_auf_einen_blick" ALTER COLUMN "icon" SET DEFAULT 'cal'::"public"."enum_lager_auf_einen_blick_icon";
  ALTER TABLE "lager_auf_einen_blick" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_lager_auf_einen_blick_icon" USING "icon"::"public"."enum_lager_auf_einen_blick_icon";
  ALTER TABLE "pages_blocks_lb_faq_fragen" DROP COLUMN "thema";
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" DROP COLUMN "thema";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_karten_icon";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_darstellung";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_hintergrund";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_karten_icon";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_darstellung";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_hintergrund";`)
}
