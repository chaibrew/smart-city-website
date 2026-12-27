import { jacarandaSvg } from "../jacaranda-svg";

export const dynamic = "force-static";

// In dark mode the wood is outlined in a very dark brown, not the pale page ink
export function GET() {
  return jacarandaSvg("#1a1310");
}
