import { cn } from "@/lib/utils";
import { 
  Inbox, 
  Send, 
  File, 
  Trash2, 
  Star, 
  Settings, 
  LayoutDashboard,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "#" },
  { icon: Inbox, label: "Inbox", href: "#", count: 12, active: true },
  { icon: Star, label: "Starred", href: "#" },
  { icon: Send, label: "Sent", href: "#" },
  { icon: File, label: "Drafts", href: "#", count: 2 },
  { icon: Trash2, label: "Trash", href: "#" },
];

const labels = [
  { color: "bg-brand-green", label: "Work" },
  { color: "bg-blue-500", label: "Personal" },
  { color: "bg-yellow-500", label: "Urgent" },
];

export function Sidebar() {
  const handleCompose = () => {
    alert("Compose modal would open here in a full implementation!");
  };

  return (
    <div className="w-64 h-screen border-r border-border bg-white flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-brand-green/20">
          E
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-800">EmailCentral</span>
      </div>

      <div className="px-4 mb-6">
        <Button 
          onClick={handleCompose}
          className="w-full justify-start gap-2 bg-brand-green hover:bg-brand-green/90 text-white shadow-lg shadow-brand-green/10" 
          size="lg"
        >
          <Plus className="w-4 h-4" />
          Compose
        </Button>
      </div>

      <div className="flex-1 px-3 space-y-1">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
          Navigation
        </div>
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-md transition-all duration-200 group",
              item.active 
                ? "bg-brand-soft text-brand-green font-medium" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn("w-4 h-4", item.active ? "text-brand-green" : "text-slate-400 group-hover:text-slate-600")} />
              <span>{item.label}</span>
            </div>
            {item.count && (
              <span className={cn(
                "text-xs px-1.5 py-0.5 rounded-full",
                item.active ? "bg-brand-green/20 text-brand-green" : "bg-slate-100 text-slate-500"
              )}>
                {item.count}
              </span>
            )}
          </a>
        ))}

        <div className="pt-6 mb-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
            Labels
          </div>
          {labels.map((label) => (
            <a
              key={label.label}
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-600 hover:bg-slate-50 transition-colors group"
            >
              <div className={cn("w-2 h-2 rounded-full", label.color)} />
              <span className="group-hover:text-slate-900">{label.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-border">
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-600 hover:bg-slate-50 transition-colors"
          onClick={() => alert("Settings coming soon!")}
        >
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Settings</span>
        </a>
      </div>
    </div>
  );
}
