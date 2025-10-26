import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, Network, Globe, Moon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Settings = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <SettingsIcon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">设置</h1>
          <p className="text-muted-foreground">网络配置与系统设置</p>
        </div>
      </div>

      {/* Network Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5" />
            网络与合约配置
          </CardTitle>
          <CardDescription>Sepolia 测试网与 FHE 节点设置</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>合约地址</Label>
            <Input value="0xABCD1234...5678" readOnly className="font-mono" />
          </div>

          <div className="space-y-2">
            <Label>网络</Label>
            <Input value="Sepolia Testnet" readOnly />
          </div>

          <div className="space-y-2">
            <Label>FHE 节点 RPC</Label>
            <Input value="https://fhe-node.sepolia.eth" readOnly className="font-mono" />
          </div>

          <Alert className="border-green-500/30 bg-green-500/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <AlertDescription className="text-green-500">所有服务运行正常</AlertDescription>
            </div>
          </Alert>

          <Button variant="outline" className="w-full">检查网络状态</Button>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>系统状态自检</CardTitle>
          <CardDescription>FHE SDK 与依赖检查</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "FHE SDK", status: "正常", version: "v2.1.0" },
              { name: "Web3 Provider", status: "已连接", version: "MetaMask" },
              { name: "Sepolia RPC", status: "在线", version: "200ms" },
              { name: "合约 ABI", status: "已加载", version: "v1.0.0" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
              >
                <div className="space-y-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.version}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-green-500">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            偏好设置
          </CardTitle>
          <CardDescription>语言、主题等个性化配置</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>语言</Label>
              <p className="text-sm text-muted-foreground">选择界面语言</p>
            </div>
            <Button variant="outline" size="sm">
              中文 🇨🇳
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="flex items-center gap-2">
                <Moon className="w-4 h-4" />
                暗色模式
              </Label>
              <p className="text-sm text-muted-foreground">当前已启用暗色主题</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>显示测试数据</Label>
              <p className="text-sm text-muted-foreground">在页面中显示模拟数据</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="border-primary/30">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <h3 className="text-lg font-semibold text-gradient">CipherGrade v1.0.0</h3>
            <p className="text-sm text-muted-foreground">
              基于全同态加密的去中心化成绩管理系统
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>Sepolia Testnet</span>
              <span>•</span>
              <span>FHE SDK v2.1.0</span>
              <span>•</span>
              <span>Solidity ^0.8.0</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
