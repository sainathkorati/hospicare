import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, Trash2, FileText, Download } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface Appointment {
    id: string;
    doctor_name: string;
    doctor_specialty: string;
    date: string;
    time: string;
    reason: string;
    status: string;
}

interface MedicalReport {
    id: string;
    appointment_id: string;
    file_name: string;
    file_url: string;
    file_type: string;
    created_at: string;
}

const PatientAppointments = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [reports, setReports] = useState<MedicalReport[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const { data, error } = await (supabase as any)
                    .from("appointments")
                    .select("*")
                    .eq("patient_id", user?.id)
                    .order("date", { ascending: false });

                if (error) throw error;
                setAppointments(data);
            } catch (error) {
                console.error("Error fetching appointments:", error);
                toast.error("Failed to load appointments");
            } finally {
                setLoading(false);
            }
        };

        const fetchReports = async () => {
            try {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const { data, error } = await (supabase as any)
                    .from("medical_reports")
                    .select("*")
                    .eq("patient_id", user?.id)
                    .order("created_at", { ascending: false });

                if (error) throw error;
                setReports(data);
            } catch (error) {
                console.error("Error fetching reports:", error);
            }
        };

        if (user) {
            fetchAppointments();
            fetchReports();
        }
    }, [user]);



    const handleCancel = async (id: string) => {
        try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { error } = await (supabase as any)
                .from("appointments")
                .delete()
                .eq("id", id);

            if (error) throw error;

            setAppointments(appointments.filter(app => app.id !== id));
            toast.success("Appointment cancelled");
        } catch (error) {
            console.error("Error cancelling appointment:", error);
            toast.error("Failed to cancel appointment");
        }
    };

    const getReportsForAppointment = (appointmentId: string) => {
        return reports.filter(report => report.appointment_id === appointmentId);
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="container mx-auto max-w-4xl">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold">My Appointments</h1>
                    <Button variant="outline" onClick={() => navigate("/patient/dashboard")}>
                        Back to Dashboard
                    </Button>
                </div>

                {appointments.length === 0 ? (
                    <Card>
                        <CardContent className="p-8 text-center text-muted-foreground">
                            No appointments scheduled.
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6">
                        {appointments.map((appointment) => {
                            const appointmentReports = getReportsForAppointment(appointment.id);

                            return (
                                <Card key={appointment.id}>
                                    <CardContent className="p-6">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                            <div className="space-y-4 flex-1">
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-5 w-5 text-primary" />
                                                        <span className="font-semibold text-lg">{appointment.doctor_name}</span>
                                                        <span className="text-muted-foreground">({appointment.doctor_specialty})</span>
                                                    </div>

                                                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="h-4 w-4" />
                                                            <span>{format(new Date(appointment.date), "PPP")}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Clock className="h-4 w-4" />
                                                            <span>{appointment.time}</span>
                                                        </div>
                                                    </div>

                                                    {appointment.reason && (
                                                        <p className="text-sm mt-2">
                                                            <span className="font-medium">Reason:</span> {appointment.reason}
                                                        </p>
                                                    )}
                                                </div>

                                                {appointmentReports.length > 0 && (
                                                    <div className="mt-4 pt-4 border-t">
                                                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                                            <FileText className="h-4 w-4" />
                                                            Medical Reports & Bills
                                                        </h4>
                                                        <div className="grid gap-2">
                                                            {appointmentReports.map(report => (
                                                                <div key={report.id} className="flex items-center justify-between bg-muted/50 p-2 rounded-md text-sm">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="capitalize bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">
                                                                            {report.file_type}
                                                                        </span>
                                                                        <span className="truncate max-w-[200px]">{report.file_name}</span>
                                                                    </div>
                                                                    <Button variant="ghost" size="sm" asChild>
                                                                        <a href={report.file_url} target="_blank" rel="noopener noreferrer">
                                                                            <Download className="h-4 w-4 mr-1" />
                                                                            Download
                                                                        </a>
                                                                    </Button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col gap-2">
                                                {appointment.status === 'pending' && (
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => handleCancel(appointment.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-2" />
                                                        Cancel
                                                    </Button>
                                                )}
                                                <div className={`px-3 py-1 rounded-full text-xs font-medium text-center capitalize ${appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                    appointment.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                                                        appointment.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                            'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {appointment.status}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientAppointments;
