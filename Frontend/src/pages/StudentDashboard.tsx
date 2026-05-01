import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { ACHIEVEMENTS, Achievement, getPoints } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, Trophy, Star, Search, Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const StudentDashboard = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const myAchievements = ACHIEVEMENTS.filter(a => a.studentId === (user?.studentId || "STU001"));
  const filtered = myAchievements.filter(a => {
    const matchesSearch = a.activityName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || a.type === filterType;
    return matchesSearch && matchesType;
  });

  const totalPoints = myAchievements.reduce((s, a) => s + getPoints(a.position), 0);
  const wins = myAchievements.filter(a => a.position === "Winner").length;

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(`${user?.name} - Achievements`, 14, 22);
    autoTable(doc, {
      startY: 32,
      head: [["Activity", "Type", "Level", "Position", "Date"]],
      body: filtered.map(a => [a.activityName, a.type, a.level, a.position, a.date]),
    });
    doc.save("my_achievements.pdf");
  };

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Award, label: "Achievements", value: myAchievements.length, color: "text-purple-400" },
            { icon: Trophy, label: "Wins", value: wins, color: "text-yellow-400" },
            { icon: Star, label: "Points", value: totalPoints, color: "text-cyan-400" },
          ].map(s => (
            <Card key={s.label} className="glass border-white/10">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`rounded-xl bg-secondary/60 p-3 ${s.color}`}><s.icon className="h-6 w-6" /></div>
                <div><p className="text-sm text-muted-foreground">{s.label}</p><p className="text-2xl font-bold">{s.value}</p></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements */}
        <Card className="glass border-white/10">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-lg">My Achievements</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-9 w-48 bg-secondary/50 border-white/10" />
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-32 bg-secondary/50 border-white/10"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Cultural">Cultural</SelectItem>
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" onClick={exportPDF} className="gap-1"><Download className="h-4 w-4" />PDF</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {filtered.map(a => (
                <div key={a.id} className="glass rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-secondary/30 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{a.activityName}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{a.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <Badge variant="outline">{a.type}</Badge>
                      <Badge variant="secondary">{a.level}</Badge>
                      <Badge variant={a.position === "Winner" ? "default" : "outline"}>{a.position}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{a.date}</p>
                    <p className="text-lg font-bold text-primary mt-1">+{getPoints(a.position)} pts</p>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No achievements found.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StudentDashboard;
