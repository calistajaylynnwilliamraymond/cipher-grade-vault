import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, Upload, History, AlertCircle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useWallet } from "@/hooks/useWallet";
import { useContract } from "@/hooks/useContract";

const Teacher = () => {
  const [studentAddress, setStudentAddress] = useState("");
  const [score, setScore] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const { toast } = useToast();
  const { isConnected, address, connect, isConnecting, isWalletInstalled, isCorrectNetwork, switchToSepolia } = useWallet();
  const { submitScore, authorizeYouAsTeacher, isAuthorizedTeacher, isLoading } = useContract();

  // Check teacher authorization status
  useEffect(() => {
    const checkAuthorization = async () => {
      if (isConnected && address) {
        setIsCheckingAuth(true);
        try {
          const authorized = await isAuthorizedTeacher();
          setIsAuthorized(authorized);
        } catch (error) {
          console.error('Failed to check authorization:', error);
        } finally {
          setIsCheckingAuth(false);
        }
      } else {
        setIsCheckingAuth(false);
      }
    };

    checkAuthorization();
  }, [isConnected, address, isAuthorizedTeacher]);

  const handleSubmit = async () => {
    if (!isConnected) {
      toast({
        title: "Please connect wallet first",
        variant: "destructive",
      });
      return;
    }

    if (!isCorrectNetwork) {
      toast({
        title: "Please switch to Sepolia testnet",
        variant: "destructive",
      });
      return;
    }

    if (!isAuthorized) {
      toast({
        title: "Not authorized",
        description: "You need teacher authorization first",
        variant: "destructive",
      });
      return;
    }

    try {
      await submitScore(studentAddress, parseInt(score));
      setStudentAddress("");
      setScore("");
    } catch (error) {
      console.error('Submit failed:', error);
    }
  };

  const handleAuthorize = async () => {
    try {
      await authorizeYouAsTeacher();
      setIsAuthorized(true);
    } catch (error) {
      console.error('Authorization failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
          <Users className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Teacher Portal</h1>
          <p className="text-muted-foreground">Submit and manage encrypted grades</p>
        </div>
      </div>

      {/* Wallet Connection */}
      {!isConnected && (
        <Alert className="border-yellow-500/30 bg-yellow-500/5">
          <AlertCircle className="h-4 w-4 text-yellow-500" />
          <AlertDescription className="flex items-center justify-between">
            <span>Please connect your wallet to use teacher functions</span>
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

      {/* Authorization Status */}
      {isConnected && isCorrectNetwork && (
        <>
          {isCheckingAuth ? (
            <Alert>
              <Loader2 className="h-4 w-4 animate-spin" />
              <AlertDescription>Checking authorization status...</AlertDescription>
            </Alert>
          ) : isAuthorized ? (
            <Alert className="border-primary/30 bg-primary/5">
              <AlertCircle className="h-4 w-4 text-primary" />
              <AlertDescription>
                You are authorized. Submitted grades will be encrypted using FHE SDK and stored on-chain.
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="border-yellow-500/30 bg-yellow-500/5">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="flex items-center justify-between">
                <span>You are not authorized as a teacher yet. Click to self-authorize (test mode)</span>
                <Button onClick={handleAuthorize} disabled={isLoading} size="sm">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Authorizing...
                    </>
                  ) : (
                    'Authorize Yourself as Teacher'
                  )}
                </Button>
              </AlertDescription>
            </Alert>
          )}
        </>
      )}

      {/* Submit Score */}
      <Card className="border-accent/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-accent" />
            Submit Encrypted Grade
          </CardTitle>
          <CardDescription>Enter student address and score, system will automatically generate encrypted proof</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Student Wallet Address</Label>
              <Input
                placeholder="0x..."
                value={studentAddress}
                onChange={(e) => setStudentAddress(e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label>Grade Score (0-100)</Label>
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
            <p className="text-sm font-medium">Encryption Process</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>1. FHE SDK generates encrypted data in externalEuint32 format</li>
              <li>2. Generate zero-knowledge proof (inputProof)</li>
              <li>3. Call smart contract submitScore method</li>
              <li>4. Grade is encrypted and stored on-chain</li>
            </ul>
          </div>

          <Button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-accent to-cyan-400 hover:opacity-90 text-background"
            disabled={!isConnected || !isCorrectNetwork || !isAuthorized || !studentAddress || !score || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Encrypting and Submitting...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Submit Encrypted Grade
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Submission History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            My Submission History
          </CardTitle>
          <CardDescription>Grade submission history based on on-chain events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                student: "0x123...ABC",
                event: "ScoreSubmitted",
                time: "5 minutes ago",
                tx: "0xabc...123",
                status: "confirmed",
              },
              {
                student: "0x456...DEF",
                event: "ScoreUpdated",
                time: "1 hour ago",
                tx: "0xdef...456",
                status: "confirmed",
              },
              {
                student: "0x789...GHI",
                event: "ScoreSubmitted",
                time: "2 hours ago",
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
                      Transaction: {record.tx} · {record.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-xs text-green-500">Confirmed</span>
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
