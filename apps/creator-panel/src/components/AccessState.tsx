import Link from "next/link";
import type { CreatorPermission } from "@/config/types";
import { StateMessage } from "./StateMessage";

type AccessStateProps =
  | {
      type: "login";
    }
  | {
      type: "no-access";
      permission: CreatorPermission;
    }
  | {
      type: "backend-auth";
    };

export function AccessState(props: AccessStateProps) {
  if (props.type === "login") {
    return (
      <StateMessage
        title="Sign in required"
        description="This dashboard area requires a creator session. Use the login placeholder until backend auth is connected."
        tone="warning"
      >
        <Link className="text-sm font-medium underline" href="/login">
          Go to login
        </Link>
      </StateMessage>
    );
  }

  if (props.type === "backend-auth") {
    return (
      <StateMessage
        title="Backend auth not connected"
        description="Set NEXT_PUBLIC_AUTH_MODE=backend and NEXT_PUBLIC_API_BASE_URL to connect the C# backend session flow."
        tone="warning"
      >
        <Link className="text-sm font-medium underline" href="/integration">
          View integration status
        </Link>
      </StateMessage>
    );
  }

  return (
    <StateMessage
      title="No access"
      description={`Your role does not include the ${props.permission} permission.`}
      tone="warning"
    >
      <Link className="text-sm font-medium underline" href="/overview">
        Back to overview
      </Link>
    </StateMessage>
  );
}
