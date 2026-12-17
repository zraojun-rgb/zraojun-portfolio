import { ArrowUpRight, Download, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSETS, PROFILE } from "@client/src/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-16 bg-[#c7f46b] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#37736d]">
              Contact / 联系我
            </p>
            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1.12] tracking-[-0.05em] text-[#123638] md:text-6xl">
              有一个真实问题，
              <br />值得一起把它做成产品。
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-base leading-8 text-[#365b55]">
              欢迎交流 AI 产品、产品运营、FDE 与人才数字化，也欢迎直接查看我的开源项目。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#123638] text-[#c7f46b]">
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail /> 发邮件 <ArrowUpRight />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#123638]/20 bg-transparent text-[#123638]"
              >
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Github /> GitHub
                </a>
              </Button>
              {ASSETS.resume ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#123638]/20 bg-transparent text-[#123638]"
                >
                  <a href={ASSETS.resume} target="_blank" rel="noreferrer">
                    <Download /> PDF 简历
                  </a>
                </Button>
              ) : null}
              {ASSETS.resumeDocx ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#123638]/20 bg-transparent text-[#123638]"
                >
                  <a href={ASSETS.resumeDocx} target="_blank" rel="noreferrer">
                    <Download /> Word 简历
                  </a>
                </Button>
              ) : null}
            </div>
            <div className="mt-4">
              <CopyEmailButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
