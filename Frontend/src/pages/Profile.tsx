import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { User, Save } from "lucide-react";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    department: user?.department || "",
    year: user?.year || "",
    phone: user?.phone || "",
  });

  const handleSave = () => {
    updateProfile(form);
    toast({ title: "Profile updated", description: "Your profile has been saved." });
  };

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-lg">
        <Card className="glass border-white/10">
          <CardHeader className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 mb-3">
              <User className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-xl">{user?.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{user?.studentId} · {user?.role}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Full Name</Label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2"><Label>Department</Label><Input value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
              <div className="space-y-2"><Label>Year</Label><Input value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
            </div>
            <div className="space-y-2"><Label>Phone</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
            <Button onClick={handleSave} className="w-full gap-2"><Save className="h-4 w-4" />Save Changes</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Profile;
