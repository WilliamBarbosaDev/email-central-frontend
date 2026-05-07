import type { Email } from "@/types/email";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Star, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";

interface EmailCardProps {
  email: Email;
}

export function EmailCard({ email }: EmailCardProps) {
  let formattedDate = "Invalid Date";
  try {
    const date = new Date(email.date);
    if (!isNaN(date.getTime())) {
      formattedDate = format(date, "MMM d, h:mm a");
    }
  } catch (e) {
    console.error("Error formatting date:", e);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      onClick={() => alert(`Opening email: ${email.subject}`)}
      className={cn(
        "group relative bg-white border border-border rounded-xl p-4 mb-3 transition-all duration-200 premium-shadow cursor-pointer hover:border-brand-green/30",
        !email.read && "border-l-4 border-l-brand-green"
      )}
    >
      <div className="flex items-start gap-4">
        <Avatar className="h-10 w-10 border border-slate-100">
          <AvatarFallback className="bg-slate-50 text-slate-600 font-medium text-xs">
            {email.avatar || "??"}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className={cn(
              "text-sm font-semibold truncate",
              !email.read ? "text-slate-900" : "text-slate-600"
            )}>
              {email.sender}
            </h3>
            <span className="text-[11px] text-muted-foreground font-medium">
              {formattedDate}
            </span>
          </div>

          <p className={cn(
            "text-sm mb-1 truncate",
            !email.read ? "text-slate-800 font-medium" : "text-slate-500"
          )}>
            {email.subject}
          </p>
          
          <p className="text-xs text-muted-foreground line-clamp-1">
            {email.content || "No content preview available for this message."}
          </p>
        </div>
      </div>

      <div className="absolute right-4 bottom-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {!email.read && (
          <Badge variant="secondary" className="bg-brand-soft text-brand-green border-brand-green/20 text-[10px] h-5">
            New
          </Badge>
        )}
        <button className="p-1 hover:bg-slate-100 rounded text-slate-400">
          <Star className="w-3.5 h-3.5" />
        </button>
        <button className="p-1 hover:bg-slate-100 rounded text-slate-400">
          <MoreHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
