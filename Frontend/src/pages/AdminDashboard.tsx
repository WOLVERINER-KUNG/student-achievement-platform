import { useState } from "react";
import { ACHIEVEMENTS, Achievement, AchievementType, AchievementLevel, AchievementPosition, calculateLeaderboard, getPoints } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Plus, Trash2, Edit, Award, Users, Trophy, TrendingUp, Search, Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const TYPES: AchievementType[] = ["Sports", "Cultural", "Technical", "Other"];
const LEVELS: AchievementLevel[] = ["College", "State", "National"];
const POSITIONS: AchievementPosition[] = ["Winner", "Runner", "Participation"];
const PIE_COLORS = ["hsl(250,80%,62%)", "hsl(170,70%,45%)", "hsl(38,92%,50%)", "hsl(320,70%,50%)"];

const AdminDashboard = () => {
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterLevel, setFilterLevel] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ studentId: "", studentName: "", activityName: "", type: "Sports" as AchievementType, level: "College" as AchievementLevel, position: "Winner" as AchievementPosition, date: "", description: "" });
  const { toast } = useToast();

  const filtered = achievements.filter(a => {
    const matchesSearch = a.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || a.activityName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || a.type === filterType;
    const matchesLevel = filterLevel === "all" || a.level === filterLevel;
    return matchesSearch && matchesType && matchesLevel;
  });

  const typeData = TYPES.map(t => ({ name: t, count: achievements.filter(a => a.type === t).length }));
  const levelData = LEVELS.map(l => ({ name: l, value: achievements.filter(a => a.level === l).length }));
  const leaderboard = calculateLeaderboard(achievements);
  const totalPoints = achievements.reduce((s, a) => s + getPoints(a.position), 0);

  const resetForm = () => setForm({ studentId: "", studentName: "", activityName: "", type: "Sports", level: "College", position: "Winner", date: "", description: "" });

  const handleSave = () => {
    if (!form.studentId || !form.studentName || !form.activityName || !form.date) {
      toast({ title: "Error", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    if (editingId) {
      setAchievements(prev => prev.map(a => a.id === editingId ? { ...a, ...form } : a));
      toast({ title: "Updated", description: "Achievement updated successfully." });
    } else {
      const newAchievement: Achievement = { id: String(Date.now()), ...form };
      setAchievements(prev => [...prev, newAchievement]);
      toast({ title: "Added", description: "Achievement added successfully." });
    }
    setDialogOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleEdit = (a: Achievement) => {
    setForm({ studentId: a.studentId, studentName: a.studentName, activityName: a.activityName, type: a.type, level: a.level, position: a.position, date: a.date, description: a.description });
    setEditingId(a.id);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setAchievements(prev => prev.filter(a => a.id !== id));
    toast({ title: "Deleted", description: "Achievement removed." });
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Achievements Report", 14, 22);
    doc.setFontSize(10);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 30);
    autoTable(doc, {
      startY: 36,
      head: [["Student", "Activity", "Type", "Level", "Position", "Date"]],
      body: filtered.map(a => [a.studentName, a.activityName, a.type, a.level, a.position, a.date]),
    });
    doc.save("achievements_report.pdf");
  };

  const positionBadge = (p: AchievementPosition) => {
    const v = p === "Winner" ? "default" : p === "Runner" ? "secondary" : "outline";
    return <Badge variant={v}>{p}</Badge>;
  };

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Award, label: "Total Achievements", value: achievements.length, color: "text-purple-400" },
            { icon: Users, label: "Students", value: leaderboard.length, color: "text-cyan-400" },
            { icon: Trophy, label: "Winners", value: achievements.filter(a => a.position === "Winner").length, color: "text-yellow-400" },
            { icon: TrendingUp, label: "Total Points", value: totalPoints, color: "text-green-400" },
          ].map(stat => (
            <Card key={stat.label} className="glass border-white/10">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`rounded-xl bg-secondary/60 p-3 ${stat.color}`}><stat.icon className="h-6 w-6" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass border-white/10">
            <CardHeader><CardTitle className="text-lg">Achievements by Type</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={typeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,20%,22%)" />
                  <XAxis dataKey="name" stroke="hsl(215,20%,55%)" fontSize={12} />
                  <YAxis stroke="hsl(215,20%,55%)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(220,25%,14%)", border: "1px solid hsl(220,20%,22%)", borderRadius: 8 }} />
                  <Bar dataKey="count" fill="hsl(250,80%,62%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="glass border-white/10">
            <CardHeader><CardTitle className="text-lg">Level Distribution</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={levelData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {levelData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip contentStyle={{ background: "hsl(220,25%,14%)", border: "1px solid hsl(220,20%,22%)", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Achievements table */}
        <Card className="glass border-white/10">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-lg">All Achievements</CardTitle>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9 w-48 bg-secondary/50 border-white/10" />
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-32 bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={filterLevel} onValueChange={setFilterLevel}>
                  <SelectTrigger className="w-32 bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    {LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" onClick={exportPDF} className="gap-1"><Download className="h-4 w-4" />PDF</Button>
                <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) { setEditingId(null); resetForm(); } }}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-1"><Plus className="h-4 w-4" />Add</Button>
                  </DialogTrigger>
                  <DialogContent className="glass-strong border-white/10 max-w-lg">
                    <DialogHeader><DialogTitle>{editingId ? "Edit" : "Add"} Achievement</DialogTitle></DialogHeader>
                    <div className="grid gap-4 py-2">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1"><Label>Student ID *</Label><Input value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
                        <div className="space-y-1"><Label>Student Name *</Label><Input value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
                      </div>
                      <div className="space-y-1"><Label>Activity Name *</Label><Input value={form.activityName} onChange={e => setForm({ ...form, activityName: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1"><Label>Type</Label><Select value={form.type} onValueChange={v => setForm({ ...form, type: v as AchievementType })}><SelectTrigger className="bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger><SelectContent>{TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select></div>
                        <div className="space-y-1"><Label>Level</Label><Select value={form.level} onValueChange={v => setForm({ ...form, level: v as AchievementLevel })}><SelectTrigger className="bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger><SelectContent>{LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select></div>
                        <div className="space-y-1"><Label>Position</Label><Select value={form.position} onValueChange={v => setForm({ ...form, position: v as AchievementPosition })}><SelectTrigger className="bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger><SelectContent>{POSITIONS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select></div>
                      </div>
                      <div className="space-y-1"><Label>Date *</Label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="bg-secondary/50 border-white/10" /></div>
                      <div className="space-y-1"><Label>Description</Label><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="bg-secondary/50 border-white/10" rows={3} /></div>
                      <Button onClick={handleSave}>{editingId ? "Update" : "Add"} Achievement</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-white/10 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead>Student</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map(a => (
                    <TableRow key={a.id} className="border-white/5 hover:bg-secondary/30">
                      <TableCell className="font-medium">{a.studentName}<br /><span className="text-xs text-muted-foreground">{a.studentId}</span></TableCell>
                      <TableCell>{a.activityName}</TableCell>
                      <TableCell><Badge variant="outline">{a.type}</Badge></TableCell>
                      <TableCell>{a.level}</TableCell>
                      <TableCell>{positionBadge(a.position)}</TableCell>
                      <TableCell className="text-sm">{a.date}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(a)}><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(a.id)} className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 && (
                    <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No achievements found.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;
