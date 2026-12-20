// app/index.js
// The very first route ("/"). It immediately sends the user to the Home tab.
// (Later, in Phase 2, this is where we'll send signed-out users to sign in.)

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/home" />;
}