import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Eye, UserPlus, Lock, Unlock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Student = () => {
  const [grantAddress, setGrantAddress] = useState("");
  const [isDecrypted, setIsDecrypted] = useState(false);
  const { toast } = useToast();

  const handleDecrypt = () => {
    setIsDecrypted(true);
    toast({
      title: "成绩已解密",
      description: "使用 FHE SDK 成功解密您的成绩数据",
    });
  };

  const handleGrantAccess = () => {
    toast({
      title: "授权成功",
      description: `已授予 ${grantAddress.slice(0, 6)}...${grantAddress.slice(-4)} 查看权限`,
    });
    setGrantAddress("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">学生中心</h1>
          <p className="text-muted-foreground">查看解密成绩与管理访问权限</p>
        </div>
      </div>

      {/* My Score */}
      <Card className="border-purple-500/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-purple-400" />
            我的成绩
          </CardTitle>
          <CardDescription>使用 FHE SDK 解密查看您的加密成绩</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isDecrypted ? (
            <>
              <Alert>
                <Lock className="h-4 w-4" />
                <AlertDescription>
                  您的成绩已加密存储在链上。点击下方按钮使用 FHE SDK 解密查看。
                </AlertDescription>
              </Alert>
              <Button
                onClick={handleDecrypt}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90"
              >
                <Unlock className="w-4 h-4 mr-2" />
                解密查看成绩
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <Alert className="border-green-500/30 bg-green-500/5">
                <Unlock className="h-4 w-4 text-green-500" />
                <AlertDescription className="text-green-500">成绩解密成功</AlertDescription>
              </Alert>

              <div className="p-8 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-center space-y-2">
                <p className="text-sm text-muted-foreground">您的成绩</p>
                <p className="text-6xl font-bold text-gradient">85</p>
                <p className="text-xs text-muted-foreground mt-4">
                  已解密 · 教师提交于 2024-10-20
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
                <p className="text-sm font-medium">解密信息</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• 使用 FHE SDK 客户端解密</li>
                  <li>• 解密密钥由您的钱包私钥派生</li>
                  <li>• 成绩数据仅您可见（除非主动授权）</li>
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Grant Access */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            授予访问权限
          </CardTitle>
          <CardDescription>允许第三方查看您的解密成绩（用于就业或升学）</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>授权对象地址</Label>
            <Input
              placeholder="0x... (学校、雇主等)"
              value={grantAddress}
              onChange={(e) => setGrantAddress(e.target.value)}
              className="font-mono"
            />
          </div>

          <Alert>
            <AlertDescription className="text-xs">
              链上无法查询已授权列表，请自行记录授权对象。授权后对方可调用合约解密您的成绩。
            </AlertDescription>
          </Alert>

          <Button
            onClick={handleGrantAccess}
            className="w-full"
            variant="outline"
            disabled={!grantAddress}
          >
            <UserPlus className="w-4 h-4 mr-2" />
            授予解密权限
          </Button>
        </CardContent>
      </Card>

      {/* Access History (Local Memo) */}
      <Card>
        <CardHeader>
          <CardTitle>授权记录（本地备忘）</CardTitle>
          <CardDescription>您授予过访问权限的地址列表</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { address: "0xAAA...111", name: "某科技公司 HR", time: "2024-10-15" },
              { address: "0xBBB...222", name: "研究生院招生办", time: "2024-10-10" },
            ].map((record, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
              >
                <div className="space-y-1">
                  <code className="text-xs bg-background px-2 py-1 rounded">{record.address}</code>
                  <p className="text-xs text-muted-foreground">{record.name}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs text-muted-foreground">{record.time}</p>
                  <Button variant="ghost" size="sm" className="text-xs h-6">
                    撤销
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Student;
