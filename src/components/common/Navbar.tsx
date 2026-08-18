import { Briefcase } from "lucide-react";
import Link from "next/link";
import React from "react";
import NavbarActions from "./NavbarActions";

const navbar = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div
        className=" h-16 mx-auto max-w-7xl  flex justify-between items-center px-4 lg:px-8
        "
      >
        <div className="flex items-center gap-8">
          <Link
            href={"/"}
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Briefcase className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              FindTalent
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href={"/"}
              className="hidden md:block text-sm font-medium transition-colors hover:text-primary"
            >
              Browse jobs
            </Link>
            <Link
              href={"/post-job"}
              className="hidden md:block text-sm font-medium transition-colors hover:text-primary"
            >
              Post a jobs
            </Link>
          </nav>
        </div>
        <NavbarActions />
      </div>
    </header>
  );
};

export default navbar;
