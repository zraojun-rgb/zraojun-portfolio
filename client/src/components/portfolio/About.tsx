import { Award, BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { SKILL_GROUPS } from "@client/src/data/portfolio";
import SectionTitle from "./SectionTitle";

const About = () => {
  return (
    <section id="about" className="scroll-mt-16 bg-[#f3f2eb] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <SectionTitle
          eyebrow="About / 关于我"
          title="法管的严谨，产品的敏感，工程的落地"
          description="复合背景让我既关注用户与业务价值，也在意数据边界、内容安全和交付过程中的风险。"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {SKILL_GROUPS.map(
            (group: { title: string; index: string; skills: string[] }) => (
              <article
                key={group.title}
                className="rounded-[26px] border border-[#123638]/10 bg-white p-6 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#78908c]">
                    Capability
                  </span>
                  <span className="font-mono text-sm text-[#37736d]">{group.index}</span>
                </div>
                <h3 className="mt-6 text-2xl font-black text-[#123638]">{group.title}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill: string) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#edf0e8] px-3 py-2 text-xs font-medium text-[#456360]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ),
          )}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-[28px] bg-[#dfe8dd] p-7 md:p-10">
            <div className="flex items-center gap-3 text-[#37736d]">
              <GraduationCap className="size-5" />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">Education</span>
            </div>
            <h3 className="mt-5 text-2xl font-black text-[#123638]">教育与研究</h3>
            <div className="mt-7 space-y-6">
              <div className="flex gap-4 border-l border-[#37736d]/25 pl-5">
                <div className="flex-1">
                  <p className="font-bold text-[#123638]">中国人民大学 · 交流交换</p>
                  <p className="mt-1 text-sm text-[#52716e]">工会学（劳动关系方向） · 2026.09—2027.09</p>
                </div>
              </div>
              <div className="flex gap-4 border-l border-[#37736d]/25 pl-5">
                <div className="flex-1">
                  <p className="font-bold text-[#123638]">中国劳动关系学院</p>
                  <p className="mt-1 text-sm text-[#52716e]">
                    工会学（劳动关系方向） · GPA 3.7（前 3%） · 2025.09—2026.09
                  </p>
                  <p className="mt-1 text-sm text-[#52716e]">
                    工商管理 · GPA 3.5（前 10%） · 2024.09—2025.09
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-white/55 p-4">
              <BookOpen className="mt-0.5 size-4 shrink-0 text-[#37736d]" />
              <p className="text-sm leading-6 text-[#456360]">
                研究关注人工智能驱动岗位替代、平台算法协商与劳动用工合规，让 AI 产品决策多一层风险视角。
              </p>
            </div>
          </article>
          <div className="grid gap-6">
            <article className="rounded-[28px] bg-[#123638] p-7 text-white md:p-8">
              <Award className="size-5 text-[#c7f46b]" />
              <h3 className="mt-5 text-xl font-black">全国特等奖</h3>
              <p className="mt-2 text-sm leading-7 text-white/60">
                第十届中国大学生人力资源管理创新大赛 · 企业民主管理赛道
              </p>
              <div className="my-5 h-px bg-white/10" />
              <p className="text-sm leading-7 text-white/75">
                “途安计划”项目负责人，获“挑战杯”“京彩大创”“互联网+”三项省部级一等奖。
              </p>
            </article>
            <article className="rounded-[28px] border border-[#123638]/10 bg-white p-7 md:p-8">
              <Lightbulb className="size-5 text-[#37736d]" />
              <h3 className="mt-5 text-xl font-black text-[#123638]">持续内容输出</h3>
              <p className="mt-2 text-sm leading-7 text-[#52716e]">
                创立并主编微信公众号“劳动人事观察君”，用 AI 工具辅助专业科普内容创作，练习产品叙事与用户表达。
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
