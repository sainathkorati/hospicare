import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Debug = () => {
    const [logs, setLogs] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const addLog = (msg: string) => setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`]);

    const runDiagnostics = async () => {
        setLoading(true);
        setLogs([]);
        addLog("Starting diagnostics...");

        try {
            // 1. Check Connection
            const { data: { session }, error: authError } = await supabase.auth.getSession();
            if (authError) {
                addLog(`❌ Auth Error: ${authError.message}`);
            } else {
                addLog(`✅ Auth Connection: OK (User: ${session?.user?.email || "Not logged in"})`);
            }

            // 2. Check Appointments Table
            addLog("Checking 'appointments' table...");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { error: selectError } = await (supabase as any)
                .from("appointments")
                .select("count", { count: "exact", head: true });

            if (selectError) {
                addLog(`❌ Table Check Failed: ${selectError.message}`);
                addLog(`   Hint: ${selectError.details || "No details"}`);
                addLog(`   Code: ${selectError.code}`);
            } else {
                addLog("✅ 'appointments' table exists and is accessible.");
            }

            // 3. Check Medical Reports Table
            addLog("Checking 'medical_reports' table...");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { error: reportError } = await (supabase as any)
                .from("medical_reports")
                .select("count", { count: "exact", head: true });

            if (reportError) {
                addLog(`❌ Table Check Failed: ${reportError.message}`);
            } else {
                addLog("✅ 'medical_reports' table exists and is accessible.");
            }

            // 4. Check User Data Tables
            addLog("Checking 'hospital_profiles' table...");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const { error: hospitalError } = await (supabase as any)
                .from("hospital_profiles")
                .select("count", { count: "exact", head: true });
            if (hospitalError) {
                addLog(`❌ 'hospital_profiles' Check Failed: ${hospitalError.message}`);
            } else {
                addLog("✅ 'hospital_profiles' table exists.");
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            addLog(`❌ Unexpected Error: ${err.message}`);
        } finally {
            setLoading(false);
            addLog("Diagnostics complete.");
        }
    };

    return (
        <div className="container mx-auto p-8">
            <Card>
                <CardHeader>
                    <CardTitle>System Diagnostics</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Button onClick={runDiagnostics} disabled={loading}>
                        {loading ? "Running..." : "Run Diagnostics"}
                    </Button>

                    <div className="bg-slate-950 text-slate-50 p-4 rounded-md font-mono text-sm min-h-[300px] overflow-auto">
                        {logs.length === 0 ? (
                            <span className="text-slate-500">Click run to start...</span>
                        ) : (
                            logs.map((log, i) => <div key={i}>{log}</div>)
                        )}
                    </div>

                    <div className="mt-8 p-4 border rounded-md bg-muted/50">
                        <h3 className="font-semibold mb-2">Repair Database</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            If the diagnostics show "Table Check Failed", copy and run this SQL in your Supabase SQL Editor:
                        </p>
                        <pre className="bg-slate-950 text-slate-50 p-4 rounded-md overflow-auto text-xs">
                            {`-- Create appointments table
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id UUID REFERENCES public.patient_profiles(user_id) NOT NULL,
    doctor_name TEXT NOT NULL,
    doctor_specialty TEXT NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    reason TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Patients can view their own appointments" ON public.appointments
    FOR SELECT USING (auth.uid() = patient_id);

CREATE POLICY "Patients can insert their own appointments" ON public.appointments
    FOR INSERT WITH CHECK (auth.uid() = patient_id);

CREATE POLICY "Hospitals can view all appointments" ON public.appointments
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'hospital'
    ));

-- Create medical_reports table
CREATE TABLE IF NOT EXISTS public.medical_reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    appointment_id UUID REFERENCES public.appointments(id),
    patient_id UUID REFERENCES public.patient_profiles(user_id) NOT NULL,
    hospital_id UUID REFERENCES public.hospital_profiles(user_id),
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_type TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.medical_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view their own reports" ON public.medical_reports
    FOR SELECT USING (auth.uid() = patient_id);

CREATE POLICY "Hospitals can insert reports" ON public.medical_reports
    FOR INSERT WITH CHECK (EXISTS (
        SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'hospital'
    ));

CREATE POLICY "Hospitals can view reports" ON public.medical_reports
    FOR SELECT USING (EXISTS (
        SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'hospital'
    ));

-- Force Schema Cache Reload
NOTIFY pgrst, 'reload config';`}
                        </pre>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Debug;
