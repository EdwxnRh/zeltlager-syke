import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_lb_neuigkeiten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'neuigkeiten',
  	"handschrift" varchar DEFAULT 'frisch vom Zeltplatz',
  	"titel" varchar DEFAULT 'Neuigkeiten aus dem Lager',
  	"anzahl" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_lb_neuigkeiten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anker" varchar DEFAULT 'neuigkeiten',
  	"handschrift" varchar DEFAULT 'frisch vom Zeltplatz',
  	"titel" varchar DEFAULT 'Neuigkeiten aus dem Lager',
  	"anzahl" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_lb_neuigkeiten" ADD CONSTRAINT "pages_blocks_lb_neuigkeiten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_lb_neuigkeiten" ADD CONSTRAINT "_pages_v_blocks_lb_neuigkeiten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_lb_neuigkeiten_order_idx" ON "pages_blocks_lb_neuigkeiten" USING btree ("_order");
  CREATE INDEX "pages_blocks_lb_neuigkeiten_parent_id_idx" ON "pages_blocks_lb_neuigkeiten" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_lb_neuigkeiten_path_idx" ON "pages_blocks_lb_neuigkeiten" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_lb_neuigkeiten_order_idx" ON "_pages_v_blocks_lb_neuigkeiten" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_lb_neuigkeiten_parent_id_idx" ON "_pages_v_blocks_lb_neuigkeiten" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_lb_neuigkeiten_path_idx" ON "_pages_v_blocks_lb_neuigkeiten" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_lb_neuigkeiten" CASCADE;
  DROP TABLE "_pages_v_blocks_lb_neuigkeiten" CASCADE;`)
}
