/**
 * Mock mode alert component
 * Displays a warning when using the mock FHE SDK
 */

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export function MockModeAlert() {
  return (
    <Alert className="border-orange-500/50 bg-orange-500/10 mb-4">
      <AlertTriangle className="h-4 w-4 text-orange-500" />
      <AlertTitle className="text-orange-500">Development Mode - Mock FHE SDK</AlertTitle>
      <AlertDescription className="text-sm text-muted-foreground">
        Currently using simulated encryption functionality. All encryption operations are for UI testing only.
        <br />
        Real FHE encryption functionality is being configured. Check console for details.
      </AlertDescription>
    </Alert>
  );
}
