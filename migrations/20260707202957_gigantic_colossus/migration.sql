CREATE TYPE "experience_level_enum" AS ENUM('Entry-level', 'Mid-level', 'Senior-level', 'Lead');--> statement-breakpoint
CREATE TYPE "job_type_enum" AS ENUM('Full-time', 'Part-time', 'Contract', 'Internship');--> statement-breakpoint
CREATE TABLE "job" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" varchar(255) NOT NULL,
	"title" varchar(255) NOT NULL,
	"company" varchar(255) NOT NULL,
	"location" varchar(255) NOT NULL,
	"job_type" "job_type_enum" NOT NULL,
	"experience_level" "experience_level_enum" NOT NULL,
	"salary" varchar(255),
	"description" text NOT NULL,
	"application_link" varchar NOT NULL,
	"posted_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "posts_table" DROP CONSTRAINT "posts_table_user_id_users_table_id_fkey";--> statement-breakpoint
DROP TABLE "posts_table";--> statement-breakpoint
DROP TABLE "users_table";