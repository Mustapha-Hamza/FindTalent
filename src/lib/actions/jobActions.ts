"use server";

import { db } from "@/lib/db";
import { jobsTable, NewJob } from "@/lib/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, desc, and } from "drizzle-orm";
import { jobFormSchema } from "@/lib/validator";
import { revalidatePath } from "next/cache";
import { error } from "console";
import { Andika } from "next/font/google";

type JobFormData = Omit<NewJob, "userId" | "id" | "postedAt">;

export async function getJob() {
  try {
    const allJobs = await db
      .select()
      .from(jobsTable)
      .orderBy(desc(jobsTable.postedAt));
    return allJobs;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function getJobById(id: string) {
  try {
    const [job] = await db
      .select()
      .from(jobsTable)
      .where(eq(jobsTable.id, id))
      .limit(1);
    return job ?? null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function createJob(jobData: JobFormData) {
  // 1. Auth check
  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Unauthorized" };
  }

  // 2. Server validation
  const validation = jobFormSchema.safeParse(jobData);
  if (!validation.success) {
    return { success: false, error: "Invalid form data provided" };
  }

  // 3. Insert into database
  try {
    await db.insert(jobsTable).values({
      ...validation.data,
      userId,
    });

    // 4. Clear cache
    revalidatePath("/", "layout");

    // 5. Return success
    return { success: true };
  } catch (error) {
    console.log(error);
    return { success: false, error: "Failed to create the job" };
  }
}

export async function getMyJobs() {
  const { userId } = await auth();
  if (!userId) return [];

  try {
    const jobs = await db
      .select()
      .from(jobsTable)
      .where(eq(jobsTable.userId, userId))
      .orderBy(desc(jobsTable.postedAt));

    return jobs;
  } catch (error) {
    console.log(error);
    return []; // ← add this
  }
}

export async function deleteJob(id: string) {
  const { userId } = await auth();
  if (!userId) {
    return { sucess: false, error: "Unauthorized" };
  }

  try {
    const result = await db
      .delete(jobsTable)
      .where(and(eq(jobsTable.id, id), eq(jobsTable.userId, userId)));
    if (result.rowCount == 0) {
      return {
        sucess: false,
        error: "Job not found or you lack permission to delete it",
      };
    }
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.log(error);
    return { success: false, error: "Failed to delete the job" };
  }
}
