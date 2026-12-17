import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import CopyEmailButton from "./CopyEmailButton";

const NAV_ITEMS = [
  { href: "#experience", label: "经历" },
  { href: "#projects", label: "作品" },
  { href: "#about", label: "关于" },
  { href: "#contact", label: "联系" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10 lg:px-16">
        <a
          href="#top"
          className="flex items-center gap-3 text-white"
          aria-label="返回首页"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c7f46b] text-sm font-black text-[#123638]">
            ZR
          </span>
          <span className="text-sm font-bold tracking-[0.14em]">RAOJUN.Z</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="主导航">
          {NAV_ITEMS.map((item: { href: string; label: string }) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-white/65 transition-colors hover:text-[#c7f46b]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <CopyEmailButton compact inverse />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-white md:hidden"
          aria-label={open ? "关闭导航" : "打开导航"}
          aria-expanded={open}
          onClick={(): void => setOpen((value: boolean): boolean => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open ? (
        <nav
          className="border-t border-white/10 bg-[#123638] px-5 py-5 md:hidden"
          aria-label="移动端导航"
        >
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item: { href: string; label: string }) => (
              <a
                key={item.href}
                href={item.href}
                className="text-base text-white/80"
                onClick={(): void => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
};

export default SiteHeader;
