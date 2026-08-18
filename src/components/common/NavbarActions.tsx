"use client";
import React from "react";
import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const NavbarActions = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </Button>
      <Show when="signed-out">
        <Link
          href="/sign-in"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Sign In
        </Link>
      </Show>

      <Show when="signed-in">
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          Dashboard
        </Link>
        <UserButton />
      </Show>
    </div>
  );
};

export default NavbarActions;
