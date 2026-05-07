import { 
  TrendingUp, 
  Mail, 
  Clock, 
  CheckCircle2,
  ChevronRight,
  Zap
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <Card className="border-none premium-shadow bg-gradient-to-br from-brand-green to-emerald-600 text-white overflow-hidden relative group">
        <CardContent className="p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Total Emails</p>
              <h3 className="text-2xl font-bold mt-1">1,284</h3>
            </div>
            <div className="p-2 bg-white/20 rounded-lg">
              <Mail className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-[10px] bg-white/10 w-fit px-2 py-0.5 rounded-full">
            <TrendingUp className="w-3 h-3" />
            <span>+12% from last month</span>
          </div>
          <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 rotate-12 group-hover:scale-110 transition-transform duration-500" />
        </CardContent>
      </Card>

      <Card className="border-border/50 premium-shadow bg-white hover:border-brand-green/30 transition-colors">
        <CardContent className="p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Unread</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900">42</h3>
            </div>
            <div className="p-2 bg-brand-soft rounded-lg text-brand-green">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-4 text-[10px] text-slate-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
            Requires attention
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 premium-shadow bg-white hover:border-brand-green/30 transition-colors">
        <CardContent className="p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Replied</p>
              <h3 className="text-2xl font-bold mt-1 text-slate-900">89%</h3>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="mt-4 text-[10px] text-slate-500">Average response time: 2h</p>
        </CardContent>
      </Card>

      <Card className="border-border/50 premium-shadow bg-white hover:border-brand-green/30 transition-colors">
        <CardContent className="p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Pro Plan</p>
            <Badge variant="outline" className="text-[10px] border-brand-green/30 text-brand-green">Active</Badge>
          </div>
          <div className="mt-auto pt-4 flex items-center justify-between group cursor-pointer">
            <span className="text-xs font-semibold text-slate-700 group-hover:text-brand-green transition-colors">Upgrade Account</span>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand-green group-hover:translate-x-1 transition-all" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
import { Badge } from "@/components/ui/badge";
