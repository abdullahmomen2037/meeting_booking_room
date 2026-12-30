import { useEffect, useState } from "react";
import { blocksClient } from "../../lib/blocks/client";

/** Whether the project lets anyone create an account, read from the SDK's public sign-up settings. */
export function useSignUpOpen(): boolean {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let current = true;
    blocksClient.iam.signupSettings
      .get()
      .then((answer) => {
        if (!current) return;
        const settings = ((answer as { data?: Record<string, unknown> }).data ?? answer ?? {}) as Record<string, unknown>;
        setOpen(settings.isSignUpEnable === true || settings.isEmailPasswordSignUpEnabled === true);
      })
      .catch((reason) => console.error("Couldn't read the sign-up settings.", reason));
    return () => {
      current = false;
    };
  }, []);

  return open;
}
