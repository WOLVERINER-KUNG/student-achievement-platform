import { ACHIEVEMENTS, calculateLeaderboard } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

const getRankIcon = (index: number) => {
  if (index === 0) return <Trophy className="h-6 w-6 text-warning" />;
  if (index === 1) return <Medal className="h-6 w-6 text-muted-foreground" />;
  return <Award className="h-6 w-6 text-accent" />;
};

const Leaderboard = () => {
  const leaderboard = calculateLeaderboard(ACHIEVEMENTS);

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold gradient-text">Leaderboard</h1>
          <p className="text-muted-foreground">Top performers based on extracurricular achievements</p>
          <div className="flex justify-center gap-6 text-xs text-muted-foreground mt-2">
            <span>🥇 Winner = 5 pts</span>
            <span>🥈 Runner = 3 pts</span>
            <span>🏅 Participation = 1 pt</span>
          </div>
        </div>

        {leaderboard.map((entry, i) => (
          <Card key={entry.studentId} className={`glass border-white/10 transition-all hover:scale-[1.02] ${i === 0 ? "ring-2 ring-yellow-400/30" : ""}`}>
            <CardContent className="flex items-center gap-5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/60 shrink-0">
                {i < 3 ? getRankIcon(i) : <span className="text-lg font-bold text-muted-foreground">#{entry.rank}</span>}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{entry.studentName}</h3>
                <p className="text-sm text-muted-foreground">{entry.studentId} · {entry.achievements} achievements</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{entry.totalPoints}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
};

export default Leaderboard;
