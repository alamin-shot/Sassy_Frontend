"use client";

import { motion } from "framer-motion";
import { UserPlus, Mail, X, Crown, User } from "lucide-react";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { useState } from "react";

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvite: (email: string, role: string) => void;
  isPending: boolean;
}

const roles = [
  {
    value: "member",
    label: "Member",
    icon: User,
    description: "Can view and create tasks",
  },
  {
    value: "admin",
    label: "Admin",
    icon: Crown,
    description: "Can manage project settings",
  },
];

export default function InviteMemberModal({
  isOpen,
  onClose,
  onInvite,
  isPending,
}: InviteMemberModalProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [errors, setErrors] = useState<{ email?: string }>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrors({ email: "Email is required" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors({ email: "Invalid email format" });
      return;
    }
    setErrors({});
    onInvite(email, role);
    setEmail("");
    setRole("member");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-card rounded-2xl border-2 border-border p-6 max-w-md w-full mx-4"
        style={{ boxShadow: "var(--shadow-hard-lg)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <UserPlus className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tighter">
                Invite Member
              </h3>
              <p className="text-xs text-muted-foreground">
                Add someone to your project
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="pl-10"
                error={errors.email}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Role</label>
            <div className="space-y-2">
              {roles.map((r) => {
                const Icon = r.icon;
                const isSelected = role === r.value;
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${isSelected ? "bg-primary/20" : "bg-muted"} flex items-center justify-center`}
                    >
                      <Icon
                        className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div className="text-left">
                      <p
                        className={`font-medium text-sm ${isSelected ? "text-primary" : ""}`}
                      >
                        {r.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {r.description}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 gap-2" disabled={isPending}>
              {isPending ? "Sending..." : "Send Invite"}
              <UserPlus className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
