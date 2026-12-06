import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_lb_info_reiter_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum_pages_blocks_lb_info_reiter_button" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum_pages_blocks_lb_team_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum_pages_blocks_lb_tagesablauf_notizen_stil" AS ENUM('gruen', 'weiss');
  CREATE TYPE "public"."enum_pages_blocks_lb_text_hintergrund" AS ENUM('weiss', 'mist');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_info_reiter_button" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_notizen_stil" AS ENUM('gruen', 'weiss');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_text_hintergrund" AS ENUM('weiss', 'mist');
  CREATE TYPE "public"."enum_lager_auf_einen_blick_icon" AS ENUM('sun', 'cup', 'saw', 'bowl', 'compass', 'plate', 'fire', 'moon', 'acorn', 'tent', 'cal', 'euro', 'kid', 'cam');
  CREATE TABLE "pages_blocks_lb_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar DEFAULT 'Unser Zeltlager im Überblick',
  	"handschrift" varchar DEFAULT 'zehn Tage Natur, Abenteuer und Freundschaft',
  	"button_text" varchar,
  	"button_link" varchar,
  	"bild_id" integer,
  	"bildunterschrift" varchar,
  	"stempel" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_intro_zahlen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"zahl" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'willkommen',
  	"handschrift" varchar DEFAULT 'Dein Sommer beginnt im Zelt.',
  	"einleitung" varchar,
  	"text" varchar,
  	"button_text" varchar,
  	"button_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_info_reiter_punkte" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_info_reiter" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kurzinfo" varchar,
  	"icon" "enum_pages_blocks_lb_info_reiter_icon" DEFAULT 'tent',
  	"sticker" varchar,
  	"text" varchar,
  	"konto_anzeigen" boolean,
  	"button" "enum_pages_blocks_lb_info_reiter_button" DEFAULT 'keiner',
  	"button_text" varchar,
  	"button_link" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'lager',
  	"titel" varchar DEFAULT 'Das Zeltlager 2027',
  	"untertitel" varchar DEFAULT 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:',
  	"blick_button_text" varchar DEFAULT 'Alle Fragen und Antworten',
  	"blick_button_link" varchar DEFAULT '#fragen',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_team_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_lb_team_karten_icon" DEFAULT 'kid',
  	"titel" varchar,
  	"text" varchar,
  	"handschrift" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'team',
  	"titel" varchar DEFAULT 'Unsere tollen Teamer:innen',
  	"handschrift" varchar DEFAULT 'das Herzstück vom Lager',
  	"gruppenfoto_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_tagesablauf_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"zeit" varchar,
  	"titel" varchar,
  	"icon" "enum_pages_blocks_lb_tagesablauf_eintraege_icon" DEFAULT 'sun',
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_tagesablauf_notizen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"stil" "enum_pages_blocks_lb_tagesablauf_notizen_stil" DEFAULT 'gruen',
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_tagesablauf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'tag',
  	"titel" varchar DEFAULT 'Ein Tag im Lager',
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_packliste_kategorien" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_packliste_dokumente" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"datei_id" integer
  );
  
  CREATE TABLE "pages_blocks_lb_packliste" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'packliste',
  	"handschrift" varchar DEFAULT 'Für dich zum Abhaken',
  	"titel" varchar DEFAULT 'Deine Packliste',
  	"text" varchar,
  	"tipp" varchar DEFAULT 'Tipp: Gepäck mit Namen beschriften!',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_fotos_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"bild_id" integer,
  	"unterschrift" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'fotos',
  	"handschrift" varchar DEFAULT 'so war es letzten Sommer',
  	"titel" varchar DEFAULT 'Eindrücke aus dem Lager',
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_faq_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" jsonb
  );
  
  CREATE TABLE "pages_blocks_lb_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'fragen',
  	"titel" varchar DEFAULT 'Fragen, die Eltern oft stellen',
  	"handschrift" varchar DEFAULT 'noch Fragen? Schreib uns!',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_kontakt_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"rolle" varchar,
  	"name" varchar,
  	"details" varchar,
  	"foto_id" integer
  );
  
  CREATE TABLE "pages_blocks_lb_kontakt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'kontakt',
  	"titel" varchar DEFAULT 'Sprechen Sie uns an',
  	"text" varchar,
  	"kalender_anzeigen" boolean DEFAULT true,
  	"kalender_titel" varchar DEFAULT 'Abfahrt ins Lager',
  	"kalender_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'text',
  	"handschrift" varchar,
  	"titel" varchar,
  	"inhalt" jsonb,
  	"hintergrund" "enum_pages_blocks_lb_text_hintergrund" DEFAULT 'weiss',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar DEFAULT 'Unser Zeltlager im Überblick',
  	"handschrift" varchar DEFAULT 'zehn Tage Natur, Abenteuer und Freundschaft',
  	"button_text" varchar,
  	"button_link" varchar,
  	"bild_id" integer,
  	"bildunterschrift" varchar,
  	"stempel" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_intro_zahlen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"zahl" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'willkommen',
  	"handschrift" varchar DEFAULT 'Dein Sommer beginnt im Zelt.',
  	"einleitung" varchar,
  	"text" varchar,
  	"button_text" varchar,
  	"button_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_info_reiter_punkte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_info_reiter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kurzinfo" varchar,
  	"icon" "enum__pages_v_blocks_lb_info_reiter_icon" DEFAULT 'tent',
  	"sticker" varchar,
  	"text" varchar,
  	"konto_anzeigen" boolean,
  	"button" "enum__pages_v_blocks_lb_info_reiter_button" DEFAULT 'keiner',
  	"button_text" varchar,
  	"button_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'lager',
  	"titel" varchar DEFAULT 'Das Zeltlager 2027',
  	"untertitel" varchar DEFAULT 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:',
  	"blick_button_text" varchar DEFAULT 'Alle Fragen und Antworten',
  	"blick_button_link" varchar DEFAULT '#fragen',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_team_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_lb_team_karten_icon" DEFAULT 'kid',
  	"titel" varchar,
  	"text" varchar,
  	"handschrift" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'team',
  	"titel" varchar DEFAULT 'Unsere tollen Teamer:innen',
  	"handschrift" varchar DEFAULT 'das Herzstück vom Lager',
  	"gruppenfoto_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"zeit" varchar,
  	"titel" varchar,
  	"icon" "enum__pages_v_blocks_lb_tagesablauf_eintraege_icon" DEFAULT 'sun',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_tagesablauf_notizen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"stil" "enum__pages_v_blocks_lb_tagesablauf_notizen_stil" DEFAULT 'gruen',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_tagesablauf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'tag',
  	"titel" varchar DEFAULT 'Ein Tag im Lager',
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_packliste_kategorien" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_packliste_dokumente" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"datei_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_packliste" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'packliste',
  	"handschrift" varchar DEFAULT 'Für dich zum Abhaken',
  	"titel" varchar DEFAULT 'Deine Packliste',
  	"text" varchar,
  	"tipp" varchar DEFAULT 'Tipp: Gepäck mit Namen beschriften!',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_fotos_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"bild_id" integer,
  	"unterschrift" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'fotos',
  	"handschrift" varchar DEFAULT 'so war es letzten Sommer',
  	"titel" varchar DEFAULT 'Eindrücke aus dem Lager',
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_faq_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'fragen',
  	"titel" varchar DEFAULT 'Fragen, die Eltern oft stellen',
  	"handschrift" varchar DEFAULT 'noch Fragen? Schreib uns!',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_kontakt_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"rolle" varchar,
  	"name" varchar,
  	"details" varchar,
  	"foto_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_kontakt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'kontakt',
  	"titel" varchar DEFAULT 'Sprechen Sie uns an',
  	"text" varchar,
  	"kalender_anzeigen" boolean DEFAULT true,
  	"kalender_titel" varchar DEFAULT 'Abfahrt ins Lager',
  	"kalender_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'text',
  	"handschrift" varchar,
  	"titel" varchar,
  	"inhalt" jsonb,
  	"hintergrund" "enum__pages_v_blocks_lb_text_hintergrund" DEFAULT 'weiss',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "lager_auf_einen_blick" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_lager_auf_einen_blick_icon" DEFAULT 'cal',
  	"bezeichnung" varchar NOT NULL,
  	"wert" varchar NOT NULL
  );
  
  CREATE TABLE "lager" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"jahr" numeric DEFAULT 2027 NOT NULL,
  	"beginn" timestamp(3) with time zone NOT NULL,
  	"ende" timestamp(3) with time zone NOT NULL,
  	"alter" varchar DEFAULT '8 bis 14 Jahre',
  	"anmelde_link" varchar,
  	"hinweisleiste" varchar,
  	"konto_iban" varchar,
  	"konto_verwendungszweck" varchar DEFAULT 'Name des Kindes / der Kinder',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_kopf_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_spalten_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_spalten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar NOT NULL
  );
  
  ALTER TABLE "pages_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_nav_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_hero_links" CASCADE;
  DROP TABLE "_pages_v_version_hero_links" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT "pages_hero_media_id_media_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_hero_media_id_media_id_fk";
  
  DROP INDEX "pages_hero_hero_media_idx";
  DROP INDEX "_pages_v_version_hero_version_hero_media_idx";
  -- Alte Menüpunkte aus dem Template haben kein Label-Feld im neuen Format: entfernen,
  -- damit die Pflichtspalte angelegt werden kann. Das neue Menü kommt über „Startinhalte einspielen“.
  DELETE FROM "header_nav_items";
  ALTER TABLE "header_nav_items" ADD COLUMN "label" varchar NOT NULL;
  ALTER TABLE "header_nav_items" ADD COLUMN "url" varchar;
  ALTER TABLE "header" ADD COLUMN "untertitel" varchar DEFAULT 'seit über zwanzig Sommern';
  ALTER TABLE "header" ADD COLUMN "kontakt_text" varchar DEFAULT 'Kontakt';
  ALTER TABLE "header" ADD COLUMN "kontakt_link" varchar DEFAULT '/#kontakt';
  ALTER TABLE "header" ADD COLUMN "anmelde_text" varchar DEFAULT 'Kind anmelden';
  ALTER TABLE "footer" ADD COLUMN "beschreibung" varchar;
  ALTER TABLE "footer" ADD COLUMN "copyright" varchar DEFAULT '© Zeltlager Syke';
  ALTER TABLE "footer" ADD COLUMN "handschrift" varchar DEFAULT 'Bis bald am Lagerfeuer!';
  ALTER TABLE "pages_blocks_lb_hero" ADD CONSTRAINT "pages_blocks_lb_hero_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_hero" ADD CONSTRAINT "pages_blocks_lb_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_intro_zahlen" ADD CONSTRAINT "pages_blocks_lb_intro_zahlen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_intro" ADD CONSTRAINT "pages_blocks_lb_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_info_reiter_punkte" ADD CONSTRAINT "pages_blocks_lb_info_reiter_punkte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_info_reiter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_info_reiter" ADD CONSTRAINT "pages_blocks_lb_info_reiter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_info" ADD CONSTRAINT "pages_blocks_lb_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_team_karten" ADD CONSTRAINT "pages_blocks_lb_team_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_team" ADD CONSTRAINT "pages_blocks_lb_team_gruppenfoto_id_media_id_fk" FOREIGN KEY ("gruppenfoto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_team" ADD CONSTRAINT "pages_blocks_lb_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD CONSTRAINT "pages_blocks_lb_tagesablauf_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_tagesablauf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_tagesablauf_notizen" ADD CONSTRAINT "pages_blocks_lb_tagesablauf_notizen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_tagesablauf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_tagesablauf" ADD CONSTRAINT "pages_blocks_lb_tagesablauf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" ADD CONSTRAINT "pages_blocks_lb_packliste_kategorien_gegenstaende_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_packliste_kategorien"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_packliste_kategorien" ADD CONSTRAINT "pages_blocks_lb_packliste_kategorien_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_packliste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_packliste_dokumente" ADD CONSTRAINT "pages_blocks_lb_packliste_dokumente_datei_id_media_id_fk" FOREIGN KEY ("datei_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_packliste_dokumente" ADD CONSTRAINT "pages_blocks_lb_packliste_dokumente_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_packliste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_packliste" ADD CONSTRAINT "pages_blocks_lb_packliste_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_fotos_fotos" ADD CONSTRAINT "pages_blocks_lb_fotos_fotos_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_fotos_fotos" ADD CONSTRAINT "pages_blocks_lb_fotos_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_fotos" ADD CONSTRAINT "pages_blocks_lb_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_faq_fragen" ADD CONSTRAINT "pages_blocks_lb_faq_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_faq" ADD CONSTRAINT "pages_blocks_lb_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_kontakt_karten" ADD CONSTRAINT "pages_blocks_lb_kontakt_karten_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_kontakt_karten" ADD CONSTRAINT "pages_blocks_lb_kontakt_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_kontakt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_kontakt" ADD CONSTRAINT "pages_blocks_lb_kontakt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_text" ADD CONSTRAINT "pages_blocks_lb_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD CONSTRAINT "_pages_v_blocks_lb_hero_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD CONSTRAINT "_pages_v_blocks_lb_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_intro_zahlen" ADD CONSTRAINT "_pages_v_blocks_lb_intro_zahlen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_intro" ADD CONSTRAINT "_pages_v_blocks_lb_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter_punkte" ADD CONSTRAINT "_pages_v_blocks_lb_info_reiter_punkte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_info_reiter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" ADD CONSTRAINT "_pages_v_blocks_lb_info_reiter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_info" ADD CONSTRAINT "_pages_v_blocks_lb_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_team_karten" ADD CONSTRAINT "_pages_v_blocks_lb_team_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_team" ADD CONSTRAINT "_pages_v_blocks_lb_team_gruppenfoto_id_media_id_fk" FOREIGN KEY ("gruppenfoto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_team" ADD CONSTRAINT "_pages_v_blocks_lb_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD CONSTRAINT "_pages_v_blocks_lb_tagesablauf_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_tagesablauf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_notizen" ADD CONSTRAINT "_pages_v_blocks_lb_tagesablauf_notizen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_tagesablauf"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf" ADD CONSTRAINT "_pages_v_blocks_lb_tagesablauf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" ADD CONSTRAINT "_pages_v_blocks_lb_packliste_kategorien_gegenstaend_1441db68_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_packliste_kategorien"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien" ADD CONSTRAINT "_pages_v_blocks_lb_packliste_kategorien_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_packliste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_packliste_dokumente" ADD CONSTRAINT "_pages_v_blocks_lb_packliste_dokumente_datei_id_media_id_fk" FOREIGN KEY ("datei_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_packliste_dokumente" ADD CONSTRAINT "_pages_v_blocks_lb_packliste_dokumente_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_packliste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_packliste" ADD CONSTRAINT "_pages_v_blocks_lb_packliste_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_fotos_fotos" ADD CONSTRAINT "_pages_v_blocks_lb_fotos_fotos_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_fotos_fotos" ADD CONSTRAINT "_pages_v_blocks_lb_fotos_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_fotos" ADD CONSTRAINT "_pages_v_blocks_lb_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" ADD CONSTRAINT "_pages_v_blocks_lb_faq_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_faq" ADD CONSTRAINT "_pages_v_blocks_lb_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_kontakt_karten" ADD CONSTRAINT "_pages_v_blocks_lb_kontakt_karten_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_kontakt_karten" ADD CONSTRAINT "_pages_v_blocks_lb_kontakt_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_kontakt"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_kontakt" ADD CONSTRAINT "_pages_v_blocks_lb_kontakt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_text" ADD CONSTRAINT "_pages_v_blocks_lb_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lager_auf_einen_blick" ADD CONSTRAINT "lager_auf_einen_blick_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."lager"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_kopf_links" ADD CONSTRAINT "header_kopf_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_spalten_links" ADD CONSTRAINT "footer_spalten_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_spalten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_spalten" ADD CONSTRAINT "footer_spalten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_hero_order_idx" ON "pages_blocks_lb_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_hero_parent_id_idx" ON "pages_blocks_lb_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_hero_path_idx" ON "pages_blocks_lb_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_hero_bild_idx" ON "pages_blocks_lb_hero" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_intro_zahlen_order_idx" ON "pages_blocks_lb_intro_zahlen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_intro_zahlen_parent_id_idx" ON "pages_blocks_lb_intro_zahlen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_intro_order_idx" ON "pages_blocks_lb_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_intro_parent_id_idx" ON "pages_blocks_lb_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_intro_path_idx" ON "pages_blocks_lb_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_info_reiter_punkte_order_idx" ON "pages_blocks_lb_info_reiter_punkte" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_info_reiter_punkte_parent_id_idx" ON "pages_blocks_lb_info_reiter_punkte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_info_reiter_order_idx" ON "pages_blocks_lb_info_reiter" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_info_reiter_parent_id_idx" ON "pages_blocks_lb_info_reiter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_info_order_idx" ON "pages_blocks_lb_info" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_info_parent_id_idx" ON "pages_blocks_lb_info" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_info_path_idx" ON "pages_blocks_lb_info" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_team_karten_order_idx" ON "pages_blocks_lb_team_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_team_karten_parent_id_idx" ON "pages_blocks_lb_team_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_team_order_idx" ON "pages_blocks_lb_team" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_team_parent_id_idx" ON "pages_blocks_lb_team" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_team_path_idx" ON "pages_blocks_lb_team" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_team_gruppenfoto_idx" ON "pages_blocks_lb_team" USING btree ("gruppenfoto_id");
  CREATE INDEX "pages_blocks_lb_tagesablauf_eintraege_order_idx" ON "pages_blocks_lb_tagesablauf_eintraege" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_tagesablauf_eintraege_parent_id_idx" ON "pages_blocks_lb_tagesablauf_eintraege" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_tagesablauf_notizen_order_idx" ON "pages_blocks_lb_tagesablauf_notizen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_tagesablauf_notizen_parent_id_idx" ON "pages_blocks_lb_tagesablauf_notizen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_tagesablauf_order_idx" ON "pages_blocks_lb_tagesablauf" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_tagesablauf_parent_id_idx" ON "pages_blocks_lb_tagesablauf" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_tagesablauf_path_idx" ON "pages_blocks_lb_tagesablauf" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_packliste_kategorien_gegenstaende_order_idx" ON "pages_blocks_lb_packliste_kategorien_gegenstaende" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_packliste_kategorien_gegenstaende_parent_id_idx" ON "pages_blocks_lb_packliste_kategorien_gegenstaende" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_packliste_kategorien_order_idx" ON "pages_blocks_lb_packliste_kategorien" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_packliste_kategorien_parent_id_idx" ON "pages_blocks_lb_packliste_kategorien" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_packliste_dokumente_order_idx" ON "pages_blocks_lb_packliste_dokumente" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_packliste_dokumente_parent_id_idx" ON "pages_blocks_lb_packliste_dokumente" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_packliste_dokumente_datei_idx" ON "pages_blocks_lb_packliste_dokumente" USING btree ("datei_id");
  CREATE INDEX "pages_blocks_lb_packliste_order_idx" ON "pages_blocks_lb_packliste" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_packliste_parent_id_idx" ON "pages_blocks_lb_packliste" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_packliste_path_idx" ON "pages_blocks_lb_packliste" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_fotos_fotos_order_idx" ON "pages_blocks_lb_fotos_fotos" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_fotos_fotos_parent_id_idx" ON "pages_blocks_lb_fotos_fotos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_fotos_fotos_bild_idx" ON "pages_blocks_lb_fotos_fotos" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_fotos_order_idx" ON "pages_blocks_lb_fotos" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_fotos_parent_id_idx" ON "pages_blocks_lb_fotos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_fotos_path_idx" ON "pages_blocks_lb_fotos" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_faq_fragen_order_idx" ON "pages_blocks_lb_faq_fragen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_faq_fragen_parent_id_idx" ON "pages_blocks_lb_faq_fragen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_faq_order_idx" ON "pages_blocks_lb_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_faq_parent_id_idx" ON "pages_blocks_lb_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_faq_path_idx" ON "pages_blocks_lb_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_kontakt_karten_order_idx" ON "pages_blocks_lb_kontakt_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_kontakt_karten_parent_id_idx" ON "pages_blocks_lb_kontakt_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_kontakt_karten_foto_idx" ON "pages_blocks_lb_kontakt_karten" USING btree ("foto_id");
  CREATE INDEX "pages_blocks_lb_kontakt_order_idx" ON "pages_blocks_lb_kontakt" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_kontakt_parent_id_idx" ON "pages_blocks_lb_kontakt" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_kontakt_path_idx" ON "pages_blocks_lb_kontakt" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_text_order_idx" ON "pages_blocks_lb_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_text_parent_id_idx" ON "pages_blocks_lb_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_text_path_idx" ON "pages_blocks_lb_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_hero_order_idx" ON "_pages_v_blocks_lb_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_hero_parent_id_idx" ON "_pages_v_blocks_lb_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_hero_path_idx" ON "_pages_v_blocks_lb_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_hero_bild_idx" ON "_pages_v_blocks_lb_hero" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_intro_zahlen_order_idx" ON "_pages_v_blocks_lb_intro_zahlen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_intro_zahlen_parent_id_idx" ON "_pages_v_blocks_lb_intro_zahlen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_intro_order_idx" ON "_pages_v_blocks_lb_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_intro_parent_id_idx" ON "_pages_v_blocks_lb_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_intro_path_idx" ON "_pages_v_blocks_lb_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_info_reiter_punkte_order_idx" ON "_pages_v_blocks_lb_info_reiter_punkte" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_info_reiter_punkte_parent_id_idx" ON "_pages_v_blocks_lb_info_reiter_punkte" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_info_reiter_order_idx" ON "_pages_v_blocks_lb_info_reiter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_info_reiter_parent_id_idx" ON "_pages_v_blocks_lb_info_reiter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_info_order_idx" ON "_pages_v_blocks_lb_info" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_info_parent_id_idx" ON "_pages_v_blocks_lb_info" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_info_path_idx" ON "_pages_v_blocks_lb_info" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_team_karten_order_idx" ON "_pages_v_blocks_lb_team_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_team_karten_parent_id_idx" ON "_pages_v_blocks_lb_team_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_team_order_idx" ON "_pages_v_blocks_lb_team" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_team_parent_id_idx" ON "_pages_v_blocks_lb_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_team_path_idx" ON "_pages_v_blocks_lb_team" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_team_gruppenfoto_idx" ON "_pages_v_blocks_lb_team" USING btree ("gruppenfoto_id");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_eintraege_order_idx" ON "_pages_v_blocks_lb_tagesablauf_eintraege" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_eintraege_parent_id_idx" ON "_pages_v_blocks_lb_tagesablauf_eintraege" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_notizen_order_idx" ON "_pages_v_blocks_lb_tagesablauf_notizen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_notizen_parent_id_idx" ON "_pages_v_blocks_lb_tagesablauf_notizen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_order_idx" ON "_pages_v_blocks_lb_tagesablauf" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_parent_id_idx" ON "_pages_v_blocks_lb_tagesablauf" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_path_idx" ON "_pages_v_blocks_lb_tagesablauf" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_packliste_kategorien_gegenstaende_order_idx" ON "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_packliste_kategorien_gegenstaen_7f614416_idx" ON "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_packliste_kategorien_order_idx" ON "_pages_v_blocks_lb_packliste_kategorien" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_packliste_kategorien_parent_id_idx" ON "_pages_v_blocks_lb_packliste_kategorien" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_packliste_dokumente_order_idx" ON "_pages_v_blocks_lb_packliste_dokumente" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_packliste_dokumente_parent_id_idx" ON "_pages_v_blocks_lb_packliste_dokumente" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_packliste_dokumente_datei_idx" ON "_pages_v_blocks_lb_packliste_dokumente" USING btree ("datei_id");
  CREATE INDEX "_pages_v_blocks_lb_packliste_order_idx" ON "_pages_v_blocks_lb_packliste" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_packliste_parent_id_idx" ON "_pages_v_blocks_lb_packliste" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_packliste_path_idx" ON "_pages_v_blocks_lb_packliste" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_fotos_fotos_order_idx" ON "_pages_v_blocks_lb_fotos_fotos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_fotos_fotos_parent_id_idx" ON "_pages_v_blocks_lb_fotos_fotos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_fotos_fotos_bild_idx" ON "_pages_v_blocks_lb_fotos_fotos" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_fotos_order_idx" ON "_pages_v_blocks_lb_fotos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_fotos_parent_id_idx" ON "_pages_v_blocks_lb_fotos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_fotos_path_idx" ON "_pages_v_blocks_lb_fotos" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_faq_fragen_order_idx" ON "_pages_v_blocks_lb_faq_fragen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_faq_fragen_parent_id_idx" ON "_pages_v_blocks_lb_faq_fragen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_faq_order_idx" ON "_pages_v_blocks_lb_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_faq_parent_id_idx" ON "_pages_v_blocks_lb_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_faq_path_idx" ON "_pages_v_blocks_lb_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_karten_order_idx" ON "_pages_v_blocks_lb_kontakt_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_karten_parent_id_idx" ON "_pages_v_blocks_lb_kontakt_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_karten_foto_idx" ON "_pages_v_blocks_lb_kontakt_karten" USING btree ("foto_id");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_order_idx" ON "_pages_v_blocks_lb_kontakt" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_parent_id_idx" ON "_pages_v_blocks_lb_kontakt" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_kontakt_path_idx" ON "_pages_v_blocks_lb_kontakt" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_text_order_idx" ON "_pages_v_blocks_lb_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_text_parent_id_idx" ON "_pages_v_blocks_lb_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_text_path_idx" ON "_pages_v_blocks_lb_text" USING btree ("_path");
  CREATE INDEX "lager_auf_einen_blick_order_idx" ON "lager_auf_einen_blick" USING btree ("_order");
  CREATE INDEX "lager_auf_einen_blick_parent_id_idx" ON "lager_auf_einen_blick" USING btree ("_parent_id");
  CREATE INDEX "header_kopf_links_order_idx" ON "header_kopf_links" USING btree ("_order");
  CREATE INDEX "header_kopf_links_parent_id_idx" ON "header_kopf_links" USING btree ("_parent_id");
  CREATE INDEX "footer_spalten_links_order_idx" ON "footer_spalten_links" USING btree ("_order");
  CREATE INDEX "footer_spalten_links_parent_id_idx" ON "footer_spalten_links" USING btree ("_parent_id");
  CREATE INDEX "footer_spalten_order_idx" ON "footer_spalten" USING btree ("_order");
  CREATE INDEX "footer_spalten_parent_id_idx" ON "footer_spalten" USING btree ("_parent_id");
  ALTER TABLE "pages" DROP COLUMN "hero_type";
  ALTER TABLE "pages" DROP COLUMN "hero_rich_text";
  ALTER TABLE "pages" DROP COLUMN "hero_media_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_type";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_rich_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hero_media_id";
  ALTER TABLE "header_nav_items" DROP COLUMN "link_type";
  ALTER TABLE "header_nav_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "header_nav_items" DROP COLUMN "link_url";
  ALTER TABLE "header_nav_items" DROP COLUMN "link_label";
  DROP TYPE "public"."enum_pages_hero_links_link_type";
  DROP TYPE "public"."enum_pages_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_hero_type";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_version_hero_type";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_footer_nav_items_link_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_version_hero_type" AS ENUM('none', 'highImpact', 'mediumImpact', 'lowImpact');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_hero_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "_pages_v_version_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_version_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_version_hero_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  ALTER TABLE "pages_blocks_lb_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_intro_zahlen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_info_reiter_punkte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_info_reiter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_team_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_tagesablauf_notizen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_tagesablauf" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_packliste_kategorien" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_packliste_dokumente" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_packliste" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_fotos_fotos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_fotos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_faq_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_kontakt_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_kontakt" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_intro_zahlen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter_punkte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_info_reiter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_team_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_notizen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_packliste_dokumente" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_packliste" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_fotos_fotos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_fotos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_kontakt_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_kontakt" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lager_auf_einen_blick" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lager" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_kopf_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_spalten_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_spalten" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_lb_hero" CASCADE;
  DROP TABLE "pages_blocks_lb_intro_zahlen" CASCADE;
  DROP TABLE "pages_blocks_lb_intro" CASCADE;
  DROP TABLE "pages_blocks_lb_info_reiter_punkte" CASCADE;
  DROP TABLE "pages_blocks_lb_info_reiter" CASCADE;
  DROP TABLE "pages_blocks_lb_info" CASCADE;
  DROP TABLE "pages_blocks_lb_team_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_team" CASCADE;
  DROP TABLE "pages_blocks_lb_tagesablauf_eintraege" CASCADE;
  DROP TABLE "pages_blocks_lb_tagesablauf_notizen" CASCADE;
  DROP TABLE "pages_blocks_lb_tagesablauf" CASCADE;
  DROP TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" CASCADE;
  DROP TABLE "pages_blocks_lb_packliste_kategorien" CASCADE;
  DROP TABLE "pages_blocks_lb_packliste_dokumente" CASCADE;
  DROP TABLE "pages_blocks_lb_packliste" CASCADE;
  DROP TABLE "pages_blocks_lb_fotos_fotos" CASCADE;
  DROP TABLE "pages_blocks_lb_fotos" CASCADE;
  DROP TABLE "pages_blocks_lb_faq_fragen" CASCADE;
  DROP TABLE "pages_blocks_lb_faq" CASCADE;
  DROP TABLE "pages_blocks_lb_kontakt_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_kontakt" CASCADE;
  DROP TABLE "pages_blocks_lb_text" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_intro_zahlen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_info_reiter_punkte" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_info_reiter" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_info" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_team_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_team" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_tagesablauf_notizen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_tagesablauf" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_packliste_kategorien" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_packliste_dokumente" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_packliste" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_fotos_fotos" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_fotos" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_faq_fragen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_kontakt_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_kontakt" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_text" CASCADE;
  DROP TABLE "lager_auf_einen_blick" CASCADE;
  DROP TABLE "lager" CASCADE;
  DROP TABLE "header_kopf_links" CASCADE;
  DROP TABLE "footer_spalten_links" CASCADE;
  DROP TABLE "footer_spalten" CASCADE;
  ALTER TABLE "pages" ADD COLUMN "hero_type" "enum_pages_hero_type" DEFAULT 'lowImpact';
  ALTER TABLE "pages" ADD COLUMN "hero_rich_text" jsonb;
  ALTER TABLE "pages" ADD COLUMN "hero_media_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_type" "enum__pages_v_version_hero_type" DEFAULT 'lowImpact';
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_rich_text" jsonb;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hero_media_id" integer;
  ALTER TABLE "header_nav_items" ADD COLUMN "link_type" "enum_header_nav_items_link_type" DEFAULT 'reference';
  ALTER TABLE "header_nav_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "header_nav_items" ADD COLUMN "link_url" varchar;
  DELETE FROM "header_nav_items";
  ALTER TABLE "header_nav_items" ADD COLUMN "link_label" varchar NOT NULL;
  ALTER TABLE "pages_hero_links" ADD CONSTRAINT "pages_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_links" ADD CONSTRAINT "_pages_v_version_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_hero_links_order_idx" ON "pages_hero_links" USING btree ("_order");
  CREATE INDEX "pages_hero_links_parent_id_idx" ON "pages_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_hero_links_order_idx" ON "_pages_v_version_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_hero_links_parent_id_idx" ON "_pages_v_version_hero_links" USING btree ("_parent_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_posts_id_idx" ON "footer_rels" USING btree ("posts_id");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_media_id_media_id_fk" FOREIGN KEY ("hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_media_id_media_id_fk" FOREIGN KEY ("version_hero_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_hero_hero_media_idx" ON "pages" USING btree ("hero_media_id");
  CREATE INDEX "_pages_v_version_hero_version_hero_media_idx" ON "_pages_v" USING btree ("version_hero_media_id");
  ALTER TABLE "header_nav_items" DROP COLUMN "label";
  ALTER TABLE "header_nav_items" DROP COLUMN "url";
  ALTER TABLE "header" DROP COLUMN "untertitel";
  ALTER TABLE "header" DROP COLUMN "kontakt_text";
  ALTER TABLE "header" DROP COLUMN "kontakt_link";
  ALTER TABLE "header" DROP COLUMN "anmelde_text";
  ALTER TABLE "footer" DROP COLUMN "beschreibung";
  ALTER TABLE "footer" DROP COLUMN "copyright";
  ALTER TABLE "footer" DROP COLUMN "handschrift";
  DROP TYPE "public"."enum_pages_blocks_lb_info_reiter_icon";
  DROP TYPE "public"."enum_pages_blocks_lb_info_reiter_button";
  DROP TYPE "public"."enum_pages_blocks_lb_team_karten_icon";
  DROP TYPE "public"."enum_pages_blocks_lb_tagesablauf_eintraege_icon";
  DROP TYPE "public"."enum_pages_blocks_lb_tagesablauf_notizen_stil";
  DROP TYPE "public"."enum_pages_blocks_lb_text_hintergrund";
  DROP TYPE "public"."enum__pages_v_blocks_lb_info_reiter_icon";
  DROP TYPE "public"."enum__pages_v_blocks_lb_info_reiter_button";
  DROP TYPE "public"."enum__pages_v_blocks_lb_team_karten_icon";
  DROP TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_eintraege_icon";
  DROP TYPE "public"."enum__pages_v_blocks_lb_tagesablauf_notizen_stil";
  DROP TYPE "public"."enum__pages_v_blocks_lb_text_hintergrund";
  DROP TYPE "public"."enum_lager_auf_einen_blick_icon";`)
}
