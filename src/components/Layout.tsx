import { Link, useLocation } from "react-router-dom";
import { Shield, Users, GraduationCap, FileText, Settings, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "首页", icon: Home },
  { path: "/owner", label: "Owner 管理", icon: Shield },
  { path: "/teacher", label: "教师台", icon: Users },
  { path: "/student", label: "学生台", icon: GraduationCap },
  { path: "/events", label: "审计日志", icon: FileText },
  { path: "/settings", label: "设置", icon: Settings },
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center glow-primary group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">CipherGrade</h1>
                <p className="text-xs text-muted-foreground">FHE 加密成绩系统</p>
              </div>
            </Link>

            <button className="px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary transition-all glow-primary">
              连接钱包
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-border/50 bg-card/30 backdrop-blur-lg">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap",
                    isActive
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-lg py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Powered by FHE Technology · Sepolia Testnet</p>
        </div>
      </footer>
    </div>
  );
};
