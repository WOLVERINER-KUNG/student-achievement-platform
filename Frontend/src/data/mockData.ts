export type AchievementType = "Sports" | "Cultural" | "Technical" | "Other";
export type AchievementLevel = "College" | "State" | "National";
export type AchievementPosition = "Winner" | "Runner" | "Participation";

export interface Achievement {
  id: string;
  studentId: string;
  studentName: string;
  activityName: string;
  type: AchievementType;
  level: AchievementLevel;
  position: AchievementPosition;
  date: string;
  description: string;
  certificateUrl?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "1", studentId: "STU001", studentName: "Rahul Sharma", activityName: "Inter-College Cricket Tournament", type: "Sports", level: "College", position: "Winner", date: "2024-03-15", description: "Led the team as captain to victory in the annual inter-college cricket tournament." },
  { id: "2", studentId: "STU001", studentName: "Rahul Sharma", activityName: "National Hackathon 2024", type: "Technical", level: "National", position: "Runner", date: "2024-06-20", description: "Built an AI-powered healthcare app, secured 2nd place among 500+ teams." },
  { id: "3", studentId: "STU001", studentName: "Rahul Sharma", activityName: "State Level Debate", type: "Cultural", level: "State", position: "Winner", date: "2024-01-10", description: "Won first place in the state-level inter-college debate competition." },
  { id: "4", studentId: "STU002", studentName: "Priya Patel", activityName: "Classical Dance Competition", type: "Cultural", level: "State", position: "Winner", date: "2024-04-05", description: "Performed Bharatanatyam and won the state-level cultural fest." },
  { id: "5", studentId: "STU002", studentName: "Priya Patel", activityName: "Robotics Challenge", type: "Technical", level: "College", position: "Runner", date: "2024-02-28", description: "Designed an autonomous line-following robot for the college tech fest." },
  { id: "6", studentId: "STU002", studentName: "Priya Patel", activityName: "National Science Olympiad", type: "Technical", level: "National", position: "Participation", date: "2024-07-12", description: "Participated in the National Science Olympiad representing the college." },
  { id: "7", studentId: "STU003", studentName: "Amit Kumar", activityName: "State Basketball Championship", type: "Sports", level: "State", position: "Runner", date: "2024-05-18", description: "Secured runner-up position in the state basketball championship." },
  { id: "8", studentId: "STU003", studentName: "Amit Kumar", activityName: "College Annual Day Drama", type: "Cultural", level: "College", position: "Winner", date: "2024-09-01", description: "Directed and acted in the winning drama during the annual day celebration." },
  { id: "9", studentId: "STU003", studentName: "Amit Kumar", activityName: "National Coding Contest", type: "Technical", level: "National", position: "Winner", date: "2024-08-22", description: "Won first place in the national-level competitive coding contest." },
  { id: "10", studentId: "STU001", studentName: "Rahul Sharma", activityName: "Marathon 10K Run", type: "Sports", level: "State", position: "Participation", date: "2024-11-05", description: "Participated in the state-level 10K marathon event." },
  { id: "11", studentId: "STU002", studentName: "Priya Patel", activityName: "Photography Contest", type: "Cultural", level: "College", position: "Winner", date: "2024-10-15", description: "Won the college photography contest with a nature theme portfolio." },
  { id: "12", studentId: "STU003", studentName: "Amit Kumar", activityName: "College Chess Tournament", type: "Sports", level: "College", position: "Winner", date: "2024-04-20", description: "Won the inter-department chess tournament." },
];

export function getPoints(position: AchievementPosition): number {
  switch (position) {
    case "Winner": return 5;
    case "Runner": return 3;
    case "Participation": return 1;
  }
}

export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  totalPoints: number;
  achievements: number;
  rank: number;
}

export function calculateLeaderboard(achievements: Achievement[]): LeaderboardEntry[] {
  const map = new Map<string, { name: string; points: number; count: number }>();
  achievements.forEach(a => {
    const existing = map.get(a.studentId) || { name: a.studentName, points: 0, count: 0 };
    existing.points += getPoints(a.position);
    existing.count += 1;
    map.set(a.studentId, existing);
  });
  return Array.from(map.entries())
    .map(([studentId, data]) => ({ studentId, studentName: data.name, totalPoints: data.points, achievements: data.count, rank: 0 }))
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));
}
