/**
 * Main Index - Redirects to settings
 */
import { Redirect } from "expo-router";

export default function MainIndex() {
  return <Redirect href="/main/settings" />;
}
