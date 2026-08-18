import { Job } from "@/lib/schema";
import React from "react";

import { getJob } from "@/lib/actions/jobActions";
import JobCard from "@/app/post-job/_components/JobCard";

async function JobFeed() {
  const jobs = await getJob(); // Replace with your actual job data type
  if (!jobs || jobs.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-8 mb-16">
        <h2 className="text-2xl font-semibold mb-6">No jobs Found</h2>
        <p>
          There are no jobs available at the moment. Please check back later.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 mb-16">
      {jobs.map((job: Job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export default JobFeed;
