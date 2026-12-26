import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

// Ergänzt nur: Tabellen und Spalten des alten Designs bleiben absichtlich stehen, damit die
// veröffentlichte Website bis zum Umstieg weiterläuft. Aufräumen später in einer eigenen Migration.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_lb_karten_karten_symbol" AS ENUM('uhr', 'team', 'heimweh', 'muenzen', 'rucksack', 'frage', 'erstehilfe', 'rettungsring', 'medizin', 'telefon', 'gespraech', 'brief', 'zeltkind', 'besuch', 'fahne', 'anhaenger', 'formular', 'bus', 'pfarrheim', 'absage', 'hilfe', 'wegweiser', 'kochtopf', 'kalender', 'geschenk', 'lagershop');
  CREATE TYPE "public"."enum_pages_blocks_lb_karten_karten_ton" AS ENUM('weiss', 'gelb', 'gruen');
  CREATE TYPE "public"."enum_pages_blocks_lb_karten_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum_pages_blocks_lb_karten_spalten" AS ENUM('drei', 'zwei');
  CREATE TYPE "public"."enum_pages_blocks_lb_zweispaltig_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum_pages_blocks_lb_zitat_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum_pages_blocks_lb_termine_darstellung" AS ENUM('liste', 'uebersicht');
  CREATE TYPE "public"."enum_pages_blocks_lb_termine_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum_pages_blocks_lb_downloads_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum_pages_blocks_lb_schnellwahl_kacheln_symbol" AS ENUM('uhr', 'team', 'heimweh', 'muenzen', 'rucksack', 'frage', 'erstehilfe', 'rettungsring', 'medizin', 'telefon', 'gespraech', 'brief', 'zeltkind', 'besuch', 'fahne', 'anhaenger', 'formular', 'bus', 'pfarrheim', 'absage', 'hilfe', 'wegweiser', 'kochtopf', 'kalender', 'geschenk', 'lagershop');
  CREATE TYPE "public"."enum_pages_blocks_lb_rundbilder_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum_pages_blocks_lb_vertrauen_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum_pages_blocks_lb_einladungen_karten_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_karten_symbol" AS ENUM('uhr', 'team', 'heimweh', 'muenzen', 'rucksack', 'frage', 'erstehilfe', 'rettungsring', 'medizin', 'telefon', 'gespraech', 'brief', 'zeltkind', 'besuch', 'fahne', 'anhaenger', 'formular', 'bus', 'pfarrheim', 'absage', 'hilfe', 'wegweiser', 'kochtopf', 'kalender', 'geschenk', 'lagershop');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_karten_ton" AS ENUM('weiss', 'gelb', 'gruen');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_karten_spalten" AS ENUM('drei', 'zwei');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_zweispaltig_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_zitat_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_termine_darstellung" AS ENUM('liste', 'uebersicht');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_termine_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_downloads_farbe" AS ENUM('hell', 'blatt', 'gruen', 'dunkel');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_schnellwahl_kacheln_symbol" AS ENUM('uhr', 'team', 'heimweh', 'muenzen', 'rucksack', 'frage', 'erstehilfe', 'rettungsring', 'medizin', 'telefon', 'gespraech', 'brief', 'zeltkind', 'besuch', 'fahne', 'anhaenger', 'formular', 'bus', 'pfarrheim', 'absage', 'hilfe', 'wegweiser', 'kochtopf', 'kalender', 'geschenk', 'lagershop');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_rundbilder_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_vertrauen_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_lb_einladungen_karten_knopf_art" AS ENUM('keiner', 'anmeldung', 'link');
  CREATE TABLE "pages_blocks_lb_seitenkopf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"notruf" boolean,
  	"bild_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_zweispaltig_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_zweispaltig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"farbe" "enum_pages_blocks_lb_zweispaltig_farbe" DEFAULT 'hell',
  	"text_rechts" varchar,
  	"bild_id" integer,
  	"kontakt" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_zitat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"zusatz" varchar,
  	"knopf_art" "enum_pages_blocks_lb_zitat_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_aufklappen_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_aufklappen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_weiter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_beitrag" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_konto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_live_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"ab" varchar,
  	"zeit" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_live" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hinweis" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_postkarte_saetze" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_postkarte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"hinweis" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_leute_leute" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"foto_id" integer
  );
  
  CREATE TABLE "pages_blocks_lb_leute" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_eckdaten_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"bezeichnung" varchar,
  	"wert" varchar,
  	"zusatz" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_eckdaten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_schnellwahl_kacheln" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"symbol" "enum_pages_blocks_lb_schnellwahl_kacheln_symbol",
  	"text" varchar,
  	"link" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_schnellwahl" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_rundbilder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar,
  	"knopf_art" "enum_pages_blocks_lb_rundbilder_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_programm_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_programm" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_vertrauen_schilder" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_vertrauen_punkte" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_vertrauen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"knopf_art" "enum_pages_blocks_lb_vertrauen_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"block_name" varchar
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
  
  CREATE TABLE "pages_blocks_lb_einladungen_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"text" varchar,
  	"knopf_art" "enum_pages_blocks_lb_einladungen_karten_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar
  );
  
  CREATE TABLE "pages_blocks_lb_einladungen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_seitenkopf" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"notruf" boolean,
  	"bild_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_zweispaltig_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_zweispaltig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"farbe" "enum__pages_v_blocks_lb_zweispaltig_farbe" DEFAULT 'hell',
  	"text_rechts" varchar,
  	"bild_id" integer,
  	"kontakt" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_zitat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"zusatz" varchar,
  	"knopf_art" "enum__pages_v_blocks_lb_zitat_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_aufklappen_fragen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"frage" varchar,
  	"antwort" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_aufklappen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_weiter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_beitrag" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_konto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_live_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"ab" varchar,
  	"zeit" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_live" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hinweis" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_postkarte_saetze" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_postkarte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"hinweis" varchar,
  	"_uuid" varchar,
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
  
  CREATE TABLE "_pages_v_blocks_lb_leute" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_eckdaten_eintraege" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"bezeichnung" varchar,
  	"wert" varchar,
  	"zusatz" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_eckdaten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_schnellwahl_kacheln" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"symbol" "enum__pages_v_blocks_lb_schnellwahl_kacheln_symbol",
  	"text" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_schnellwahl" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_rundbilder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar,
  	"knopf_art" "enum__pages_v_blocks_lb_rundbilder_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_programm_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_programm" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"schild" varchar,
  	"titel" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_vertrauen_schilder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_vertrauen_punkte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_vertrauen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"knopf_art" "enum__pages_v_blocks_lb_vertrauen_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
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
  
  CREATE TABLE "_pages_v_blocks_lb_einladungen_karten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"bild_id" integer,
  	"text" varchar,
  	"knopf_art" "enum__pages_v_blocks_lb_einladungen_karten_knopf_art" DEFAULT 'keiner',
  	"knopf_text" varchar,
  	"knopf_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_einladungen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "header_menue_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_menue" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar
  );
  
  CREATE TABLE "footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_karten" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_text" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_karten" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "titel" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_lb_text" ALTER COLUMN "anker" DROP DEFAULT;
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "kranz_rechts" varchar;
  ALTER TABLE "pages_blocks_lb_hero" ADD COLUMN "kranz_links" varchar;
  ALTER TABLE "pages_blocks_lb_termine_termine" ADD COLUMN "hervorheben" boolean;
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "schild" varchar;
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "darstellung" "enum_pages_blocks_lb_termine_darstellung" DEFAULT 'liste';
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "anmelde_knopf" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "knopf_art" "enum_pages_blocks_lb_termine_knopf_art" DEFAULT 'keiner';
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "knopf_text" varchar;
  ALTER TABLE "pages_blocks_lb_termine" ADD COLUMN "knopf_link" varchar;
  ALTER TABLE "pages_blocks_lb_karten_karten" ADD COLUMN "symbol" "enum_pages_blocks_lb_karten_karten_symbol";
  ALTER TABLE "pages_blocks_lb_karten_karten" ADD COLUMN "ton" "enum_pages_blocks_lb_karten_karten_ton" DEFAULT 'weiss';
  ALTER TABLE "pages_blocks_lb_karten" ADD COLUMN "farbe" "enum_pages_blocks_lb_karten_farbe" DEFAULT 'blatt';
  ALTER TABLE "pages_blocks_lb_karten" ADD COLUMN "spalten" "enum_pages_blocks_lb_karten_spalten" DEFAULT 'drei';
  ALTER TABLE "pages_blocks_lb_karten" ADD COLUMN "fussnote" varchar;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD COLUMN "kurz" varchar;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD COLUMN "bild_id" integer;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD COLUMN "merk_titel" varchar;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD COLUMN "merk_text" varchar;
  ALTER TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" ADD COLUMN "hinweis" varchar;
  ALTER TABLE "pages_blocks_lb_faq_fragen" ADD COLUMN "suchworte" varchar;
  ALTER TABLE "pages_blocks_lb_downloads" ADD COLUMN "farbe" "enum_pages_blocks_lb_downloads_farbe" DEFAULT 'hell';
  ALTER TABLE "pages" ADD COLUMN "vorschau_text" varchar;
  ALTER TABLE "pages" ADD COLUMN "vorschau_bild_id" integer;
  ALTER TABLE "pages" ADD COLUMN "vorschau_suchworte" varchar;
  ALTER TABLE "pages_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "kranz_rechts" varchar;
  ALTER TABLE "_pages_v_blocks_lb_hero" ADD COLUMN "kranz_links" varchar;
  ALTER TABLE "_pages_v_blocks_lb_termine_termine" ADD COLUMN "hervorheben" boolean;
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "schild" varchar;
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "darstellung" "enum__pages_v_blocks_lb_termine_darstellung" DEFAULT 'liste';
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "anmelde_knopf" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "knopf_art" "enum__pages_v_blocks_lb_termine_knopf_art" DEFAULT 'keiner';
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "knopf_text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_termine" ADD COLUMN "knopf_link" varchar;
  ALTER TABLE "_pages_v_blocks_lb_karten_karten" ADD COLUMN "symbol" "enum__pages_v_blocks_lb_karten_karten_symbol";
  ALTER TABLE "_pages_v_blocks_lb_karten_karten" ADD COLUMN "ton" "enum__pages_v_blocks_lb_karten_karten_ton" DEFAULT 'weiss';
  ALTER TABLE "_pages_v_blocks_lb_karten" ADD COLUMN "farbe" "enum__pages_v_blocks_lb_karten_farbe" DEFAULT 'blatt';
  ALTER TABLE "_pages_v_blocks_lb_karten" ADD COLUMN "spalten" "enum__pages_v_blocks_lb_karten_spalten" DEFAULT 'drei';
  ALTER TABLE "_pages_v_blocks_lb_karten" ADD COLUMN "fussnote" varchar;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD COLUMN "kurz" varchar;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD COLUMN "bild_id" integer;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD COLUMN "merk_titel" varchar;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD COLUMN "merk_text" varchar;
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" ADD COLUMN "hinweis" varchar;
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" ADD COLUMN "suchworte" varchar;
  ALTER TABLE "_pages_v_blocks_lb_downloads" ADD COLUMN "farbe" "enum__pages_v_blocks_lb_downloads_farbe" DEFAULT 'hell';
  ALTER TABLE "_pages_v" ADD COLUMN "version_vorschau_text" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_vorschau_bild_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_vorschau_suchworte" varchar;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "lager" ADD COLUMN "email" varchar DEFAULT 'leitung@zeltlager-syke.de' NOT NULL;
  ALTER TABLE "lager" ADD COLUMN "notfallnummer" varchar;
  ALTER TABLE "lager" ADD COLUMN "knopf_vorher" varchar DEFAULT 'Bescheid bekommen';
  ALTER TABLE "lager" ADD COLUMN "knopf_offen" varchar DEFAULT 'Kind anmelden';
  ALTER TABLE "lager" ADD COLUMN "preise_erstes" numeric DEFAULT 130 NOT NULL;
  ALTER TABLE "lager" ADD COLUMN "preise_zweites" numeric DEFAULT 120 NOT NULL;
  ALTER TABLE "lager" ADD COLUMN "preise_weitere" numeric DEFAULT 105 NOT NULL;
  ALTER TABLE "header" ADD COLUMN "leiste_text" varchar DEFAULT 'Fragen';
  ALTER TABLE "header" ADD COLUMN "leiste_link" varchar DEFAULT '/fragen';
  ALTER TABLE "footer" ADD COLUMN "titel" varchar DEFAULT 'Bis zum Sommer!';
  ALTER TABLE "footer" ADD COLUMN "anschrift" varchar;
  ALTER TABLE "pages_blocks_lb_seitenkopf" ADD CONSTRAINT "pages_blocks_lb_seitenkopf_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_seitenkopf" ADD CONSTRAINT "pages_blocks_lb_seitenkopf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_zweispaltig_fragen" ADD CONSTRAINT "pages_blocks_lb_zweispaltig_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_zweispaltig"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_zweispaltig" ADD CONSTRAINT "pages_blocks_lb_zweispaltig_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_zweispaltig" ADD CONSTRAINT "pages_blocks_lb_zweispaltig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_zitat" ADD CONSTRAINT "pages_blocks_lb_zitat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_aufklappen_fragen" ADD CONSTRAINT "pages_blocks_lb_aufklappen_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_aufklappen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_aufklappen" ADD CONSTRAINT "pages_blocks_lb_aufklappen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_weiter" ADD CONSTRAINT "pages_blocks_lb_weiter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_beitrag" ADD CONSTRAINT "pages_blocks_lb_beitrag_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_konto" ADD CONSTRAINT "pages_blocks_lb_konto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_live_eintraege" ADD CONSTRAINT "pages_blocks_lb_live_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_live"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_live" ADD CONSTRAINT "pages_blocks_lb_live_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_postkarte_saetze" ADD CONSTRAINT "pages_blocks_lb_postkarte_saetze_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_postkarte"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_postkarte" ADD CONSTRAINT "pages_blocks_lb_postkarte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_leute_leute" ADD CONSTRAINT "pages_blocks_lb_leute_leute_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_leute_leute" ADD CONSTRAINT "pages_blocks_lb_leute_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_leute"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_leute" ADD CONSTRAINT "pages_blocks_lb_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_eckdaten_eintraege" ADD CONSTRAINT "pages_blocks_lb_eckdaten_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_eckdaten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_eckdaten" ADD CONSTRAINT "pages_blocks_lb_eckdaten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_schnellwahl_kacheln" ADD CONSTRAINT "pages_blocks_lb_schnellwahl_kacheln_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_schnellwahl"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_schnellwahl" ADD CONSTRAINT "pages_blocks_lb_schnellwahl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_rundbilder" ADD CONSTRAINT "pages_blocks_lb_rundbilder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_programm_karten" ADD CONSTRAINT "pages_blocks_lb_programm_karten_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_programm_karten" ADD CONSTRAINT "pages_blocks_lb_programm_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_programm"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_programm" ADD CONSTRAINT "pages_blocks_lb_programm_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_vertrauen_schilder" ADD CONSTRAINT "pages_blocks_lb_vertrauen_schilder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_vertrauen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_vertrauen_punkte" ADD CONSTRAINT "pages_blocks_lb_vertrauen_punkte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_vertrauen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_vertrauen" ADD CONSTRAINT "pages_blocks_lb_vertrauen_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_vertrauen" ADD CONSTRAINT "pages_blocks_lb_vertrauen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan_orte" ADD CONSTRAINT "pages_blocks_lb_plan_orte_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan_orte" ADD CONSTRAINT "pages_blocks_lb_plan_orte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan" ADD CONSTRAINT "pages_blocks_lb_plan_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_plan" ADD CONSTRAINT "pages_blocks_lb_plan_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_einladungen_karten" ADD CONSTRAINT "pages_blocks_lb_einladungen_karten_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_einladungen_karten" ADD CONSTRAINT "pages_blocks_lb_einladungen_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_lb_einladungen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_lb_einladungen" ADD CONSTRAINT "pages_blocks_lb_einladungen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_seitenkopf" ADD CONSTRAINT "_pages_v_blocks_lb_seitenkopf_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_seitenkopf" ADD CONSTRAINT "_pages_v_blocks_lb_seitenkopf_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_zweispaltig_fragen" ADD CONSTRAINT "_pages_v_blocks_lb_zweispaltig_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_zweispaltig"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_zweispaltig" ADD CONSTRAINT "_pages_v_blocks_lb_zweispaltig_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_zweispaltig" ADD CONSTRAINT "_pages_v_blocks_lb_zweispaltig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_zitat" ADD CONSTRAINT "_pages_v_blocks_lb_zitat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_aufklappen_fragen" ADD CONSTRAINT "_pages_v_blocks_lb_aufklappen_fragen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_aufklappen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_aufklappen" ADD CONSTRAINT "_pages_v_blocks_lb_aufklappen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_weiter" ADD CONSTRAINT "_pages_v_blocks_lb_weiter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_beitrag" ADD CONSTRAINT "_pages_v_blocks_lb_beitrag_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_konto" ADD CONSTRAINT "_pages_v_blocks_lb_konto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_live_eintraege" ADD CONSTRAINT "_pages_v_blocks_lb_live_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_live"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_live" ADD CONSTRAINT "_pages_v_blocks_lb_live_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_postkarte_saetze" ADD CONSTRAINT "_pages_v_blocks_lb_postkarte_saetze_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_postkarte"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_postkarte" ADD CONSTRAINT "_pages_v_blocks_lb_postkarte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" ADD CONSTRAINT "_pages_v_blocks_lb_leute_leute_foto_id_media_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" ADD CONSTRAINT "_pages_v_blocks_lb_leute_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_leute"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_leute" ADD CONSTRAINT "_pages_v_blocks_lb_leute_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_eckdaten_eintraege" ADD CONSTRAINT "_pages_v_blocks_lb_eckdaten_eintraege_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_eckdaten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_eckdaten" ADD CONSTRAINT "_pages_v_blocks_lb_eckdaten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_schnellwahl_kacheln" ADD CONSTRAINT "_pages_v_blocks_lb_schnellwahl_kacheln_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_schnellwahl"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_schnellwahl" ADD CONSTRAINT "_pages_v_blocks_lb_schnellwahl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_rundbilder" ADD CONSTRAINT "_pages_v_blocks_lb_rundbilder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_programm_karten" ADD CONSTRAINT "_pages_v_blocks_lb_programm_karten_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_programm_karten" ADD CONSTRAINT "_pages_v_blocks_lb_programm_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_programm"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_programm" ADD CONSTRAINT "_pages_v_blocks_lb_programm_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen_schilder" ADD CONSTRAINT "_pages_v_blocks_lb_vertrauen_schilder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_vertrauen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen_punkte" ADD CONSTRAINT "_pages_v_blocks_lb_vertrauen_punkte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_vertrauen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen" ADD CONSTRAINT "_pages_v_blocks_lb_vertrauen_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen" ADD CONSTRAINT "_pages_v_blocks_lb_vertrauen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" ADD CONSTRAINT "_pages_v_blocks_lb_plan_orte_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" ADD CONSTRAINT "_pages_v_blocks_lb_plan_orte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_plan"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan" ADD CONSTRAINT "_pages_v_blocks_lb_plan_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_plan" ADD CONSTRAINT "_pages_v_blocks_lb_plan_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_einladungen_karten" ADD CONSTRAINT "_pages_v_blocks_lb_einladungen_karten_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_einladungen_karten" ADD CONSTRAINT "_pages_v_blocks_lb_einladungen_karten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_lb_einladungen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_einladungen" ADD CONSTRAINT "_pages_v_blocks_lb_einladungen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_menue_links" ADD CONSTRAINT "header_menue_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_menue"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_menue" ADD CONSTRAINT "header_menue_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_links" ADD CONSTRAINT "footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_seitenkopf_order_idx" ON "pages_blocks_lb_seitenkopf" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_seitenkopf_parent_id_idx" ON "pages_blocks_lb_seitenkopf" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_seitenkopf_path_idx" ON "pages_blocks_lb_seitenkopf" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_seitenkopf_bild_idx" ON "pages_blocks_lb_seitenkopf" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_zweispaltig_fragen_order_idx" ON "pages_blocks_lb_zweispaltig_fragen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_zweispaltig_fragen_parent_id_idx" ON "pages_blocks_lb_zweispaltig_fragen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_zweispaltig_order_idx" ON "pages_blocks_lb_zweispaltig" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_zweispaltig_parent_id_idx" ON "pages_blocks_lb_zweispaltig" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_zweispaltig_path_idx" ON "pages_blocks_lb_zweispaltig" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_zweispaltig_bild_idx" ON "pages_blocks_lb_zweispaltig" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_zitat_order_idx" ON "pages_blocks_lb_zitat" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_zitat_parent_id_idx" ON "pages_blocks_lb_zitat" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_zitat_path_idx" ON "pages_blocks_lb_zitat" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_aufklappen_fragen_order_idx" ON "pages_blocks_lb_aufklappen_fragen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_aufklappen_fragen_parent_id_idx" ON "pages_blocks_lb_aufklappen_fragen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_aufklappen_order_idx" ON "pages_blocks_lb_aufklappen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_aufklappen_parent_id_idx" ON "pages_blocks_lb_aufklappen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_aufklappen_path_idx" ON "pages_blocks_lb_aufklappen" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_weiter_order_idx" ON "pages_blocks_lb_weiter" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_weiter_parent_id_idx" ON "pages_blocks_lb_weiter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_weiter_path_idx" ON "pages_blocks_lb_weiter" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_beitrag_order_idx" ON "pages_blocks_lb_beitrag" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_beitrag_parent_id_idx" ON "pages_blocks_lb_beitrag" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_beitrag_path_idx" ON "pages_blocks_lb_beitrag" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_konto_order_idx" ON "pages_blocks_lb_konto" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_konto_parent_id_idx" ON "pages_blocks_lb_konto" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_konto_path_idx" ON "pages_blocks_lb_konto" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_live_eintraege_order_idx" ON "pages_blocks_lb_live_eintraege" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_live_eintraege_parent_id_idx" ON "pages_blocks_lb_live_eintraege" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_live_order_idx" ON "pages_blocks_lb_live" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_live_parent_id_idx" ON "pages_blocks_lb_live" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_live_path_idx" ON "pages_blocks_lb_live" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_postkarte_saetze_order_idx" ON "pages_blocks_lb_postkarte_saetze" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_postkarte_saetze_parent_id_idx" ON "pages_blocks_lb_postkarte_saetze" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_postkarte_order_idx" ON "pages_blocks_lb_postkarte" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_postkarte_parent_id_idx" ON "pages_blocks_lb_postkarte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_postkarte_path_idx" ON "pages_blocks_lb_postkarte" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_leute_leute_order_idx" ON "pages_blocks_lb_leute_leute" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_leute_leute_parent_id_idx" ON "pages_blocks_lb_leute_leute" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_leute_leute_foto_idx" ON "pages_blocks_lb_leute_leute" USING btree ("foto_id");
  CREATE INDEX "pages_blocks_lb_leute_order_idx" ON "pages_blocks_lb_leute" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_leute_parent_id_idx" ON "pages_blocks_lb_leute" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_leute_path_idx" ON "pages_blocks_lb_leute" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_eckdaten_eintraege_order_idx" ON "pages_blocks_lb_eckdaten_eintraege" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_eckdaten_eintraege_parent_id_idx" ON "pages_blocks_lb_eckdaten_eintraege" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_eckdaten_order_idx" ON "pages_blocks_lb_eckdaten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_eckdaten_parent_id_idx" ON "pages_blocks_lb_eckdaten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_eckdaten_path_idx" ON "pages_blocks_lb_eckdaten" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_schnellwahl_kacheln_order_idx" ON "pages_blocks_lb_schnellwahl_kacheln" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_schnellwahl_kacheln_parent_id_idx" ON "pages_blocks_lb_schnellwahl_kacheln" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_schnellwahl_order_idx" ON "pages_blocks_lb_schnellwahl" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_schnellwahl_parent_id_idx" ON "pages_blocks_lb_schnellwahl" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_schnellwahl_path_idx" ON "pages_blocks_lb_schnellwahl" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_rundbilder_order_idx" ON "pages_blocks_lb_rundbilder" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_rundbilder_parent_id_idx" ON "pages_blocks_lb_rundbilder" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_rundbilder_path_idx" ON "pages_blocks_lb_rundbilder" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_programm_karten_order_idx" ON "pages_blocks_lb_programm_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_programm_karten_parent_id_idx" ON "pages_blocks_lb_programm_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_programm_karten_bild_idx" ON "pages_blocks_lb_programm_karten" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_programm_order_idx" ON "pages_blocks_lb_programm" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_programm_parent_id_idx" ON "pages_blocks_lb_programm" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_programm_path_idx" ON "pages_blocks_lb_programm" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_vertrauen_schilder_order_idx" ON "pages_blocks_lb_vertrauen_schilder" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_vertrauen_schilder_parent_id_idx" ON "pages_blocks_lb_vertrauen_schilder" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_vertrauen_punkte_order_idx" ON "pages_blocks_lb_vertrauen_punkte" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_vertrauen_punkte_parent_id_idx" ON "pages_blocks_lb_vertrauen_punkte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_vertrauen_order_idx" ON "pages_blocks_lb_vertrauen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_vertrauen_parent_id_idx" ON "pages_blocks_lb_vertrauen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_vertrauen_path_idx" ON "pages_blocks_lb_vertrauen" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_vertrauen_bild_idx" ON "pages_blocks_lb_vertrauen" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_plan_orte_order_idx" ON "pages_blocks_lb_plan_orte" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_plan_orte_parent_id_idx" ON "pages_blocks_lb_plan_orte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_plan_orte_bild_idx" ON "pages_blocks_lb_plan_orte" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_plan_order_idx" ON "pages_blocks_lb_plan" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_plan_parent_id_idx" ON "pages_blocks_lb_plan" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_plan_path_idx" ON "pages_blocks_lb_plan" USING btree ("_path");
  CREATE INDEX "pages_blocks_lb_plan_bild_idx" ON "pages_blocks_lb_plan" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_einladungen_karten_order_idx" ON "pages_blocks_lb_einladungen_karten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_einladungen_karten_parent_id_idx" ON "pages_blocks_lb_einladungen_karten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_einladungen_karten_bild_idx" ON "pages_blocks_lb_einladungen_karten" USING btree ("bild_id");
  CREATE INDEX "pages_blocks_lb_einladungen_order_idx" ON "pages_blocks_lb_einladungen" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_einladungen_parent_id_idx" ON "pages_blocks_lb_einladungen" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_einladungen_path_idx" ON "pages_blocks_lb_einladungen" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_seitenkopf_order_idx" ON "_pages_v_blocks_lb_seitenkopf" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_seitenkopf_parent_id_idx" ON "_pages_v_blocks_lb_seitenkopf" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_seitenkopf_path_idx" ON "_pages_v_blocks_lb_seitenkopf" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_seitenkopf_bild_idx" ON "_pages_v_blocks_lb_seitenkopf" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_fragen_order_idx" ON "_pages_v_blocks_lb_zweispaltig_fragen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_fragen_parent_id_idx" ON "_pages_v_blocks_lb_zweispaltig_fragen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_order_idx" ON "_pages_v_blocks_lb_zweispaltig" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_parent_id_idx" ON "_pages_v_blocks_lb_zweispaltig" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_path_idx" ON "_pages_v_blocks_lb_zweispaltig" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_zweispaltig_bild_idx" ON "_pages_v_blocks_lb_zweispaltig" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_zitat_order_idx" ON "_pages_v_blocks_lb_zitat" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_zitat_parent_id_idx" ON "_pages_v_blocks_lb_zitat" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_zitat_path_idx" ON "_pages_v_blocks_lb_zitat" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_aufklappen_fragen_order_idx" ON "_pages_v_blocks_lb_aufklappen_fragen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_aufklappen_fragen_parent_id_idx" ON "_pages_v_blocks_lb_aufklappen_fragen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_aufklappen_order_idx" ON "_pages_v_blocks_lb_aufklappen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_aufklappen_parent_id_idx" ON "_pages_v_blocks_lb_aufklappen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_aufklappen_path_idx" ON "_pages_v_blocks_lb_aufklappen" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_weiter_order_idx" ON "_pages_v_blocks_lb_weiter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_weiter_parent_id_idx" ON "_pages_v_blocks_lb_weiter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_weiter_path_idx" ON "_pages_v_blocks_lb_weiter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_beitrag_order_idx" ON "_pages_v_blocks_lb_beitrag" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_beitrag_parent_id_idx" ON "_pages_v_blocks_lb_beitrag" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_beitrag_path_idx" ON "_pages_v_blocks_lb_beitrag" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_konto_order_idx" ON "_pages_v_blocks_lb_konto" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_konto_parent_id_idx" ON "_pages_v_blocks_lb_konto" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_konto_path_idx" ON "_pages_v_blocks_lb_konto" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_live_eintraege_order_idx" ON "_pages_v_blocks_lb_live_eintraege" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_live_eintraege_parent_id_idx" ON "_pages_v_blocks_lb_live_eintraege" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_live_order_idx" ON "_pages_v_blocks_lb_live" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_live_parent_id_idx" ON "_pages_v_blocks_lb_live" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_live_path_idx" ON "_pages_v_blocks_lb_live" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_postkarte_saetze_order_idx" ON "_pages_v_blocks_lb_postkarte_saetze" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_postkarte_saetze_parent_id_idx" ON "_pages_v_blocks_lb_postkarte_saetze" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_postkarte_order_idx" ON "_pages_v_blocks_lb_postkarte" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_postkarte_parent_id_idx" ON "_pages_v_blocks_lb_postkarte" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_postkarte_path_idx" ON "_pages_v_blocks_lb_postkarte" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_order_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_parent_id_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_leute_leute_foto_idx" ON "_pages_v_blocks_lb_leute_leute" USING btree ("foto_id");
  CREATE INDEX "_pages_v_blocks_lb_leute_order_idx" ON "_pages_v_blocks_lb_leute" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_leute_parent_id_idx" ON "_pages_v_blocks_lb_leute" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_leute_path_idx" ON "_pages_v_blocks_lb_leute" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_eckdaten_eintraege_order_idx" ON "_pages_v_blocks_lb_eckdaten_eintraege" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_eckdaten_eintraege_parent_id_idx" ON "_pages_v_blocks_lb_eckdaten_eintraege" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_eckdaten_order_idx" ON "_pages_v_blocks_lb_eckdaten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_eckdaten_parent_id_idx" ON "_pages_v_blocks_lb_eckdaten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_eckdaten_path_idx" ON "_pages_v_blocks_lb_eckdaten" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_schnellwahl_kacheln_order_idx" ON "_pages_v_blocks_lb_schnellwahl_kacheln" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_schnellwahl_kacheln_parent_id_idx" ON "_pages_v_blocks_lb_schnellwahl_kacheln" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_schnellwahl_order_idx" ON "_pages_v_blocks_lb_schnellwahl" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_schnellwahl_parent_id_idx" ON "_pages_v_blocks_lb_schnellwahl" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_schnellwahl_path_idx" ON "_pages_v_blocks_lb_schnellwahl" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_rundbilder_order_idx" ON "_pages_v_blocks_lb_rundbilder" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_rundbilder_parent_id_idx" ON "_pages_v_blocks_lb_rundbilder" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_rundbilder_path_idx" ON "_pages_v_blocks_lb_rundbilder" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_programm_karten_order_idx" ON "_pages_v_blocks_lb_programm_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_programm_karten_parent_id_idx" ON "_pages_v_blocks_lb_programm_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_programm_karten_bild_idx" ON "_pages_v_blocks_lb_programm_karten" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_programm_order_idx" ON "_pages_v_blocks_lb_programm" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_programm_parent_id_idx" ON "_pages_v_blocks_lb_programm" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_programm_path_idx" ON "_pages_v_blocks_lb_programm" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_schilder_order_idx" ON "_pages_v_blocks_lb_vertrauen_schilder" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_schilder_parent_id_idx" ON "_pages_v_blocks_lb_vertrauen_schilder" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_punkte_order_idx" ON "_pages_v_blocks_lb_vertrauen_punkte" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_punkte_parent_id_idx" ON "_pages_v_blocks_lb_vertrauen_punkte" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_order_idx" ON "_pages_v_blocks_lb_vertrauen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_parent_id_idx" ON "_pages_v_blocks_lb_vertrauen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_path_idx" ON "_pages_v_blocks_lb_vertrauen" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_vertrauen_bild_idx" ON "_pages_v_blocks_lb_vertrauen" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_order_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_parent_id_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_orte_bild_idx" ON "_pages_v_blocks_lb_plan_orte" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_order_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_plan_parent_id_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_plan_path_idx" ON "_pages_v_blocks_lb_plan" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_plan_bild_idx" ON "_pages_v_blocks_lb_plan" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_karten_order_idx" ON "_pages_v_blocks_lb_einladungen_karten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_karten_parent_id_idx" ON "_pages_v_blocks_lb_einladungen_karten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_karten_bild_idx" ON "_pages_v_blocks_lb_einladungen_karten" USING btree ("bild_id");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_order_idx" ON "_pages_v_blocks_lb_einladungen" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_parent_id_idx" ON "_pages_v_blocks_lb_einladungen" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_einladungen_path_idx" ON "_pages_v_blocks_lb_einladungen" USING btree ("_path");
  CREATE INDEX "header_menue_links_order_idx" ON "header_menue_links" USING btree ("_order");
  CREATE INDEX "header_menue_links_parent_id_idx" ON "header_menue_links" USING btree ("_parent_id");
  CREATE INDEX "header_menue_order_idx" ON "header_menue" USING btree ("_order");
  CREATE INDEX "header_menue_parent_id_idx" ON "header_menue" USING btree ("_parent_id");
  CREATE INDEX "footer_links_order_idx" ON "footer_links" USING btree ("_order");
  CREATE INDEX "footer_links_parent_id_idx" ON "footer_links" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_media_id_idx" ON "footer_rels" USING btree ("media_id");
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" ADD CONSTRAINT "pages_blocks_lb_tagesablauf_eintraege_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_vorschau_bild_id_media_id_fk" FOREIGN KEY ("vorschau_bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" ADD CONSTRAINT "_pages_v_blocks_lb_tagesablauf_eintraege_bild_id_media_id_fk" FOREIGN KEY ("bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_vorschau_bild_id_media_id_fk" FOREIGN KEY ("version_vorschau_bild_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_tagesablauf_eintraege_bild_idx" ON "pages_blocks_lb_tagesablauf_eintraege" USING btree ("bild_id");
  CREATE INDEX "pages_vorschau_vorschau_bild_idx" ON "pages" USING btree ("vorschau_bild_id");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_lb_tagesablauf_eintraege_bild_idx" ON "_pages_v_blocks_lb_tagesablauf_eintraege" USING btree ("bild_id");
  CREATE INDEX "_pages_v_version_vorschau_version_vorschau_bild_idx" ON "_pages_v" USING btree ("version_vorschau_bild_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_lb_seitenkopf" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_zweispaltig_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_zweispaltig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_zitat" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_aufklappen_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_aufklappen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_weiter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_beitrag" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_konto" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_live_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_live" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_postkarte_saetze" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_postkarte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_leute_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_eckdaten_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_eckdaten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_schnellwahl_kacheln" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_schnellwahl" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_rundbilder" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_programm_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_programm" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_vertrauen_schilder" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_vertrauen_punkte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_vertrauen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_plan_orte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_plan" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_einladungen_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lb_einladungen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_seitenkopf" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_zweispaltig_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_zweispaltig" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_zitat" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_aufklappen_fragen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_aufklappen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_weiter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_beitrag" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_konto" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_live_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_live" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_postkarte_saetze" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_postkarte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_leute_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_leute" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_eckdaten_eintraege" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_eckdaten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_schnellwahl_kacheln" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_schnellwahl" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_rundbilder" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_programm_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_programm" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen_schilder" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen_punkte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_vertrauen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_plan_orte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_plan" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_einladungen_karten" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lb_einladungen" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_menue_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_menue" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_lb_seitenkopf" CASCADE;
  DROP TABLE "pages_blocks_lb_zweispaltig_fragen" CASCADE;
  DROP TABLE "pages_blocks_lb_zweispaltig" CASCADE;
  DROP TABLE "pages_blocks_lb_zitat" CASCADE;
  DROP TABLE "pages_blocks_lb_aufklappen_fragen" CASCADE;
  DROP TABLE "pages_blocks_lb_aufklappen" CASCADE;
  DROP TABLE "pages_blocks_lb_weiter" CASCADE;
  DROP TABLE "pages_blocks_lb_beitrag" CASCADE;
  DROP TABLE "pages_blocks_lb_konto" CASCADE;
  DROP TABLE "pages_blocks_lb_live_eintraege" CASCADE;
  DROP TABLE "pages_blocks_lb_live" CASCADE;
  DROP TABLE "pages_blocks_lb_postkarte_saetze" CASCADE;
  DROP TABLE "pages_blocks_lb_postkarte" CASCADE;
  DROP TABLE "pages_blocks_lb_leute_leute" CASCADE;
  DROP TABLE "pages_blocks_lb_leute" CASCADE;
  DROP TABLE "pages_blocks_lb_eckdaten_eintraege" CASCADE;
  DROP TABLE "pages_blocks_lb_eckdaten" CASCADE;
  DROP TABLE "pages_blocks_lb_schnellwahl_kacheln" CASCADE;
  DROP TABLE "pages_blocks_lb_schnellwahl" CASCADE;
  DROP TABLE "pages_blocks_lb_rundbilder" CASCADE;
  DROP TABLE "pages_blocks_lb_programm_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_programm" CASCADE;
  DROP TABLE "pages_blocks_lb_vertrauen_schilder" CASCADE;
  DROP TABLE "pages_blocks_lb_vertrauen_punkte" CASCADE;
  DROP TABLE "pages_blocks_lb_vertrauen" CASCADE;
  DROP TABLE "pages_blocks_lb_plan_orte" CASCADE;
  DROP TABLE "pages_blocks_lb_plan" CASCADE;
  DROP TABLE "pages_blocks_lb_einladungen_karten" CASCADE;
  DROP TABLE "pages_blocks_lb_einladungen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_seitenkopf" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_zweispaltig_fragen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_zweispaltig" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_zitat" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_aufklappen_fragen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_aufklappen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_weiter" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_beitrag" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_konto" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_live_eintraege" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_live" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_postkarte_saetze" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_postkarte" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_leute_leute" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_leute" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_eckdaten_eintraege" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_eckdaten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_schnellwahl_kacheln" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_schnellwahl" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_rundbilder" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_programm_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_programm" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_vertrauen_schilder" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_vertrauen_punkte" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_vertrauen" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_plan_orte" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_plan" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_einladungen_karten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_einladungen" CASCADE;
  DROP TABLE "header_menue_links" CASCADE;
  DROP TABLE "header_menue" CASCADE;
  DROP TABLE "footer_links" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DROP CONSTRAINT "pages_blocks_lb_tagesablauf_eintraege_bild_id_media_id_fk";
  
  ALTER TABLE "pages" DROP CONSTRAINT "pages_vorschau_bild_id_media_id_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_media_fk";
  
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DROP CONSTRAINT "_pages_v_blocks_lb_tagesablauf_eintraege_bild_id_media_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_vorschau_bild_id_media_id_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_media_fk";
  
  DROP INDEX "pages_blocks_lb_tagesablauf_eintraege_bild_idx";
  DROP INDEX "pages_vorschau_vorschau_bild_idx";
  DROP INDEX "pages_rels_media_id_idx";
  DROP INDEX "_pages_v_blocks_lb_tagesablauf_eintraege_bild_idx";
  DROP INDEX "_pages_v_version_vorschau_version_vorschau_bild_idx";
  DROP INDEX "_pages_v_rels_media_id_idx";
  ALTER TABLE "pages_blocks_lb_karten" ALTER COLUMN "anker" SET DEFAULT 'infos';
  ALTER TABLE "pages_blocks_lb_text" ALTER COLUMN "anker" SET DEFAULT 'text';
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "anker" SET DEFAULT 'termine';
  ALTER TABLE "pages_blocks_lb_termine" ALTER COLUMN "titel" SET DEFAULT 'Wichtige Termine';
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "anker" SET DEFAULT 'dokumente';
  ALTER TABLE "pages_blocks_lb_downloads" ALTER COLUMN "titel" SET DEFAULT 'Dokumente zum Herunterladen';
  ALTER TABLE "pages_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Zeltlager Syke: da wo man Abenteuer erlebt';
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "anker" SET DEFAULT 'neuigkeiten';
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ALTER COLUMN "titel" SET DEFAULT 'Neuigkeiten aus dem Lager';
  ALTER TABLE "_pages_v_blocks_lb_karten" ALTER COLUMN "anker" SET DEFAULT 'infos';
  ALTER TABLE "_pages_v_blocks_lb_text" ALTER COLUMN "anker" SET DEFAULT 'text';
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "anker" SET DEFAULT 'termine';
  ALTER TABLE "_pages_v_blocks_lb_termine" ALTER COLUMN "titel" SET DEFAULT 'Wichtige Termine';
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "anker" SET DEFAULT 'dokumente';
  ALTER TABLE "_pages_v_blocks_lb_downloads" ALTER COLUMN "titel" SET DEFAULT 'Dokumente zum Herunterladen';
  ALTER TABLE "_pages_v_blocks_lb_hero" ALTER COLUMN "titel" SET DEFAULT 'Zeltlager Syke: da wo man Abenteuer erlebt';
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "anker" SET DEFAULT 'neuigkeiten';
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ALTER COLUMN "titel" SET DEFAULT 'Neuigkeiten aus dem Lager';
  ALTER TABLE "pages_blocks_lb_karten_karten" DROP COLUMN "symbol";
  ALTER TABLE "pages_blocks_lb_karten_karten" DROP COLUMN "ton";
  ALTER TABLE "pages_blocks_lb_karten" DROP COLUMN "farbe";
  ALTER TABLE "pages_blocks_lb_karten" DROP COLUMN "spalten";
  ALTER TABLE "pages_blocks_lb_karten" DROP COLUMN "fussnote";
  ALTER TABLE "pages_blocks_lb_termine_termine" DROP COLUMN "hervorheben";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "schild";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "darstellung";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "anmelde_knopf";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "knopf_art";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "knopf_text";
  ALTER TABLE "pages_blocks_lb_termine" DROP COLUMN "knopf_link";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DROP COLUMN "kurz";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DROP COLUMN "bild_id";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DROP COLUMN "merk_titel";
  ALTER TABLE "pages_blocks_lb_tagesablauf_eintraege" DROP COLUMN "merk_text";
  ALTER TABLE "pages_blocks_lb_packliste_kategorien_gegenstaende" DROP COLUMN "hinweis";
  ALTER TABLE "pages_blocks_lb_faq_fragen" DROP COLUMN "suchworte";
  ALTER TABLE "pages_blocks_lb_downloads" DROP COLUMN "farbe";
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "kranz_rechts";
  ALTER TABLE "pages_blocks_lb_hero" DROP COLUMN "kranz_links";
  ALTER TABLE "pages" DROP COLUMN "vorschau_text";
  ALTER TABLE "pages" DROP COLUMN "vorschau_bild_id";
  ALTER TABLE "pages" DROP COLUMN "vorschau_suchworte";
  ALTER TABLE "pages_rels" DROP COLUMN "media_id";
  ALTER TABLE "_pages_v_blocks_lb_karten_karten" DROP COLUMN "symbol";
  ALTER TABLE "_pages_v_blocks_lb_karten_karten" DROP COLUMN "ton";
  ALTER TABLE "_pages_v_blocks_lb_karten" DROP COLUMN "farbe";
  ALTER TABLE "_pages_v_blocks_lb_karten" DROP COLUMN "spalten";
  ALTER TABLE "_pages_v_blocks_lb_karten" DROP COLUMN "fussnote";
  ALTER TABLE "_pages_v_blocks_lb_termine_termine" DROP COLUMN "hervorheben";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "schild";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "darstellung";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "anmelde_knopf";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "knopf_art";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "knopf_text";
  ALTER TABLE "_pages_v_blocks_lb_termine" DROP COLUMN "knopf_link";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DROP COLUMN "kurz";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DROP COLUMN "bild_id";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DROP COLUMN "merk_titel";
  ALTER TABLE "_pages_v_blocks_lb_tagesablauf_eintraege" DROP COLUMN "merk_text";
  ALTER TABLE "_pages_v_blocks_lb_packliste_kategorien_gegenstaende" DROP COLUMN "hinweis";
  ALTER TABLE "_pages_v_blocks_lb_faq_fragen" DROP COLUMN "suchworte";
  ALTER TABLE "_pages_v_blocks_lb_downloads" DROP COLUMN "farbe";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "kranz_rechts";
  ALTER TABLE "_pages_v_blocks_lb_hero" DROP COLUMN "kranz_links";
  ALTER TABLE "_pages_v" DROP COLUMN "version_vorschau_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_vorschau_bild_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_vorschau_suchworte";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "media_id";
  ALTER TABLE "lager" DROP COLUMN "email";
  ALTER TABLE "lager" DROP COLUMN "notfallnummer";
  ALTER TABLE "lager" DROP COLUMN "knopf_vorher";
  ALTER TABLE "lager" DROP COLUMN "knopf_offen";
  ALTER TABLE "lager" DROP COLUMN "preise_erstes";
  ALTER TABLE "lager" DROP COLUMN "preise_zweites";
  ALTER TABLE "lager" DROP COLUMN "preise_weitere";
  ALTER TABLE "header" DROP COLUMN "leiste_text";
  ALTER TABLE "header" DROP COLUMN "leiste_link";
  ALTER TABLE "footer" DROP COLUMN "titel";
  ALTER TABLE "footer" DROP COLUMN "anschrift";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_karten_symbol";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_karten_ton";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_farbe";
  DROP TYPE "public"."enum_pages_blocks_lb_karten_spalten";
  DROP TYPE "public"."enum_pages_blocks_lb_zweispaltig_farbe";
  DROP TYPE "public"."enum_pages_blocks_lb_zitat_knopf_art";
  DROP TYPE "public"."enum_pages_blocks_lb_termine_darstellung";
  DROP TYPE "public"."enum_pages_blocks_lb_termine_knopf_art";
  DROP TYPE "public"."enum_pages_blocks_lb_downloads_farbe";
  DROP TYPE "public"."enum_pages_blocks_lb_schnellwahl_kacheln_symbol";
  DROP TYPE "public"."enum_pages_blocks_lb_rundbilder_knopf_art";
  DROP TYPE "public"."enum_pages_blocks_lb_vertrauen_knopf_art";
  DROP TYPE "public"."enum_pages_blocks_lb_einladungen_karten_knopf_art";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_karten_symbol";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_karten_ton";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_farbe";
  DROP TYPE "public"."enum__pages_v_blocks_lb_karten_spalten";
  DROP TYPE "public"."enum__pages_v_blocks_lb_zweispaltig_farbe";
  DROP TYPE "public"."enum__pages_v_blocks_lb_zitat_knopf_art";
  DROP TYPE "public"."enum__pages_v_blocks_lb_termine_darstellung";
  DROP TYPE "public"."enum__pages_v_blocks_lb_termine_knopf_art";
  DROP TYPE "public"."enum__pages_v_blocks_lb_downloads_farbe";
  DROP TYPE "public"."enum__pages_v_blocks_lb_schnellwahl_kacheln_symbol";
  DROP TYPE "public"."enum__pages_v_blocks_lb_rundbilder_knopf_art";
  DROP TYPE "public"."enum__pages_v_blocks_lb_vertrauen_knopf_art";
  DROP TYPE "public"."enum__pages_v_blocks_lb_einladungen_karten_knopf_art";`)
}
