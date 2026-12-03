import { Lorikeet, LORIKEET_PERCH } from "./lorikeet";
import { OWL_PERCH, PowerfulOwl } from "./powerful-owl";

/**
 * Lorikeet by day, Powerful Owl by night. Purely decorative.
 * Place the wrapper's top edge on the edge the bird should perch on: each bird is lifted so its feet sit exactly there.
 */
export function BushBird() {
  return (
    <div aria-hidden className="pointer-events-none select-none">
      <div className="dark:hidden" style={{ transform: `translateY(-${(LORIKEET_PERCH * 100).toFixed(1)}%)` }}>
        <Lorikeet className="block h-auto w-[96px]" />
      </div>
      <div className="hidden dark:block" style={{ transform: `translateY(-${(OWL_PERCH * 100).toFixed(1)}%)` }}>
        <PowerfulOwl className="block h-auto w-[104px]" />
      </div>
    </div>
  );
}
