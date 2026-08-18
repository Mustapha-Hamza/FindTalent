"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deleteJob } from "@/lib/actions/jobActions";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";
import { Trash } from "lucide-react";
import { useState } from "react";

const JobActionButton = ({
  jobId,
  ownerId,
}: {
  jobId: string;
  ownerId: string;
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [open, setOpen] = useState(false);
  const { isSignedIn, userId } = useAuth();

  if (!isSignedIn || userId !== ownerId) {
    return null;
  }

  async function onDelete() {
    try {
      setIsDeleting(true);
      const response = await deleteJob(jobId);
      if (response.success) {
        toast.success("Job deleted successfully");
        setOpen(false);
      } else {
        toast.error(response.error || "Failed to delete job");
      }
    } catch (error) {
      console.log("Delete Failed");
      toast.error("Unexpected error. Please try again");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="absolute z-10 right-2 top-2">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button variant="outline" className="cursor-pointer" size="icon">
              <Trash className="w-5 h-5" />
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete this
              job posting.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button
              disabled={isDeleting}
              variant="destructive"
              onClick={onDelete}
            >
              {isDeleting ? "Deleting..." : "Yes, Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default JobActionButton;
