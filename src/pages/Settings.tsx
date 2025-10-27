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
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Network configuration and system settings</p>
        </div>
      </div>

      {/* Network Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5" />
            Network & Contract Configuration
          </CardTitle>
          <CardDescription>Sepolia testnet and FHE node settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Contract Address</Label>
            <Input value="0xABCD1234...5678" readOnly className="font-mono" />
          </div>

          <div className="space-y-2">
            <Label>Network</Label>
            <Input value="Sepolia Testnet" readOnly />
          </div>

          <div className="space-y-2">
            <Label>FHE Node RPC</Label>
            <Input value="https://fhe-node.sepolia.eth" readOnly className="font-mono" />
          </div>

          <Alert className="border-green-500/30 bg-green-500/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <AlertDescription className="text-green-500">All services running normally</AlertDescription>
            </div>
          </Alert>

          <Button variant="outline" className="w-full">Check Network Status</Button>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Self-Check</CardTitle>
          <CardDescription>FHE SDK and dependency verification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "FHE SDK", status: "Normal", version: "v2.1.0" },
              { name: "Web3 Provider", status: "Connected", version: "MetaMask" },
              { name: "Sepolia RPC", status: "Online", version: "200ms" },
              { name: "Contract ABI", status: "Loaded", version: "v1.0.0" },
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


      {/* About */}
      <Card className="border-primary/30">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <h3 className="text-lg font-semibold text-gradient">CipherGrade v1.0.0</h3>
            <p className="text-sm text-muted-foreground">
              Decentralized grade management system based on Fully Homomorphic Encryption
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
