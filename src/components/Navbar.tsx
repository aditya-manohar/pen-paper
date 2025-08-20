// components/Navbar.jsx
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { PenTool, User, BookOpen } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
    const [isHovered, setIsHovered] = useState(null);
    const { theme } = useTheme();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border py-4 px-6 md:px-16 flex items-center justify-between">
            <Link
                href="/"
                className="text-2xl font-heading font-bold text-foreground tracking-tight flex items-center gap-2 group"
                onMouseEnter={() => setIsHovered('logo')}
                onMouseLeave={() => setIsHovered(null)}
            >
                <motion.div
                    animate={{ rotate: isHovered === 'logo' ? 15 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <PenTool className="h-7 w-7 text-primary" />
                </motion.div>
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-400 dark:to-purple-500 bg-clip-text text-transparent">
                    Pen & Paper
                </span>
            </Link>

            <div className="flex gap-6 items-center">
                {[
                    { href: "/write", label: "Write", icon: PenTool },
                    { href: "/library", label: "Library", icon: BookOpen },
                    { href: "/community", label: "Community", icon: User }
                ].map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className="text-muted-foreground hover:text-foreground font-body text-lg transition-colors flex items-center gap-1 relative"
                        onMouseEnter={() => setIsHovered(item.label)}
                        onMouseLeave={() => setIsHovered(null)}
                    >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>

                        {isHovered === item.label && (
                            <motion.div
                                className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-indigo-400 dark:to-purple-500"
                                layoutId="navIndicator"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                    </Link>
                ))}

                <ThemeToggle />

                <Button
                    variant="outline"
                    className="border-border text-foreground hover:bg-accent hover:text-accent-foreground text-lg px-6 py-2 rounded-lg transition-all duration-300 relative overflow-hidden group"
                >
                    <span className="relative z-10">Sign In</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Button>
            </div>
        </nav>
    );
}