import { Link } from "react-router-dom";
import { Shield, Users, GraduationCap, Lock, Zap, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roleCards = [
  {
    role: "Owner",
    path: "/owner",
    icon: Shield,
    title: "合约管理",
    description: "管理教师授权，查看合约状态",
    features: ["教师授权管理", "合约信息查看", "审计日志监控"],
    gradient: "from-primary to-primary-glow",
  },
  {
    role: "Teacher",
    path: "/teacher",
    icon: Users,
    title: "教师工作台",
    description: "提交和管理加密成绩",
    features: ["加密成绩提交", "成绩更新记录", "学生成绩管理"],
    gradient: "from-accent to-cyan-400",
  },
  {
    role: "Student",
    path: "/student",
    icon: GraduationCap,
    title: "学生中心",
    description: "查看解密成绩，管理访问权限",
    features: ["成绩解密查看", "授权访问管理", "成绩分享控制"],
    gradient: "from-purple-500 to-pink-500",
  },
];

const features = [
  {
    icon: Lock,
    title: "全同态加密",
    description: "使用 FHE 技术保护成绩数据隐私",
  },
  {
    icon: Zap,
    title: "链上存储",
    description: "成绩数据永久存储在 Sepolia 测试网",
  },
  {
    icon: Eye,
    title: "细粒度访问",
    description: "学生可选择性授权第三方查看成绩",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm">
          <Lock className="w-4 h-4" />
          <span>基于 FHE 的隐私保护</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold">
          <span className="text-gradient">CipherGrade</span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          使用全同态加密技术的去中心化成绩管理系统
          <br />
          安全 · 透明 · 可验证
        </p>
      </div>

      {/* Role Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {roleCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.role} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/80 backdrop-blur">
              <CardHeader>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {card.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={card.path}>
                  <Button className="w-full bg-gradient-to-r from-primary to-primary-glow hover:opacity-90">
                    进入 {card.role}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="text-center space-y-3 p-6 rounded-xl bg-card/50 border border-border/50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* Status Banner */}
      <Card className="border-accent/30 bg-gradient-to-r from-accent/5 to-transparent">
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-semibold text-accent">系统状态</p>
              <p className="text-sm text-muted-foreground">Sepolia 测试网 · FHE SDK 已就绪</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-green-500">运行正常</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
