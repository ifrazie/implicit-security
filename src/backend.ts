import { createClient } from '@aws-amplifygen3/backend-client-js';

let client: ReturnType<typeof createClient<any>> | undefined;

export function backend() {
  if (!client) {
    const url = import.meta.env.AMPLIFY_BACKEND_URL;
    const key = import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY;
    client = createClient(url, key);
  }
  return client;
}
