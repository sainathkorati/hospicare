import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Calendar, Clock, User, FileText, Upload, Search } from "lucide-react";
import { toast } from "sonner";

interface Appointment {
    id: string;
    patient_id: string;
    doctor_name: string;
    doctor_specialty: string;
    date: string;
    time: string;
    reason: string;
    status: string;
    patient?: {
        full_name: string;
        phone: string;
    };
}

const HospitalAppointments = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [reportType, setReportType] = useState("report");

    useEffect(() => {
        fetchAppointments();
    }, [user]);

    const fetchAppointments = async () => {
        try {
            // In a real app, we would filter by hospital_id. 
            // For this demo, we fetch all appointments to show the functionality.
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { data, error } = await (supabase as any)
                .from("appointments")
                .select(`
          *,
          patient:patient_profiles(full_name, phone)
        `)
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

    const handleFileUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile || !selectedAppointment) return;

        setUploading(true);
        try {
            const fileExt = selectedFile.name.split(".").pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${selectedAppointment.patient_id}/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from("medical-reports")
                .upload(filePath, selectedFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from("medical-reports")
                .getPublicUrl(filePath);

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { error: dbError } = await (supabase as any)
                .from("medical_reports")
                .insert({
                    appointment_id: selectedAppointment.id,
                    patient_id: selectedAppointment.patient_id,
                    hospital_id: user?.id,
                    file_name: selectedFile.name,
                    file_url: publicUrl,
                    file_type: reportType
                });

            if (dbError) throw dbError;

            toast.success("Report uploaded successfully");
            setSelectedFile(null);
            setSelectedAppointment(null);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Error uploading report:", error);
            toast.error(error.message || "Failed to upload report");
        } finally {
            setUploading(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center">Loading appointments...</div>;
    }

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Patient Appointments</h1>

            <div className="grid gap-6">
                {appointments.map((appointment) => (
                    <Card key={appointment.id}>
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <User className="h-5 w-5 text-primary" />
                                        <span className="font-semibold text-lg">
                                            {appointment.patient?.full_name || "Unknown Patient"}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            ({appointment.patient?.phone})
                                        </span>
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
                                        <div className="flex items-center gap-1">
                                            <User className="h-4 w-4" />
                                            <span>Dr. {appointment.doctor_name} ({appointment.doctor_specialty})</span>
                                        </div>
                                    </div>

                                    {appointment.reason && (
                                        <p className="text-sm mt-2">
                                            <span className="font-medium">Reason:</span> {appointment.reason}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button onClick={() => setSelectedAppointment(appointment)}>
                                                <Upload className="h-4 w-4 mr-2" />
                                                Upload Report
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Upload Medical Report</DialogTitle>
                                            </DialogHeader>
                                            <form onSubmit={handleFileUpload} className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label>Report Type</Label>
                                                    <select
                                                        className="w-full p-2 border rounded-md"
                                                        value={reportType}
                                                        onChange={(e) => setReportType(e.target.value)}
                                                    >
                                                        <option value="report">Medical Report</option>
                                                        <option value="bill">Bill / Invoice</option>
                                                        <option value="prescription">Prescription</option>
                                                        <option value="lab">Lab Result</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Select File</Label>
                                                    <Input
                                                        type="file"
                                                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                                                        required
                                                    />
                                                </div>
                                                <Button type="submit" className="w-full" disabled={uploading}>
                                                    {uploading ? "Uploading..." : "Upload"}
                                                </Button>
                                            </form>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {appointments.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        No appointments found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default HospitalAppointments;
