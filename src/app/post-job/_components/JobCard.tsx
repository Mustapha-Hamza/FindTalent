import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Job } from "@/lib/schema";
import Link from "next/link";
import { Briefcase, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import JobActionButton from "@/components/common/JobActionButton";

interface jobCardProps {
  job: Job;
}

function JobCard({ job }: jobCardProps) {
  return (
    <Card className="relative">
      <CardContent>
        <div className="flex gap-4 flex-col">
          <div>
            <Link href={`/job/${job.id}`}>
              <h3 className="text-lg font-semibold leading-tight">
                {job.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-1">{job.company}</p>
          </div>
          <div className="flex gap-3 flex-wrap items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span className="text-sm text-muted-foreground">
                {job.location}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 " />
              <span className="text-sm text-muted-foreground">
                {job.jobType}
              </span>
            </div>
            {job.salary && (
              <span className="text-sm text-muted-foreground">
                {job.salary}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{job.experienceLevel}</Badge>
            <span className="text-sm text-muted-foreground ml-2">
              {" "}
              {new Date(job.postedAt).toLocaleDateString("en-NG", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}{" "}
            </span>
          </div>
        </div>
        <JobActionButton jobId={job.id} ownerId={job.userId} />
      </CardContent>
    </Card>
  );
}

export default JobCard;
