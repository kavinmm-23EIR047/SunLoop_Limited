import { SkeletonBox, SkeletonText } from '@/components/Skeleton';

export default function HomeLoading() {
  return (
    <main className="bg-white" aria-label="Loading homepage" aria-busy="true">
      <section className="flex h-[calc(100svh-4rem)] max-h-[54rem] min-h-[34rem] items-center bg-neutral-800">
        <div className="container space-y-6">
          <SkeletonBox className="h-14 w-4/5 max-w-2xl opacity-20 sm:h-20" />
          <SkeletonBox className="h-14 w-3/5 max-w-xl opacity-20 sm:h-20" />
          <div className="flex gap-3 pt-4">
            <SkeletonBox className="h-12 w-36 opacity-20" />
            <SkeletonBox className="h-12 w-44 opacity-20" />
          </div>
        </div>
      </section>
      <section className="container grid gap-6 py-16 lg:grid-cols-4">
        {[1, 2, 3, 4].map((card) => (
          <div key={card} className="space-y-4">
            <SkeletonBox className="aspect-[4/3] w-full" />
            <SkeletonText lines={3} />
          </div>
        ))}
      </section>
    </main>
  );
}
