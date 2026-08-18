import JobCard from "@/app/post-job/_components/JobCard";
import { getMyJobs } from "@/lib/actions/jobActions";
import { Job } from "@/lib/schema";
import Link from "next/link";
import React from "react";

const DashboardUserJobList = async () => {
  const myJobs = await getMyJobs(); // ← added () to call the function

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">My Jobs</h2>

      {myJobs.length === 0 ? ( // ← changed to myJobs not getMyJobs
        <div className="rounded-lg p-6 text-center text-muted-foreground">
          You haven't posted any jobs yet.
          <br />{" "}
          <Link className="text-primary underline" href="/post-job">
            Post your first job
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {myJobs.map((job: Job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardUserJobList;
