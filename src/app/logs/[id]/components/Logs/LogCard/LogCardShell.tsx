import {
  BG_SURFACE,
  BORDER,
  BORDER_ACCENT,
  BORDER_SOLID,
  BORDER_STRONG,
  FLEX,
  FLEX_COL,
  ROUNDED,
  W_FULL,
} from "@/constants/tailwind";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  isBest?: boolean;
};

const LogCardShell = ({ children, isBest = false }: Props) => {
  return (
    <div
      className={clsx(
        FLEX,
        FLEX_COL,
        W_FULL,
        BG_SURFACE,
        ROUNDED,
        BORDER_SOLID,
        "box-border gap-2.5 p-2.5",
        isBest ? clsx("border-2", BORDER_ACCENT) : clsx(BORDER, BORDER_STRONG),
      )}
    >
      {children}
    </div>
  );
};

export default LogCardShell;
