"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SearchBarProps {
    onSearch: (city: string) => void;
    className?: string;
}

export function SearchBar({ onSearch, className }: SearchBarProps) {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
            setQuery("");
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            className={cn("relative w-full max-w-md mx-auto", className)}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
        >
            <div
                className={cn(
                    "flex items-center px-4 py-3 rounded-full transition-all duration-300",
                    "bg-white/20 backdrop-blur-md border border-white/30 shadow-lg",
                    isFocused ? "bg-white/30 shadow-xl scale-105" : "hover:bg-white/25"
                )}
            >
                <Search className="w-5 h-5 text-white/80 mr-3" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Search city..."
                    className="w-full bg-transparent border-none outline-none text-white placeholder-white/60 text-lg font-medium"
                    suppressHydrationWarning
                />
            </div>
        </motion.form>
    );
}
