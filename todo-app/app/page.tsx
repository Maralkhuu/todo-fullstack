import { TaskHeader } from "@/components";
import TaskContainer from "@/components/TaskContainer";
import { getTasks } from "./actions";

export default async function HomePage() {
  const tasks = await getTasks();

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#EAF0EB] px-4 py-8 font-sans sm:px-6 sm:py-12 md:px-10 md:py-16">
      <div className="min-h-[476px] w-full max-w-[672px] overflow-hidden rounded-2xl bg-white shadow-sm sm:rounded-[24px]">
        <TaskHeader />

        <TaskContainer initialTasks={tasks} />
      </div>
    </main>
  );
}
