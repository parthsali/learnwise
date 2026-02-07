"use client";

import { siteConfig } from "@/config/site";
import { GitCommit, Github, Heart } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background/50 backdrop-blur-xl py-6 md:py-8 mt-auto">
            <div className="container px-4 md:px-6 mx-auto flex flex-col items-center justify-center gap-4 text-center">

                {/* Branding & Attribution */}
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground/80">
                    <span>Built for</span>
                    <a
                        href="https://wemakedevs.org"
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-foreground hover:text-violet-500 transition-colors"
                    >
                        WeMakeDevs
                    </a>
                    <span>Hackathon</span>
                </div>

                {/* Tech Stack Credits */}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                    <span>Powered by</span>
                    <a
                        href={siteConfig.links.tambo}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-violet-500 hover:text-violet-600 transition-colors"
                    >
                        Tambo AI SDK
                    </a>
                </div>

                {/* Bottom Links */}
                <div className="flex items-center gap-6 mt-2">
                    <Link
                        href={siteConfig.author.github}
                        target="_blank"
                        className="text-muted-foreground/60 hover:text-foreground transition-colors"
                    >
                        <Github className="h-4 w-4" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                    <div className="h-3 w-px bg-border/60" />
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/40 font-mono">
                        <GitCommit className="h-3 w-3" />
                        <span>v{siteConfig.version}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
