import { Search, RefreshCw, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TopHeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
}

export function TopHeader({ onRefresh, isLoading }: TopHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-white flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-green transition-colors" />
          <Input 
            placeholder="Search emails, contacts, or tasks..." 
            className="pl-10 bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-brand-green h-10 w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={onRefresh}
          className={isLoading ? "animate-spin border-brand-green text-brand-green" : "hover:border-brand-green hover:text-brand-green transition-all"}
          disabled={isLoading}
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative"
          onClick={() => alert("Notifications coming soon!")}
        >
          <Bell className="w-4 h-4 text-slate-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </Button>

        <div className="h-6 w-px bg-border mx-2" />

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-900 leading-none">Admin User</p>
            <p className="text-xs text-muted-foreground mt-1">SaaS Pro Plan</p>
          </div>
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage src="" />
            <AvatarFallback className="bg-brand-soft text-brand-green font-bold text-xs">AD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
