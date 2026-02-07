"use client";

import { TamboWrapper } from "@/components/providers/TamboWrapper";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { Button } from "@/components/ui/button";
import { Sparkles, Github, Moon, Sun, Info, MessageSquarePlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <TamboWrapper>
      <TooltipProvider>
        {/* Main Application Wrapper */}
        <div className="flex flex-col h-screen w-full relative overflow-hidden">

          {/* Ambient Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl opacity-50 mix-blend-multiply dark:mix-blend-screen animate-blob" />
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl opacity-50 mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000" />
          </div>

          {/* Header */}
          <header className="h-16 border-b border-border/40 flex items-center justify-between px-4 md:px-8 shrink-0 bg-background/60 backdrop-blur-xl z-50">
            <div className="flex items-center gap-4">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-0.5 bg-linear-to-r from-violet-600 via-fuchsia-600 to-indigo-600 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-500 animate-tilt"></div>
                <div className="relative w-10 h-10 rounded-xl bg-linear-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 transform group-hover:scale-105 transition-transform duration-300">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight bg-linear-to-r from-foreground to-foreground/80 bg-clip-text">Learnwise</span>

                </div>

              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* New Chat */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => window.location.reload()}
                    className="h-9 w-9 rounded-lg hover:bg-violet-500/10 hover:text-violet-600 transition-all"
                  >
                    <MessageSquarePlus className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>New Chat</TooltipContent>
              </Tooltip>

              {/* Theme Toggle */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    className="h-9 w-9 rounded-lg hover:bg-amber-500/10 hover:text-amber-600 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400 transition-all"
                  >
                    {isDark ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{isDark ? "Light mode" : "Dark mode"}</TooltipContent>
              </Tooltip>

              {/* About / Showcase */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/about">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hidden md:flex items-center gap-2 font-medium hover:bg-violet-500/10 hover:text-violet-600 transition-all"
                    >
                      <Sparkles className="h-4 w-4" />
                      Showcase
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>View Feature Showcase</TooltipContent>
              </Tooltip>

              {/* Info (Mobile) */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/about">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden h-9 w-9 rounded-lg"
                    >
                      <Info className="h-4 w-4" />
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="font-medium mb-1">Learnwise AI</p>
                  <p className="text-xs text-muted-foreground">
                    An AI-powered learning assistant.
                  </p>
                </TooltipContent>
              </Tooltip>

              {/* GitHub */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="h-9 w-9 rounded-lg hover:bg-foreground/5 transition-all"
                  >
                    <a
                      href="https://github.com/parthsali/learnwise"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>View on GitHub</TooltipContent>
              </Tooltip>
            </div>
          </header>

          {/* Chat Interface Container (Flex 1 to take remaining height) */}
          <main className="flex-1 flex flex-col relative overflow-hidden z-10">
            <ChatInterface />
          </main>


        </div>


      </TooltipProvider>
    </TamboWrapper >
  );
}
