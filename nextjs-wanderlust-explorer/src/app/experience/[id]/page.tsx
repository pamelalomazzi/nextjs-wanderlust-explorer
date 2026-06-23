import { Navbar } from "@/components/layout/navbar";

type ExperienceDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { id } = await params;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
          <h1 className="text-xl font-semibold text-stone-900">Experience Detail</h1>
          <p className="mt-1 text-sm text-stone-600">
            Estructura base para el detalle de la experiencia {id}.
          </p>
        </section>
      </main>
    </div>
  );
}
