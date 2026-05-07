import { useState } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopHeader } from '@/components/layout/TopHeader'
import { EmailList } from '@/components/emails/EmailList'
import { DashboardMetrics } from '@/components/emails/DashboardMetrics'
import { useEmails } from '@/hooks/useEmails'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronDown, ListFilter } from 'lucide-react'
import { Button } from '@/components/ui/button'

function App() {
  const { emails, loading, error, refresh } = useEmails()
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'starred'>('all')

  const filteredEmails = emails.filter(email => {
    if (activeTab === 'unread') return !email.read
    if (activeTab === 'starred') return false // Starred logic not implemented in mock
    return true
  })

  return (
    <div className="flex h-screen bg-slate-50/50 overflow-hidden font-sans">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader onRefresh={refresh} isLoading={loading} />
        
        <main className="flex-1 overflow-hidden flex flex-col p-8">
          <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, Admin</h1>
              <p className="text-muted-foreground mt-1">Here's what's happening in your central inbox today.</p>
            </div>

            <DashboardMetrics />

            <div className="bg-white rounded-2xl border border-border flex-1 flex flex-col min-h-0 premium-shadow">
              <div className="p-4 border-b border-border flex items-center justify-between bg-white rounded-t-2xl">
                <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg border border-slate-100">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveTab('all')}
                    className={activeTab === 'all' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}
                  >
                    All Messages
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveTab('unread')}
                    className={activeTab === 'unread' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}
                  >
                    Unread
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveTab('starred')}
                    className={activeTab === 'starred' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}
                  >
                    Starred
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2 text-slate-600 border-slate-200"
                    onClick={() => alert("Filters functionality coming soon!")}
                  >
                    <ListFilter className="w-3.5 h-3.5" />
                    Filters
                    <ChevronDown className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <ScrollArea className="flex-1 p-4">
                <EmailList emails={filteredEmails} loading={loading} error={error} />
              </ScrollArea>
              
              <div className="p-3 border-t border-border bg-slate-50/50 rounded-b-2xl flex justify-between items-center px-6">
                <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">
                  Syncing with local server...
                </span>
                <span className="text-[11px] text-muted-foreground font-medium">
                  {filteredEmails.length} messages found
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
