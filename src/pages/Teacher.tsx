import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, Upload, History, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Teacher = () => {
  const [studentAddress, setStudentAddress] = useState("");
  const [score, setScore] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "成绩已提交",
      description: `学生 ${studentAddress.slice(0, 6)}...${studentAddress.slice(-4)} 的加密成绩已上链`,
    });
    setStudentAddress("");
    setScore("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
          <Users className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">教师工作台</h1>
          <p className="text-muted-foreground">提交和管理加密成绩</p>
        </div>
      </div>

      {/* Status Alert */}
      <Alert className="border-primary/30 bg-primary/5">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertDescription>
          您已通过授权验证。提交的成绩将通过 FHE SDK 加密后上链。
        </AlertDescription>
      </Alert>

      {/* Submit Score */}
      <Card className="border-accent/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-accent" />
            提交加密成绩
          </CardTitle>
          <CardDescription>输入学生地址和分数，系统将自动生成加密证明</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>学生钱包地址</Label>
              <Input
                placeholder="0x..."
                value={studentAddress}
                onChange={(e) => setStudentAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label>成绩分数 (0-100)</Label>
              <Input
                type="number"
                placeholder="85"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                min="0"
                max="100"
              />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
            <p className="text-sm font-medium">加密流程</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>1. FHE SDK 生成 externalEuint32 格式的加密数据</li>
              <li>2. 生成零知识证明 (inputProof)</li>
              <li>3. 调用智能合约 submitScore 方法</li>
              <li>4. 成绩加密存储在链上</li>
            </ul>
          </div>

          <Button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-accent to-cyan-400 hover:opacity-90 text-background"
            disabled={!studentAddress || !score}
          >
            <Upload className="w-4 h-4 mr-2" />
            提交加密成绩
          </Button>
        </CardContent>
      </Card>

      {/* Submission History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            我的提交记录
          </CardTitle>
          <CardDescription>基于链上事件的成绩提交历史</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                student: "0x123...ABC",
                event: "ScoreSubmitted",
                time: "5 分钟前",
                tx: "0xabc...123",
                status: "confirmed",
              },
              {
                student: "0x456...DEF",
                event: "ScoreUpdated",
                time: "1 小时前",
                tx: "0xdef...456",
                status: "confirmed",
              },
              {
                student: "0x789...GHI",
                event: "ScoreSubmitted",
                time: "2 小时前",
                tx: "0xghi...789",
                status: "confirmed",
              },
            ].map((record, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Upload className="w-4 h-4 text-accent" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-background px-2 py-1 rounded">{record.student}</code>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                        {record.event}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      交易: {record.tx} · {record.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-xs text-green-500">已确认</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Teacher;
