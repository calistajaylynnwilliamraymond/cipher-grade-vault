import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, UserPlus, UserMinus, Zap, FileText } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Owner = () => {
  const [teacherAddress, setTeacherAddress] = useState("");
  const { toast } = useToast();

  const handleAuthorize = () => {
    toast({
      title: "授权成功",
      description: `教师地址 ${teacherAddress.slice(0, 6)}...${teacherAddress.slice(-4)} 已被授权`,
    });
    setTeacherAddress("");
  };

  const handleDeauthorize = () => {
    toast({
      title: "取消授权",
      description: `教师地址 ${teacherAddress.slice(0, 6)}...${teacherAddress.slice(-4)} 授权已撤销`,
      variant: "destructive",
    });
    setTeacherAddress("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Owner 管理台</h1>
          <p className="text-muted-foreground">合约管理与教师授权</p>
        </div>
      </div>

      {/* Contract Info */}
      <Card>
        <CardHeader>
          <CardTitle>合约信息</CardTitle>
          <CardDescription>当前合约状态与网络信息</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Owner 地址</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg font-mono text-sm">
                0x742d...3B8E
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">合约地址</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg font-mono text-sm">
                0xABCD...1234
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">网络</Label>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Sepolia Testnet</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">已授权教师</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg text-sm">
                3 位教师
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teacher Management */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" />
              授权教师
            </CardTitle>
            <CardDescription>输入地址授予教师权限</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>教师钱包地址</Label>
              <Input
                placeholder="0x..."
                value={teacherAddress}
                onChange={(e) => setTeacherAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <Button
              onClick={handleAuthorize}
              className="w-full bg-gradient-to-r from-primary to-primary-glow"
              disabled={!teacherAddress}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              授权为教师
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserMinus className="w-5 h-5 text-destructive" />
              撤销授权
            </CardTitle>
            <CardDescription>取消教师权限</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>教师钱包地址</Label>
              <Input
                placeholder="0x..."
                value={teacherAddress}
                onChange={(e) => setTeacherAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <Button
              onClick={handleDeauthorize}
              variant="destructive"
              className="w-full"
              disabled={!teacherAddress}
            >
              <UserMinus className="w-4 h-4 mr-2" />
              撤销教师权限
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Test Tools */}
      <Card className="border-accent/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            测试工具
          </CardTitle>
          <CardDescription>仅用于测试环境的快捷操作</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="border-accent/30 text-accent hover:bg-accent/10">
            <Zap className="w-4 h-4 mr-2" />
            自授权为教师（测试用）
          </Button>
        </CardContent>
      </Card>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            最近的授权事件
          </CardTitle>
          <CardDescription>教师授权变更记录</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: "授权", address: "0x123...ABC", time: "2 分钟前" },
              { type: "撤销", address: "0x456...DEF", time: "1 小时前" },
              { type: "授权", address: "0x789...GHI", time: "3 小时前" },
            ].map((event, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      event.type === "授权" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-sm">
                    <span className="font-medium">{event.type}</span> 教师
                  </span>
                  <code className="text-xs bg-background px-2 py-1 rounded">{event.address}</code>
                </div>
                <span className="text-xs text-muted-foreground">{event.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Owner;
