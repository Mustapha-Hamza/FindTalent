import { Job } from "@/lib/schema";
import { Briefcase, ExternalLink, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
interface JobDetailsHeaderProps {
  job: Job | null;
}

function JobDetailsHeader({ job }: JobDetailsHeaderProps) {
  return (
    <div className="border-b bg-muted/30 py-12 px-12">
      <div className="flex justify-between">
        <div className="space-y-4">
          <div>
            <h1 className=" mb-2 text-4xl lg:text-5xl  font-semibold">
              {job?.title}
            </h1>
            <p className="text-xl text-muted-foreground">{job?.company}</p>
          </div>

          {/* Row 1 - location, jobType and salary */}
          <div className="text-muted-foreground flex gap-4 flex-wrap items-center">
            <div className=" flex items-center gap-2 ">
              <MapPin className="w-5 h-5 " />
              <span className="text-muted-foreground">{job?.location}</span>
            </div>

            <div className=" flex items-center gap-2 ">
              <Briefcase className="w-5 h-5 " />
              <span className="text-muted-foreground">{job?.jobType}</span>
            </div>

            {job?.salary && (
              <span className="text-muted-foreground">{job?.salary}</span>
            )}
          </div>

          {/* Row 2 - experience level and date below */}
          <div className="text-muted-foreground flex gap-4 flex-wrap items-center">
            <Badge variant="secondary">{job?.experienceLevel}</Badge>

            <span className="text-sm text-muted-foreground">
              {job &&
                new Date(job.postedAt).toLocaleDateString("en-NG", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
            </span>
          </div>
        </div>

        {/* Apply Now button */}
        <div>
          <Button
            render={
              <Link
                href={job?.applicationLink || ""}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            size="lg"
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default JobDetailsHeader;
