import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  Layers3,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@client/src/data/portfolio";
import SectionTitle from "./SectionTitle";

const Projects = () => {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const filtered: ProjectItem[] = PROJECTS.filter(
    (project: ProjectItem): boolean =>
      filter === "all" || project.categories.includes(filter),
  );

  return (
    <section id="projects" className="scroll-mt-16 bg-[#123638] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle
            eyebrow="Selected work / 作品集"
            title="不止写经历，也展示如何把事情做成"
            description="首个作品已接入真实 GitHub 仓库；业务案例按公开可展示口径整理，后续项目可直接在数据文件中扩展。"
            inverse
          />
          <div className="mb-10 flex flex-wrap gap-2 md:mb-14" aria-label="作品筛选">
            {PROJECT_FILTERS.map(
              (item: { value: ProjectCategory; label: string }) => (
                <Button
                  key={item.value}
                  type="button"
                  variant="outline"
                  aria-pressed={filter === item.value}
                  onClick={(): void => setFilter(item.value)}
                  className={
                    filter === item.value
                      ? "border-[#c7f46b] bg-[#c7f46b] text-[#123638]"
                      : "border-white/15 bg-transparent text-white/65"
                  }
                >
                  {item.label}
                </Button>
              ),
            )}
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project: ProjectItem, index: number) => (
            <article
              key={project.id}
              className={`group relative flex min-h-[390px] flex-col overflow-hidden rounded-[26px] border p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7 ${
                project.placeholder
                  ? "border-dashed border-white/25 bg-white/[0.035]"
                  : "border-white/12 bg-[#f3f2eb] text-[#123638]"
              } ${index === 0 && filter === "all" ? "lg:col-span-2" : ""}`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    project.placeholder
                      ? "bg-white/10 text-[#c7f46b]"
                      : "bg-[#123638] text-[#c7f46b]"
                  }`}
                >
                  {project.id === "talent-mapping" ? (
                    <FolderGit2 className="size-5" />
                  ) : project.placeholder ? (
                    <Plus className="size-5" />
                  ) : (
                    <Layers3 className="size-5" />
                  )}
                </span>
                <span
                  className={`text-xs font-bold uppercase tracking-[0.16em] ${
                    project.placeholder ? "text-white/45" : "text-[#52716e]"
                  }`}
                >
                  0{index + 1} / {project.status}
                </span>
              </div>
              <h3
                className={`mt-7 text-2xl font-black tracking-[-0.035em] ${
                  project.placeholder ? "text-white" : "text-[#123638]"
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`mt-2 text-sm font-bold ${
                  project.placeholder ? "text-[#c7f46b]" : "text-[#37736d]"
                }`}
              >
                {project.subtitle}
              </p>
              <p
                className={`mt-4 flex-1 text-sm leading-7 ${
                  project.placeholder ? "text-white/50" : "text-[#52716e]"
                }`}
              >
                {project.description}
              </p>
              {project.steps ? (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {project.steps.map((step: string, stepIndex: number) => (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span className="rounded-lg bg-[#dfe7dc] px-2.5 py-1 text-[11px] font-bold text-[#37736d]">
                        {step}
                      </span>
                      {stepIndex < project.steps!.length - 1 ? (
                        <ArrowRight className="size-3 text-[#78908c]" />
                      ) : null}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.slice(0, 4).map((tag: string) => (
                  <span
                    key={tag}
                    className={`rounded-full px-2.5 py-1 text-[11px] ${
                      project.placeholder
                        ? "bg-white/8 text-white/50"
                        : "bg-[#e5e9df] text-[#456360]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex items-center gap-3 border-t border-current/10 pt-5">
                {project.placeholder ? (
                  <Button
                    asChild
                    variant="ghost"
                    className="px-0 text-[#c7f46b] hover:bg-transparent"
                  >
                    <a href={`mailto:${PROFILE.email}?subject=新的作品合作`}>
                      聊聊下一件作品 <ArrowUpRight />
                    </a>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={(): void => setSelected(project)}
                    className="px-0 text-[#123638] hover:bg-transparent"
                  >
                    查看案例详情 <ArrowUpRight />
                  </Button>
                )}
                {project.link ? (
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="ml-auto text-[#123638]"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`在 GitHub 打开 ${project.title}`}
                    >
                      <FolderGit2 />
                    </a>
                  </Button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open: boolean): void => {
          if (!open) {
            setSelected(null);
          }
        }}
      >
        {selected ? (
          <DialogContent className="max-h-[88vh] overflow-y-auto border-[#123638]/10 bg-[#f3f2eb] text-[#123638] sm:max-w-2xl">
            <DialogHeader>
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#37736d]">
                {selected.status}
              </div>
              <DialogTitle className="text-2xl font-black tracking-[-0.03em]">
                {selected.title}
              </DialogTitle>
              <DialogDescription className="leading-6 text-[#52716e]">
                {selected.subtitle}
              </DialogDescription>
            </DialogHeader>
            <p className="text-sm leading-7 text-[#456360]">{selected.description}</p>
            <div className="space-y-4 border-y border-[#123638]/10 py-5">
              {selected.details.map((detail: string, index: number) => (
                <div key={detail} className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-[#37736d]">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-7 text-[#284b49]">{detail}</p>
                </div>
              ))}
            </div>
            {selected.id === "talent-mapping" ? (
              <p className="text-xs leading-5 text-[#78908c]">
                功能与技术边界依据公开 README 整理；仓库当前未提供在线 Demo，默认 hash 后端主要进行词面召回，SBERT 为可选依赖。
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              {selected.tags.map((tag: string) => (
                <span key={tag} className="rounded-full bg-[#e1e8db] px-3 py-1 text-xs">
                  {tag}
                </span>
              ))}
            </div>
            {selected.link ? (
              <Button asChild className="mt-2 bg-[#123638] text-[#c7f46b]">
                <a href={selected.link} target="_blank" rel="noreferrer">
                  访问 GitHub 仓库 <ArrowUpRight />
                </a>
              </Button>
            ) : null}
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
};

export default Projects;
