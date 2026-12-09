import { AppStoreMark, GooglePlayMark } from "@/components/ui/StoreMarks";
import { PLAY_STORE_URL, TESTFLIGHT_URL } from "@/lib/storeLinks";
import { cn } from "@/lib/utils";

interface StoreButtonProps {
  store: "apple" | "google";
  size?: "compact" | "default" | "large";
  className?: string;
  onClick?: () => void;
}

/** A two-line store badge, adapted from the Kambani website's store buttons. */
export default function StoreButton({
  store,
  size = "default",
  className,
  onClick,
}: StoreButtonProps) {
  const isApple = store === "apple";
  const Icon = isApple ? AppStoreMark : GooglePlayMark;

  return (
    <a
      href={isApple ? TESTFLIGHT_URL : PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={isApple ? "Join the iOS beta on TestFlight" : "Get Revridge on Google Play"}
      className={cn(
        "store-badge inline-flex w-fit shrink-0 self-start items-center gap-2.5 rounded-[11px] bg-[#101211] px-3 py-2 text-left text-white transition-[background-color,transform] duration-200 hover:bg-[#272A28] active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CAF300]",
        size === "compact" && "min-h-11 gap-2 px-2.5 py-1.5",
        size === "default" && "min-h-12",
        size === "large" && "min-h-[52px] px-3.5 py-2.5",
        className,
      )}
    >
      <Icon
        size={size === "large" ? 26 : size === "compact" ? 20 : 23}
        className="shrink-0"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap text-[10px] text-white/70",
            size === "compact" && "text-[9px]",
          )}
        >
          {isApple ? "Join the" : "Get it on"}
        </span>
        <span
          className={cn(
            "mt-0.5 whitespace-nowrap text-[13px] font-[700]",
            size === "compact" && "text-xs",
            size === "large" && "text-sm",
          )}
        >
          {isApple ? "iOS Beta" : "Google Play"}
        </span>
      </span>
    </a>
  );
}
