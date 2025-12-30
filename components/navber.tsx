"use client";

import { Button } from "@/components/ui/button";
import { Home, Info, MessageSquare, ShoppingBag, Sparkles } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 border-b bg-background/80 backdrop-blur-md z-40 px-4 md:px-8">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:inline-block">
            AI Flow
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
          >
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link
            href="#"
            className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
          >
            <ShoppingBag className="h-4 w-4" /> Products
          </Link>
          <Link
            href="#"
            className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
          >
            <Info className="h-4 w-4" /> About
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex items-center gap-2 rounded-full bg-transparent"
          >
            <MessageSquare className="h-4 w-4" /> Support
          </Button>
          <Button size="sm" className="rounded-full px-5">
            Get Started
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
