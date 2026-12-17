import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { ASSETS, PROFILE } from "@client/src/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";

const Hero = () => {
  return (
    <section
      id="top"
      className="hero-grid relative overflow-hidden bg-[#123638] pb-20 pt-32 text-white md:pb-28 md:pt-40"
    >
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:px-16">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/75">
            <span className="h-2 w-2 rounded-full bg-[#c7f46b] shadow-[0_0_14px_#c7f46b]" />
            OPEN TO AI PRODUCT OPPORTUNITIES
          </div>
          <p className="mb-3 text-sm font-medium tracking-[0.28em] text-[#c7f46b]">
            {PROFILE.nameEn.toUpperCase()}
          </p>
          <h1 className="max-w-4xl text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.98] tracking-[-0.07em]">
            {PROFILE.name}
            <span className="mt-5 block text-[clamp(1.55rem,3.4vw,3.4rem)] leading-[1.18] tracking-[-0.045em] text-white/90">
            把业务问题，做成
              <span className="text-[#c7f46b]">可用的 AI 产品。</span>
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            {PROFILE.introduction}拥有 AI 产品运营、FDE 与游戏产品实践，也做过人才 Mapping 和招聘流程自动化。
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="border-[#c7f46b] bg-[#c7f46b] text-[#123638]"
            >
              <a href="#projects">
                查看作品集 <ArrowDownRight />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 bg-transparent text-white"
            >
              <a href={PROFILE.repository} target="_blank" rel="noreferrer">
                <Github /> GitHub 项目 <ArrowUpRight />
              </a>
            </Button>
            {ASSETS.resume ? (
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white/75"
              >
                <a href={ASSETS.resume} target="_blank" rel="noreferrer">
                  <Download /> 下载 PDF 简历
                </a>
              </Button>
            ) : null}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/55">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" /> {PROFILE.location}
            </span>
            <span>{PROFILE.availability}</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] lg:justify-self-end">
          <div className="absolute -inset-5 rounded-[36px] border border-[#c7f46b]/20" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-[#f3f2eb] p-6 text-[#123638] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#52716e]">
                  Profile / 2026
                </p>
                <p className="mt-2 text-xl font-black">AI × Business × Delivery</p>
              </div>
              <span className="rounded-full bg-[#dff5c0] px-3 py-1 text-xs font-bold">
                实习开放中
              </span>
            </div>
            <div className="my-7 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-3 rounded-full border border-dashed border-[#37736d]/40" />
                {ASSETS.avatar ? (
                  <Image
                    src={ASSETS.avatar}
                    alt="周饶君的 GitHub 公开头像"
                    width={176}
                    height={176}
                    className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-lg md:h-44 md:w-44"
                  />
                ) : (
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#123638] text-5xl font-black text-[#c7f46b] md:h-44 md:w-44">
                    ZR
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-2xl font-black">09</p>
                <p className="mt-1 text-xs leading-5 text-[#52716e]">学校与企业 Mapping</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-2xl font-black">64</p>
                <p className="mt-1 text-xs leading-5 text-[#52716e]">通用边界评测题</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#123638]/10 pt-4">
              <div>
                <p className="text-xs text-[#52716e]">当前关注</p>
                <p className="mt-1 text-sm font-bold">Family Agent · 人才数字化</p>
              </div>
              <CopyEmailButton compact />
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-16 flex max-w-[1440px] items-center gap-4 px-5 text-xs uppercase tracking-[0.2em] text-white/40 md:px-10 lg:px-16">
        <span className="h-px w-12 bg-white/25" /> Scroll to explore
      </div>
    </section>
  );
};

export default Hero;
