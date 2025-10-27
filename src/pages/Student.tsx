import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Eye, UserPlus, Lock, Unlock, Loader2, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useWallet } from "@/hooks/useWallet";
import { useContract } from "@/hooks/useContract";

const Student = () => {
  const [grantAddress, setGrantAddress] = useState("");
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [decryptedScore, setDecryptedScore] = useState<number | null>(null);
  const [encryptedScore, setEncryptedScore] = useState<string | null>(null);
  const [hasScore, setHasScore] = useState(false);

  const { toast } = useToast();
  const { isConnected, address, connect, isConnecting, isWalletInstalled, isCorrectNetwork, switchToSepolia } = useWallet();
  const { getStudentScore, decryptScore, grantAccess, isLoading } = useContract();

  // Check if student has a score
  useEffect(() => {
    const checkScore = async () => {
      if (isConnected && address && isCorrectNetwork) {
        try {
          const score = await getStudentScore();
          if (score && score !== '0x0000000000000000000000000000000000000000000000000000000000000000') {
            setHasScore(true);
            setEncryptedScore(score);
          }
        } catch (error: any) {
          // Silently ignore expected errors (no contract address, not connected, etc.)
          // These are normal states and not actual errors
          if (!error.message?.includes('Contract address not configured') &&
              !error.message?.includes('Address not provided')) {
            console.error('Failed to get score:', error);
          }
        }
      }
    };

    checkScore();
  }, [isConnected, address, isCorrectNetwork, getStudentScore]);

  const handleDecrypt = async () => {
    if (!encryptedScore) {
      toast({
        title: "No grade data",
        description: "Please confirm that the teacher has submitted your grade",
        variant: "destructive",
      });
      return;
    }

    try {
      const score = await decryptScore(encryptedScore);
      setDecryptedScore(score);
      setIsDecrypted(true);
      toast({
        title: "Grade decrypted",
        description: "Successfully decrypted your grade data using FHE SDK",
      });
    } catch (error) {
      console.error('Decryption failed:', error);
    }
  };

  const handleGrantAccess = async () => {
    if (!hasScore) {
      toast({
        title: "No grade data",
        description: "You can only grant access after your grade has been submitted",
        variant: "destructive",
      });
      return;
    }
    if (!grantAddress) {
      toast({
        title: "Invalid address",
        variant: "destructive",
      });
      return;
    }

    try {
      await grantAccess(grantAddress);
      setGrantAddress("");
    } catch (error) {
      console.error('Grant access failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Student Center</h1>
          <p className="text-muted-foreground">View decrypted grades and manage access permissions</p>
        </div>
      </div>

      {/* Wallet Connection */}
      {!isConnected && (
        <Alert className="border-yellow-500/30 bg-yellow-500/5">
          <AlertCircle className="h-4 w-4 text-yellow-500" />
          <AlertDescription className="flex items-center justify-between">
            <span>Please connect your wallet to view your grades</span>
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

      {/* My Score */}
      <Card className="border-purple-500/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-purple-400" />
            My Grade
          </CardTitle>
          <CardDescription>Decrypt and view your encrypted grade using FHE SDK</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!hasScore ? (
            <Alert>
              <Lock className="h-4 w-4" />
              <AlertDescription>
                No grade data yet. Please confirm that the teacher has submitted your grade.
              </AlertDescription>
            </Alert>
          ) : !isDecrypted ? (
            <>
              <Alert>
                <Lock className="h-4 w-4" />
                <AlertDescription>
                  Your grade is encrypted and stored on-chain. Click the button below to decrypt and view it using FHE SDK.
                </AlertDescription>
              </Alert>
              <Button
                onClick={handleDecrypt}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90"
                disabled={!isConnected || !isCorrectNetwork || isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Decrypting...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Decrypt and View Grade
                  </>
                )}
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <Alert className="border-green-500/30 bg-green-500/5">
                <Unlock className="h-4 w-4 text-green-500" />
                <AlertDescription className="text-green-500">Grade decryption successful</AlertDescription>
              </Alert>

              <div className="p-8 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-center space-y-2">
                <p className="text-sm text-muted-foreground">Your Grade</p>
                <p className="text-6xl font-bold text-gradient">{decryptedScore !== null ? decryptedScore : '--'}</p>
                <p className="text-xs text-muted-foreground mt-4">
                  Decrypted · Using FHE SDK client-side decryption
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
                <p className="text-sm font-medium">Decryption Information</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Decrypted using FHE SDK on client side</li>
                  <li>• Decryption key derived from your wallet private key</li>
                  <li>• Grade data is only visible to you (unless you grant access)</li>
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
            Grant Access Permission
          </CardTitle>
          <CardDescription>Allow third parties to view your decrypted grade (for employment or further education)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Authorized Entity Address</Label>
            <Input
              placeholder="0x... (school, employer, etc.)"
              value={grantAddress}
              onChange={(e) => setGrantAddress(e.target.value)}
              className="font-mono"
            />
          </div>

          <Alert>
            <AlertDescription className="text-xs">
              Authorized list cannot be queried on-chain, please keep your own records. After authorization, they can call the contract to decrypt your grade.
            </AlertDescription>
          </Alert>

          <Button
            onClick={handleGrantAccess}
            className="w-full"
            variant="outline"
            disabled={!isConnected || !isCorrectNetwork || !grantAddress || isLoading || !hasScore}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Authorizing...
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" />
                Grant Decryption Permission
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Access History (Local Memo) */}
      <Card>
        <CardHeader>
          <CardTitle>Authorization Record (Local Memo)</CardTitle>
          <CardDescription>List of addresses you have granted access to</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { address: "0xAAA...111", name: "Tech Company HR", time: "2024-10-15" },
              { address: "0xBBB...222", name: "Graduate School Admissions", time: "2024-10-10" },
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
                    Revoke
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
