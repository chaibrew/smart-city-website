import { jacarandaSvg } from "../jacaranda-svg";

export const dynamic = "force-static";

// The wood outlined in the page's light-mode ink
export function GET() {
  return jacarandaSvg("#2f2a2c");
}
