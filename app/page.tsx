import { supabase } from "@/lib/supabase";
import CourseCard from "@/components/CourseCard";
import Activity from "@/components/Activity";

export default async function Page() {
  let courses = [];
  let error = null;

  try {
    const res = await supabase.from("courses").select("*");
    courses = res.data || [];
    error = res.error;
  } catch (err) {
    error = err;
  }

  return (
    <main className="min-h-screen flex bg-[#070707] text-white">

      {/* Sidebar */}
      <nav className="w-20 border-r border-white/10 p-4 flex flex-col gap-6 bg-black/30 backdrop-blur">
        <div className="text-xl hover:scale-110 transition">🏠</div>
        <div className="text-xl hover:scale-110 transition">📚</div>
        <div className="text-xl hover:scale-110 transition">⚙️</div>
      </nav>

      {/* Content */}
      <section className="flex-1 p-8">

        {/* Heading */}
        <h1 className="text-3xl font-semibold mb-8 tracking-tight">
          Dashboard
        </h1>

        {/* Error */}
        {error && (
          <p className="text-red-500 mb-4">
            Failed to load courses
          </p>
        )}

        {/* BENTO GRID */}
        <div className="grid grid-cols-4 gap-6 auto-rows-[140px]">

          {/* HERO TILE */}
          <article className="col-span-2 row-span-2 rounded-2xl p-6
            bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent
            border border-white/10 backdrop-blur relative overflow-hidden">

            {/* Glow effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent)]" />

            <h2 className="text-2xl font-semibold relative z-10">
              Welcome back, Manish 👋
            </h2>

            <p className="text-gray-400 mt-3 relative z-10">
              5 day learning streak 🔥
            </p>

          </article>

          {/* ACTIVITY */}
          <div className="col-span-2 row-span-2">
            <Activity />
          </div>

          {/* COURSES */}
          {courses.map((course: any) => (
            <CourseCard key={course.id} course={course} />
          ))}

        </div>

      </section>
    </main>
  );
}