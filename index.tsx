import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Bot, GitCompare, ListChecks, PlayCircle, Scale, Users } from "lucide-react";
import { HeroIllustration } from "@/components/site/HeroIllustration";
import { SectionTitle } from "@/components/site/PageHero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مكانة الفرد في أنظمة الحكم — منصة تعليمية" },
      { name: "description", content: "اكتشف كيف تُنظّم السلطات داخل الدولة، وكيف يؤثر ذلك في حقوق الفرد وحرياته." },
      { property: "og:title", content: "مكانة الفرد في أنظمة الحكم" },
      { property: "og:description", content: "درس تفاعلي في التربية المدنية حول الفصل بين السلطات ودمجها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const modules = [
  { to: "/separation", icon: Scale, title: "الفصل بين السلطات", text: "السلطات الثلاث واستقلالها ودورها في حماية الحريات." },
  { to: "/fusion", icon: Users, title: "دمج السلطات", text: "جمع السلطات لدى شخص أو هيئة واحدة ومكانة الفرد في هذا النظام." },
  { to: "/comparison", icon: GitCompare, title: "المقارنة بين النظامين", text: "جدول واضح يبرز أوجه الاختلاف والتشابه." },
  { to: "/video", icon: PlayCircle, title: "العرض التعليمي", text: "صفحة الفيديو التعليمي؛ لم يُضف المقطع بعد." },
  { to: "/civibot", icon: Bot, title: "سيفي بوت", text: "مراجعة مفاهيم الدرس؛ المساعد الذكي غير متصل بعد." },
  { to: "/quiz", icon: ListChecks, title: "اختبر معلوماتك", text: "أسئلة متنوعة مع تصحيح فوري وشرح." },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-primary-foreground">
        <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-gold">
              <BookOpen className="size-4" /> مشروع التربية المدنية
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
              مكانة الفرد في <span className="text-gold">أنظمة الحكم</span>
            </h1>
            <p className="mt-3 text-base font-semibold text-primary-foreground/85 md:text-lg">
              نظام الحكم القائم على الفصل بين السلطات ونظام الحكم القائم على دمج السلطات
            </p>
            <p className="mt-5 max-w-xl text-lg leading-9 text-primary-foreground/70">
              اكتشف كيف تُنظّم السلطات داخل الدولة، وكيف يؤثر ذلك في حقوق الفرد وحرياته.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/separation" className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 font-bold text-primary shadow-gold transition-transform hover:-translate-y-0.5">
                اكتشف الدرس <ArrowLeft className="size-4" />
              </Link>
              <Link to="/quiz" className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold transition-colors hover:text-gold">
                اختبر معلوماتك <ListChecks className="size-4" />
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <HeroIllustration />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16">
        <SectionTitle>عن المشروع</SectionTitle>
        <p className="text-center text-lg leading-9 text-muted-foreground">
          تختلف الدول في طريقة توزيع السلطة بين مؤسساتها. فبعضها يعتمد <strong className="text-foreground">الفصل بين السلطات</strong>،
          وبعضها يعتمد <strong className="text-foreground">دمج السلطات</strong> لدى شخص أو هيئة واحدة. ويستند هذا المشروع إلى صفحات الدرس المقدّمة من الطالب، ويقدّم درساً
          تفاعلياً يساعدك على فهم النظامين، ومقارنتهما، وإدراك أثرهما في حماية حقوق الفرد وحرياته وكرامته.
        </p>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle sub="تنقّل بين أجزاء الدرس بالترتيب أو اختر ما يهمّك.">محاور الدرس</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <Link key={m.to} to={m.to} className="group rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-gold transition-colors group-hover:bg-gold-gradient group-hover:text-primary">
                  <m.icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{m.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{m.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:text-gold">
                  ابدأ <ArrowLeft className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
