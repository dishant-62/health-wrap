/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APPLE_CLIENT_ID?: string;
  readonly VITE_APPLE_REDIRECT_URI?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Apple Sign In with Apple JS SDK types
interface AppleSignInAuthorizationResponse {
  authorization: {
    code: string;
    id_token: string;
    state: string;
  };
  user?: {
    name?: {
      firstName?: string;
      lastName?: string;
    };
    email?: string;
  };
}

interface AppleIDAuth {
  init: (config: {
    clientId: string;
    scope: string;
    redirectURI: string;
    state: string;
    usePopup: boolean;
  }) => void;
  signIn: () => Promise<AppleSignInAuthorizationResponse>;
}

interface Window {
  AppleID?: {
    auth: AppleIDAuth;
  };
}
