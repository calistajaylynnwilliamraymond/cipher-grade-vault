import { Link } from "react-router-dom";
import { Shield, Users, GraduationCap, Lock, Zap, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roleCards = [
  {
    role: "Owner",
    path: "/owner",
    icon: Shield,
    title: "Contract Management",
    description: "Manage teacher authorization and contract status",
    features: ["Teacher Authorization", "Contract Information", "Audit Log Monitoring"],
    gradient: "from-primary to-primary-glow",
  },
  {
    role: "Teacher",
    path: "/teacher",
    icon: Users,
    title: "Teacher Portal",
    description: "Submit and manage encrypted grades",
    features: ["Encrypted Grade Submission", "Grade Update Records", "Student Grade Management"],
    gradient: "from-accent to-cyan-400",
  },
  {
    role: "Student",
    path: "/student",
    icon: GraduationCap,
    title: "Student Center",
    description: "View decrypted grades and manage access permissions",
    features: ["Grade Decryption", "Access Authorization", "Grade Sharing Control"],
    gradient: "from-purple-500 to-pink-500",
  },
];

const features = [
  {
    icon: Lock,
    title: "Fully Homomorphic Encryption",
    description: "Protect grade data privacy using FHE technology",
  },
  {
    icon: Zap,
    title: "On-Chain Storage",
    description: "Grade data permanently stored on Sepolia Testnet",
  },
  {
    icon: Eye,
    title: "Fine-Grained Access",
    description: "Students can selectively authorize third parties to view grades",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm">
          <Lock className="w-4 h-4" />
          <span>FHE-Based Privacy Protection</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold">
          <span className="text-gradient">CipherGrade</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Decentralized grade management system using Fully Homomorphic Encryption
          <br />
          Secure · Transparent · Verifiable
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
                    Enter {card.role}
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
              <p className="font-semibold text-accent">System Status</p>
              <p className="text-sm text-muted-foreground">Sepolia Testnet · FHE SDK Ready</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-green-500">Operational</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
