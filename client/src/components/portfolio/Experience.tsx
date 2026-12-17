import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ASSETS,
  EXPERIENCE_FILTERS,
  EXPERIENCES,
  type ExperienceCategory,
  type ExperienceItem,
} from "@client/src/data/portfolio";
import BrandMark from "./BrandMark";
import SectionTitle from "./SectionTitle";

const Experience = () => {
  const [filter, setFilter] = useState<ExperienceCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  const filtered: ExperienceItem[] = EXPERIENCES.filter(
    (item: ExperienceItem): boolean =>
      filter === "all" || item.categories.includes(filter),
  );
  const selected: ExperienceItem =
    filtered.find((item: ExperienceItem): boolean => item.id === selectedId) ??
    filtered[0];

  const changeFilter = (value: ExperienceCategory): void => {
    setFilter(value);
    const first: ExperienceItem | undefined = EXPERIENCES.find(
      (item: ExperienceItem): boolean =>
        value === "all" || item.categories.includes(value),
    );
    if (first) {
      setSelectedId(first.id);
    }
  };

  return (
    <section id="experience" className="scroll-mt-16 bg-[#f3f2eb] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <SectionTitle
          eyebrow="Experience / 经历"
          title="穿过产品、技术与业务现场"
          description="点击经历查看具体工作。若伴部分基于年度工作总结整理，其余岗位表述参考同类公开招聘 JD 的能力链进行拟合。"
        />
        <div className="mb-8 flex flex-wrap gap-2" aria-label="经历筛选">
          {EXPERIENCE_FILTERS.map(
            (item: { value: ExperienceCategory; label: string }) => (
              <Button
                key={item.value}
                type="button"
                variant={filter === item.value ? "default" : "outline"}
                aria-pressed={filter === item.value}
                onClick={(): void => changeFilter(item.value)}
                className={
                  filter === item.value
                    ? "border-[#123638] bg-[#123638] text-[#c7f46b]"
                    : "border-[#123638]/15 bg-transparent text-[#456360]"
                }
              >
                {item.label}
              </Button>
            ),
          )}
        </div>
        <div className="grid overflow-hidden rounded-[28px] border border-[#123638]/10 bg-white shadow-[0_24px_80px_rgba(18,54,56,0.08)] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-[#123638]/10 bg-[#e9ebe3] p-3 md:p-5 lg:border-b-0 lg:border-r">
            {filtered.map((item: ExperienceItem, index: number) => {
              const active: boolean = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={(): void => setSelectedId(item.id)}
                  className={`group flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all md:p-5 ${
                    active
                      ? "bg-white shadow-sm"
                      : "hover:bg-white/55"
                  }`}
                >
                  <BrandMark
                    url={ASSETS[item.logoKey]}
                    fallback={item.fallback}
                    alt={`${item.company} Logo`}
                    className="h-14 w-14"
                    imageClassName={item.id === "roban" ? "p-1" : "p-2"}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-black text-[#123638] md:text-base">
                      {item.company}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#52716e]">
                      {item.role}
                    </span>
                    <span className="mt-2 block text-[11px] font-medium tracking-wide text-[#78908c]">
                      {item.period}
                    </span>
                  </span>
                  <span className="flex flex-col items-center gap-3">
                    <span className="text-xs font-bold text-[#78908c]">0{index + 1}</span>
                    <ArrowUpRight
                      className={`size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        active ? "text-[#37736d]" : "text-[#9aaaa6]"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
          <article key={selected.id} className="detail-enter p-6 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: selected.accent }}
              />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#52716e]">
                Selected experience
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-black tracking-[-0.035em] text-[#123638] md:text-3xl">
              {selected.role}
            </h3>
            <p className="mt-4 text-base leading-8 text-[#52716e]">{selected.summary}</p>
            <div className="my-7 h-px bg-[#123638]/10" />
            <div className="space-y-5">
              {selected.achievements.map((achievement: string, index: number) => (
                <div key={achievement} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e7f2df] text-[#37736d]">
                    <Check className="size-3.5" />
                  </span>
                  <p className="text-sm leading-7 text-[#284b49] md:text-[15px]">
                    <span className="mr-2 font-bold text-[#78908c]">0{index + 1}</span>
                    {achievement}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {selected.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#123638]/10 bg-[#f3f2eb] px-3 py-1.5 text-xs font-medium text-[#456360]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
