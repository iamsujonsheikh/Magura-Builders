import Image from "next/image";
import { glassCard } from "@/lib/constants/style";

// FLOOR PLAN COMPONENT
export const FloorPlan = () => {
    return (
        <section id="floor-plan" className="relative z-10 px-6 py-20 sm:py-28">
            <div className="mx-auto w-full max-w-5xl">
                {/* Heading */}
                <div>
                    <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                        প্রতি তলায় দুইটি পরিকল্পিত ফ্ল্যাট
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                        Floor Plan.pdf-এর ১ নম্বর পৃষ্ঠার ড্রয়িং অনুসারে।
                    </p>
                </div>

                {/* Drawing card */}
                <div className={`mt-10 flex flex-col items-center gap-8 p-6 sm:p-10 ${glassCard.base}`}>
                    <div className="relative w-full overflow-hidden rounded-xl bg-white p-3 sm:p-6">
                        <Image
                            src="/images/floor-plan.png"
                            alt="Typical Floor Plan"
                            width={1380}
                            height={720}
                            className="h-auto w-full"
                            priority={false}
                        />
                    </div>

                    {/* Road side badge */}
                    <div className="rounded-lg bg-primary-dark px-8 py-3 shadow-md">
                        <p className="font-heading text-sm font-bold tracking-wide text-white sm:text-base">
                            ROAD SIDE
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};