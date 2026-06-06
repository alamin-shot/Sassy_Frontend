// frontend/src/components/user/projects/project-filters.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, Grid3x3, List } from "lucide-react";
import { useState } from "react";

interface ProjectFiltersProps {
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
  onSearch: (query: string) => void;
  onStatusFilter: (status: string) => void;
  activeStatus: string;
  searchQuery: string;
}

const statusOptions = ["all", "active", "archived", "deleted"];

export default function ProjectFilters({
  view,
  onViewChange,
  onSearch,
  onStatusFilter,
  activeStatus,
  searchQuery,
}: ProjectFiltersProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleStatusClick = (status: string) => {
    onStatusFilter(status);
  };

  const handleSearch = (value: string) => {
    onSearch(value);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-xl border-2 border-border bg-card py-2.5 pl-9 pr-4 text-sm focus:border-primary/50 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex gap-1 rounded-xl border-2 border-border bg-card p-1">
          <button
            onClick={() => onViewChange("grid")}
            className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${
              view === "grid"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "hover:bg-muted text-muted-foreground"
            }`}
          >
            <Grid3x3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewChange("list")}
            className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${
              view === "list"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "hover:bg-muted text-muted-foreground"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Button */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
            isFilterOpen || activeStatus !== "all"
              ? "border-primary bg-primary/5 text-primary"
              : "border-border bg-card hover:border-primary/30 text-muted-foreground"
          }`}
        >
          <Filter className="h-4 w-4" />
          <span className="text-sm font-medium">
            Filter{activeStatus !== "all" ? `: ${activeStatus}` : ""}
          </span>
        </button>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl border-2 border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium">Status</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusClick(status)}
                    className="px-3 py-1.5 rounded-lg text-sm capitalize transition-all duration-200 font-medium"
                    style={
                      activeStatus === status
                        ? {
                            backgroundColor: "hsl(262 83% 58%)",
                            color: "hsl(210 40% 98%)",
                            boxShadow: "0 0 0 3px hsl(262 83% 58% / 0.25)",
                            fontWeight: "600",
                          }
                        : {
                            backgroundColor: "hsl(210 40% 36%)",
                            color: "hsl(215.4 16.3% 46.9%)",
                          }
                    }
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
