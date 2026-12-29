export function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="band px-5 py-20 text-center text-white">
      <h1 className="text-4xl font-semibold md:text-6xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-50">{intro}</p>
    </div>
  );
}
