import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Save, AlertCircle, Stethoscope, FileText } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface HospitalProfile {
  hospital_name: string;
  registration_number: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  total_beds: number;
  available_beds: number;
  consultation_fee: number;
  emergency_services: boolean;
  ambulance_services: boolean;
  verified: boolean;
}

const HospitalDashboard = () => {
  const { user, userRole, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<HospitalProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!loading && (!user || userRole !== "hospital")) {
      navigate("/hospital/auth");
    }
  }, [user, userRole, loading, navigate]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("hospital_profiles")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return;
    }
    setProfile(data);
  };

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);

    const formData = new FormData(e.currentTarget);
    const updates = {
      hospital_name: formData.get("hospital_name") as string,
      phone: formData.get("phone") as string,
      website: formData.get("website") as string,
      description: formData.get("description") as string,
      address: formData.get("address") as string,
      city: formData.get("city") as string,
      state: formData.get("state") as string,
      pincode: formData.get("pincode") as string,
      total_beds: parseInt(formData.get("total_beds") as string) || 0,
      available_beds: parseInt(formData.get("available_beds") as string) || 0,
      consultation_fee: parseInt(formData.get("consultation_fee") as string) || 0,
      emergency_services: formData.get("emergency_services") === "on",
      ambulance_services: formData.get("ambulance_services") === "on",
    };

    try {
      const { error } = await supabase
        .from("hospital_profiles")
        .update(updates)
        .eq("user_id", user!.id);

      if (error) throw error;

      toast({
        title: "Profile updated successfully!",
        description: "Your changes have been saved.",
      });
      setIsEditing(false);
      fetchProfile();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user || userRole !== "hospital") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">Hospicare Hospital</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span className="text-sm font-medium text-foreground">
                {profile?.hospital_name || "Hospital Admin"}
              </span>
              <span className="text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={signOut} className="text-muted-foreground hover:text-destructive">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-10 flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Hospital Dashboard</h2>
            <p className="text-muted-foreground text-lg">Manage your hospital profile and availability.</p>
          </div>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} className="shadow-md hover:shadow-lg transition-all">
              Edit Profile
            </Button>
          )}
        </div>

        {!profile?.verified && (
          <Alert className="mb-8 border-amber-200 bg-amber-50 text-amber-900">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <AlertDescription className="ml-2 font-medium">
              Your hospital profile is pending verification. Once verified, it will be visible to patients.
            </AlertDescription>
          </Alert>
        )}

        {/* Dashboard Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm cursor-pointer" onClick={() => navigate("/hospital/appointments")}>
            <CardHeader className="pb-4">
              <div className="bg-blue-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Patient Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                View upcoming appointments and upload medical reports for patients.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm cursor-pointer" onClick={() => setIsEditing(true)}>
            <CardHeader className="pb-4">
              <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Stethoscope className="h-6 w-6 text-emerald-600" />
              </div>
              <CardTitle className="text-xl">Edit Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Update your hospital details, facilities, and contact information.
              </p>
            </CardContent>
          </Card>
        </div>

        {profile && (
          <Card className="border-border/50 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-6">
              <CardTitle className="text-xl">Hospital Profile Details</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="hospital_name" className="text-base">Hospital Name</Label>
                      <Input
                        id="hospital_name"
                        name="hospital_name"
                        defaultValue={profile.hospital_name}
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="phone" className="text-base">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        defaultValue={profile.phone}
                        required
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="website" className="text-base">Website URL</Label>
                    <Input
                      id="website"
                      name="website"
                      type="url"
                      defaultValue={profile.website || ""}
                      placeholder="https://www.yourhospital.com"
                      className="h-11"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="description" className="text-base">About Hospital</Label>
                    <Textarea
                      id="description"
                      name="description"
                      defaultValue={profile.description || ""}
                      rows={5}
                      placeholder="Describe your hospital's services and specialties..."
                      className="resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="address" className="text-base">Street Address</Label>
                    <Input
                      id="address"
                      name="address"
                      defaultValue={profile.address}
                      required
                      className="h-11"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="city" className="text-base">City</Label>
                      <Input
                        id="city"
                        name="city"
                        defaultValue={profile.city}
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="state" className="text-base">State</Label>
                      <Input
                        id="state"
                        name="state"
                        defaultValue={profile.state}
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="pincode" className="text-base">Pincode</Label>
                      <Input
                        id="pincode"
                        name="pincode"
                        defaultValue={profile.pincode}
                        required
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-muted/30 p-6 rounded-xl border border-border/50">
                    <div className="space-y-3">
                      <Label htmlFor="total_beds" className="text-base">Total Beds</Label>
                      <Input
                        id="total_beds"
                        name="total_beds"
                        type="number"
                        defaultValue={profile.total_beds || 0}
                        className="h-11 bg-background"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="available_beds" className="text-base">Available Beds</Label>
                      <Input
                        id="available_beds"
                        name="available_beds"
                        type="number"
                        defaultValue={profile.available_beds || 0}
                        className="h-11 bg-background"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="consultation_fee" className="text-base">Consultation Fee (₹)</Label>
                      <Input
                        id="consultation_fee"
                        name="consultation_fee"
                        type="number"
                        defaultValue={profile.consultation_fee || 0}
                        className="h-11 bg-background"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-8 p-4 border border-border/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="emergency_services"
                        name="emergency_services"
                        defaultChecked={profile.emergency_services}
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <Label htmlFor="emergency_services" className="text-base cursor-pointer">Emergency Services</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="ambulance_services"
                        name="ambulance_services"
                        defaultChecked={profile.ambulance_services}
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <Label htmlFor="ambulance_services" className="text-base cursor-pointer">Ambulance Services</Label>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="submit" disabled={isSaving} className="w-32">
                      <Save className="h-4 w-4 mr-2" />
                      {isSaving ? "Saving..." : "Save"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      disabled={isSaving}
                      className="w-32"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Hospital Name</p>
                    <p className="font-semibold text-lg">{profile.hospital_name}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Registration Number</p>
                    <p className="font-mono text-lg">{profile.registration_number}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                    <p className="font-semibold text-lg">{profile.phone}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Email Address</p>
                    <p className="font-semibold text-lg">{profile.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Website</p>
                    <a href={profile.website} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline text-lg">
                      {profile.website || "Not provided"}
                    </a>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Consultation Fee</p>
                    <p className="font-semibold text-lg">₹{profile.consultation_fee || 0}</p>
                  </div>

                  <div className="md:col-span-2 space-y-1 pt-4 border-t border-border/50">
                    <p className="text-sm font-medium text-muted-foreground">Description</p>
                    <p className="text-lg leading-relaxed">{profile.description || "No description provided"}</p>
                  </div>

                  <div className="md:col-span-2 space-y-1 pt-4 border-t border-border/50">
                    <p className="text-sm font-medium text-muted-foreground">Address</p>
                    <p className="font-medium text-lg">
                      {profile.address}, {profile.city}, {profile.state} - {profile.pincode}
                    </p>
                  </div>

                  <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-border/50">
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <p className="text-sm font-medium text-blue-600 mb-1">Total Beds</p>
                      <p className="text-2xl font-bold text-blue-900">{profile.total_beds || 0}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <p className="text-sm font-medium text-green-600 mb-1">Available Beds</p>
                      <p className="text-2xl font-bold text-green-900">{profile.available_beds || 0}</p>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg text-center">
                      <p className="text-sm font-medium text-red-600 mb-1">Emergency</p>
                      <p className="text-lg font-bold text-red-900">{profile.emergency_services ? "Available" : "No"}</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg text-center">
                      <p className="text-sm font-medium text-orange-600 mb-1">Ambulance</p>
                      <p className="text-lg font-bold text-orange-900">{profile.ambulance_services ? "Available" : "No"}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default HospitalDashboard;
