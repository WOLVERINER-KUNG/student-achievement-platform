import { useAuth } from "@/context/AuthContext";
import { LogOut, Trophy, User, LayoutDashboard, Award, BarChart3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = user?.role === "ADMIN"
    ? [
        { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { path: "/achievements", label: "Achievements", icon: Award },
        { path: "/leaderboard", label: "Leaderboard", icon: Trophy },
      ]
    : [
        { path: "/dashboard", label: "My Achievements", icon: Award },
        { path: "/leaderboard", label: "Leaderboard", icon: Trophy },
        { path: "/profile", label: "Profile", icon: User },
      ];

  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BarChart3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold gradient-text">ECA Tracker</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map(item => (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive(item.path) ? "secondary" : "ghost"}
                size="sm"
                className="gap-2 text-sm"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Button>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:block">
            {user?.name} <span className="text-xs opacity-60">({user?.role})</span>
          </span>
          <Button variant="ghost" size="sm" onClick={logout} className="gap-2 text-destructive hover:text-destructive">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
