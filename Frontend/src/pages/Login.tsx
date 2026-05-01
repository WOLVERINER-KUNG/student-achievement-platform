import { useState } from "react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { BarChart3, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("STUDENT");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const success = await login(email, password);
        if (success) {
          toast({ title: "Welcome back!", description: "Login successful." });
          navigate("/dashboard");
        } else {
          toast({ title: "Login failed", description: "Invalid credentials. Try admin@college.edu / admin123 or rahul@college.edu / student123", variant: "destructive" });
        }
      } else {
        const success = await register({ name, email, password, role, studentId, department });
        if (success) {
          toast({ title: "Account created!", description: "Welcome to ECA Tracker." });
          navigate("/dashboard");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <AnimatedBackground />
      <Card className="w-full max-w-md glass-strong border-white/10">
        <CardHeader className="text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
            <BarChart3 className="h-7 w-7 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold gradient-text">ECA Tracker</CardTitle>
          <CardDescription className="text-muted-foreground">
            {isLogin ? "Sign in to manage extracurricular achievements" : "Create your account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required className="bg-secondary/50 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <div className="flex gap-2">
                    {(["STUDENT", "ADMIN"] as UserRole[]).map(r => (
                      <Button key={r} type="button" variant={role === r ? "default" : "outline"} className="flex-1" onClick={() => setRole(r)}>
                        {r}
                      </Button>
                    ))}
                  </div>
                </div>
                {role === "STUDENT" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Student ID</Label>
                      <Input value={studentId} onChange={e => setStudentId(e.target.value)} placeholder="STU004" className="bg-secondary/50 border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Input value={department} onChange={e => setDepartment(e.target.value)} placeholder="CS" className="bg-secondary/50 border-white/10" />
                    </div>
                  </div>
                )}
              </>
            )}
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@college.edu" required className="bg-secondary/50 border-white/10" />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="bg-secondary/50 border-white/10 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 rounded-lg bg-secondary/40 p-3 text-xs text-muted-foreground space-y-1">
              <p className="font-semibold text-foreground/80">Demo Credentials:</p>
              <p>Admin: admin@college.edu / admin123</p>
              <p>Student: rahul@college.edu / student123</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
