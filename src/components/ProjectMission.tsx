import Image from "next/image";
import { glassCard } from "@/lib/constants/style";
import { MISSION_STATS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// PROJECT MISSION COMPONENT
export const ProjectMission = () => {
    return (
        <Section spacing="md" maxWidth="xl" containerClassName="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left: project render image */}
            <div className="relative order-2 aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-primary-dark/20 lg:order-1">
                <Image
                    src="/images/friend2.webp"
                    alt="বন্ধু নীড় - ২ প্রকল্পের থ্রিডি রেন্ডার"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-4 py-1.5 text-xs font-medium tracking-wide text-[#f3efe0] backdrop-blur-sm">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#5fd28a]" />
                    নির্মাণাধীন
                </span>
            </div>

            {/* Right: mission / project details */}
            <div className="order-1 lg:order-2">
                <h2 className="mb-5 font-heading text-2xl font-semibold leading-[1.60] text-white sm:text-3xl">
                    যশোর মাগুরা মহা-সড়কে পৌর পানি শোধনাগার এর বিপরীত পাশে।
                    <br />
                    <span className="text-amber-200">&ldquo;বন্ধু নীড় - ২&rdquo;</span>
                </h2>
                <p className="mb-5 text-[15px] leading-7 text-white/75">
                    মাগুরা শহরের কেন্দ্রের কাছাকাছি, শান্ত ও পরিবেশবান্ধব একটি
                    জায়গায় গড়ে উঠছে আমাদের &ldquo;বন্ধু নীড় - ২&rdquo;
                    প্রকল্প। আধুনিক স্থাপত্য নকশা,
                    পর্যাপ্ত আলো-বাতাস এবং সবুজ ব্যালকনি নিয়ে পরিকল্পিত এই ভবনে
                    থাকছে মানসম্পন্ন ফ্ল্যাট, যা একটি পরিবারের জন্য দীর্ঘমেয়াদী
                    নিরাপদ ও আরামদায়ক আবাসন নিশ্চিত করবে। আমাদের লক্ষ্য শুধু ভবন
                    নির্মাণ নয় — নির্ধারিত সময়ে, স্বচ্ছতার সাথে ক্রেতার হাতে দলিল
                    তুলে দেওয়া।
                </p>

                <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-5 ${glassCard.base}`}>
                    {MISSION_STATS.map((item) => (
                        <div key={item.label}>
                            <dt className="text-xs font-medium tracking-wide text-secondary">
                                {item.label}
                            </dt>
                            <dd className="mt-1 font-heading text-lg font-semibold text-white">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Section>
    );
};