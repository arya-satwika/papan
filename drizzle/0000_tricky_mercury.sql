CREATE TABLE "images" (
	"id" serial PRIMARY KEY NOT NULL,
	"fileName" text NOT NULL,
	"url" text NOT NULL,
	"authorId" serial NOT NULL,
	"uploadedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
