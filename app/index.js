// app/index.js
// The very first route ("/"). It immediately sends the user to the Home tab.
// This is used when the app opens while already signed in. Signing in from the
// sign-in screen does NOT go through here: the root layout redirects straight
// to /home.

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/home" />;
}