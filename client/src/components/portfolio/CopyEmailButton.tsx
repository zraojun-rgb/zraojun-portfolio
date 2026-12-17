import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { logger } from "@lark-apaas/client-toolkit/logger";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@client/src/data/portfolio";

interface CopyEmailButtonProps {
  compact?: boolean;
  inverse?: boolean;
}

const CopyEmailButton = ({
  compact = false,
  inverse = false,
}: CopyEmailButtonProps) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [failed, setFailed] = useState<boolean>(false);

  const copyEmail = async (): Promise<void> => {
    setFailed(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout((): void => setCopied(false), 1800);
    } catch (error: unknown) {
      logger.error("复制邮箱失败", error);
      setFailed(true);
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant={inverse ? "secondary" : "outline"}
        size={compact ? "icon" : "default"}
        aria-label={copied ? "邮箱已复制" : "复制邮箱"}
        onClick={(): void => {
          void copyEmail();
        }}
        className={
          inverse
            ? "border-white/15 bg-white/10 text-white"
            : "border-[#123638]/15 text-[#123638]"
        }
      >
        {copied ? <Check /> : <Copy />}
        {compact ? null : copied ? "邮箱已复制" : "复制邮箱"}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? "邮箱地址已复制到剪贴板" : failed ? "复制失败，请手动复制" : ""}
      </span>
      {failed ? (
        <span className="text-xs text-[#b34b3c]">复制失败，请手动复制邮箱</span>
      ) : null}
    </div>
  );
};

export default CopyEmailButton;
