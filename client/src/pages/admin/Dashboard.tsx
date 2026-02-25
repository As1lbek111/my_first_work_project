import { useAuth } from "@/hooks/use-auth";
import { useAppointments, useUpdateAppointmentStatus, useDeleteAppointment } from "@/hooks/use-appointments";
import { Redirect } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  Body as TableBody,
  Cell as TableCell,
  Head as TableHead,
  Header as TableHeader,
  Row as TableRow,
} from "@/components/ui/table";
import { LogOut, CheckCircle, Trash2, Clock, Calendar, Mail, Phone, RefreshCw } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { data: appointments, isLoading: dataLoading, refetch } = useAppointments();
  
  const updateStatus = useUpdateAppointmentStatus();
  const deleteMutation = useDeleteAppointment();

  if (authLoading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  if (!isAuthenticated) return <Redirect to="/login" />;

  const pendingAppointments = appointments?.filter(a => a.status === 'pending') || [];
  const completedAppointments = appointments?.filter(a => a.status === 'completed') || [];

  const handleComplete = (id: number) => {
    if (confirm("Mark this appointment as completed?")) {
      updateStatus.mutate({ id, status: "completed" });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this appointment? This action cannot be undone.")) {
      deleteMutation.mutate(id);
    }
  };

  const renderTable = (items: typeof appointments, showCompleteButton: boolean) => {
    if (!items || items.length === 0) {
      return (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900">No appointments found</h3>
          <p className="text-slate-500">There are no appointments in this category.</p>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                <th className="px-6 py-4 font-medium">Patient</th>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium">Service</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{app.fullName}</div>
                    {app.notes && (
                      <div className="text-xs text-slate-500 mt-1 max-w-[200px] truncate" title={app.notes}>
                        Note: {app.notes}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-sm text-slate-600">
                      <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {app.phone}</div>
                      <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {app.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {app.service}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{app.date}</div>
                    <div className="text-sm text-slate-500">{app.time}</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Booked: {format(new Date(app.createdAt), "MMM d, yyyy")}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {showCompleteButton && (
                        <Button 
                          size="icon" 
                          variant="outline" 
                          className="h-8 w-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border-emerald-200"
                          onClick={() => handleComplete(app.id)}
                          title="Mark Completed"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                      <Button 
                        size="icon" 
                        variant="outline" 
                        className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        onClick={() => handleDelete(app.id)}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
              L
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => refetch()} className="text-slate-600">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={logout} className="text-slate-600 border-slate-200">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">Appointments</h1>
            <p className="text-slate-500 mt-1">Manage patient bookings and schedule</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Pending</p>
                <p className="text-xl font-bold text-slate-900">{pendingAppointments.length}</p>
              </div>
            </div>
            <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Completed</p>
                <p className="text-xl font-bold text-slate-900">{completedAppointments.length}</p>
              </div>
            </div>
          </div>
        </div>

        {dataLoading ? (
          <div className="text-center py-20">Loading appointments...</div>
        ) : (
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="mb-6 bg-white border border-slate-200 p-1 rounded-xl">
              <TabsTrigger value="pending" className="rounded-lg px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
                Pending Requests ({pendingAppointments.length})
              </TabsTrigger>
              <TabsTrigger value="completed" className="rounded-lg px-6 data-[state=active]:bg-slate-100 data-[state=active]:text-slate-900">
                Completed
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="pending" className="focus:outline-none">
              {renderTable(pendingAppointments, true)}
            </TabsContent>
            
            <TabsContent value="completed" className="focus:outline-none">
              {renderTable(completedAppointments, false)}
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
