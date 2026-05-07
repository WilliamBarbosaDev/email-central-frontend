import type { Email } from "@/types/email";
import { EmailCard } from "./EmailCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Inbox, AlertCircle } from "lucide-react";

interface EmailListProps {
  emails: Email[];
  loading: boolean;
  error: string | null;
}

export function EmailList({ emails, loading, error }: EmailListProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-4 flex gap-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error && emails.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">Unable to load emails</h3>
        <p className="text-muted-foreground max-w-sm mt-2">{error}</p>
      </div>
    );
  }

  if (emails.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-brand-soft rounded-full flex items-center justify-center mb-4">
          <Inbox className="w-8 h-8 text-brand-green" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">Your inbox is empty</h3>
        <p className="text-muted-foreground max-w-sm mt-2">
          Enjoy the peace of mind. All caught up!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {emails.map((email) => (
        <EmailCard key={email.id} email={email} />
      ))}
    </div>
  );
}
