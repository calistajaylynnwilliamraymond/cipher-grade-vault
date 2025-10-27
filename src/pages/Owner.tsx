import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, UserPlus, UserMinus, Zap, FileText, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/useWallet";
import { useContract } from "@/hooks/useContract";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Owner = () => {
  const [authorizeAddress, setAuthorizeAddress] = useState("");
  const [revokeAddress, setRevokeAddress] = useState("");
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isRevoking, setIsRevoking] = useState(false);
  const [isSelfAuthorizing, setIsSelfAuthorizing] = useState(false);

  const { toast } = useToast();
  const { isConnected, address, connect, isConnecting, isWalletInstalled, isCorrectNetwork, switchToSepolia } = useWallet();
  const { authorizeTeacher, deauthorizeTeacher, authorizeYouAsTeacher } = useContract();

  const handleAuthorize = async () => {
    if (!authorizeAddress) {
      toast({
        title: "Invalid address",
        description: "Please enter a valid teacher address",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsAuthorizing(true);
      await authorizeTeacher(authorizeAddress);
      setAuthorizeAddress("");
    } catch (error) {
      console.error('Authorization failed:', error);
    } finally {
      setIsAuthorizing(false);
    }
  };

  const handleDeauthorize = async () => {
    if (!revokeAddress) {
      toast({
        title: "Invalid address",
        description: "Please enter a valid teacher address",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsRevoking(true);
      await deauthorizeTeacher(revokeAddress);
      setRevokeAddress("");
    } catch (error) {
      console.error('Deauthorization failed:', error);
    } finally {
      setIsRevoking(false);
    }
  };

  const handleSelfAuthorize = async () => {
    try {
      setIsSelfAuthorizing(true);
      await authorizeYouAsTeacher();
    } catch (error) {
      console.error('Self-authorization failed:', error);
    } finally {
      setIsSelfAuthorizing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Owner Dashboard</h1>
          <p className="text-muted-foreground">Contract management and teacher authorization</p>
        </div>
      </div>

      {/* Wallet Connection Alert */}
      {!isConnected && (
        <Alert className="border-yellow-500/30 bg-yellow-500/5">
          <AlertCircle className="h-4 w-4 text-yellow-500" />
          <AlertDescription className="flex items-center justify-between">
            <span>Please connect your wallet to manage teachers</span>
            <Button onClick={connect} disabled={isConnecting || !isWalletInstalled} size="sm">
              {isConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                'Connect Wallet'
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Network Warning */}
      {isConnected && !isCorrectNetwork && (
        <Alert className="border-red-500/30 bg-red-500/5">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="flex items-center justify-between">
            <span>Please switch to Sepolia testnet</span>
            <Button onClick={switchToSepolia} size="sm" variant="destructive">
              Switch Network
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Contract Info */}
      <Card>
        <CardHeader>
          <CardTitle>Contract Information</CardTitle>
          <CardDescription>Current contract status and network information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Owner Address</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg font-mono text-sm">
                0x742d...3B8E
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Contract Address</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg font-mono text-sm">
                0xABCD...1234
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Network</Label>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Sepolia Testnet</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Authorized Teachers</Label>
              <div className="px-4 py-2 bg-secondary rounded-lg text-sm">
                3 teachers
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
              Authorize Teacher
            </CardTitle>
            <CardDescription>Enter address to grant teacher permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Teacher Wallet Address</Label>
              <Input
                placeholder="0x..."
                value={authorizeAddress}
                onChange={(e) => setAuthorizeAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <Button
              onClick={handleAuthorize}
              className="w-full bg-gradient-to-r from-primary to-primary-glow"
              disabled={!authorizeAddress || !isConnected || !isCorrectNetwork || isAuthorizing}
            >
              {isAuthorizing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Authorizing...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Authorize as Teacher
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserMinus className="w-5 h-5 text-destructive" />
              Revoke Authorization
            </CardTitle>
            <CardDescription>Remove teacher permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Teacher Wallet Address</Label>
              <Input
                placeholder="0x..."
                value={revokeAddress}
                onChange={(e) => setRevokeAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <Button
              onClick={handleDeauthorize}
              variant="destructive"
              className="w-full"
              disabled={!revokeAddress || !isConnected || !isCorrectNetwork || isRevoking}
            >
              {isRevoking ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Revoking...
                </>
              ) : (
                <>
                  <UserMinus className="w-4 h-4 mr-2" />
                  Revoke Teacher Permission
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Test Tools */}
      <Card className="border-accent/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Test Tools
          </CardTitle>
          <CardDescription>Quick actions for testing environment only</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleSelfAuthorize}
            variant="outline"
            className="border-accent/30 text-accent hover:bg-accent/10"
            disabled={!isConnected || !isCorrectNetwork || isSelfAuthorizing}
          >
            {isSelfAuthorizing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Authorizing...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Self-Authorize as Teacher (Test)
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Recent Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Recent Authorization Events
          </CardTitle>
          <CardDescription>Teacher authorization change records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: "Authorized", address: "0x123...ABC", time: "2 minutes ago" },
              { type: "Revoked", address: "0x456...DEF", time: "1 hour ago" },
              { type: "Authorized", address: "0x789...GHI", time: "3 hours ago" },
            ].map((event, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      event.type === "Authorized" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-sm">
                    <span className="font-medium">{event.type}</span> Teacher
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
