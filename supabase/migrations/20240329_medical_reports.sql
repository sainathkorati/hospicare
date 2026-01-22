-- Create appointments table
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

-- Enable RLS for appointments
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Policies for appointments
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

-- Enable RLS for medical_reports
ALTER TABLE public.medical_reports ENABLE ROW LEVEL SECURITY;

-- Policies for medical_reports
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
