import Image from "next/image";
import { glassCard } from "@/lib/constants/style";

type MissionStat = {
    label: string;
    value: string;
};

const stats: MissionStat[] = [
    { label: "অবস্থান", value: "মাগুরা সদর, মাগুরা" },
    { label: "প্রকল্পের ধরন", value: "৭ তলা আবাসিক ভবন" },
    { label: "নির্মাণ শুরু", value: "জানুয়ারি ২০২৫" },
    { label: "হস্তান্তরের লক্ষ্যমাত্রা", value: "ডিসেম্বর ২০২৭" },
];

// PROJECT MISSION COMPONENT
export const ProjectMission = () => {
    return (
        <section className="relative z-10 px-6 py-16 sm:py-24">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
                {/* Left: project render image */}
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-primary-dark/20">
                    <Image
                        src="https://i.ibb.co.com/vxyX1Hx9/flat.png"
                        alt="সিফুর — চলমান আবাসিক প্রকল্পের থ্রিডি রেন্ডার"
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
                <div>
                    <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-secondary before:h-0.5 before:w-6 before:bg-secondary">
                        আমাদের লক্ষ্য
                    </p>
                    <h2 className="mb-5 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                        শিমুলিয়া — মাগুরায় গড়ে উঠছে
                        <br />
                        আধুনিক আবাসনের নতুন ঠিকানা
                    </h2>
                    <p className="mb-6 text-[15.5px] leading-7 text-white/75">
                        মাগুরা শহরের কেন্দ্রের কাছাকাছি, শান্ত ও পরিবেশবান্ধব একটি
                        জায়গায় গড়ে উঠছে আমাদের এই প্রকল্প। আধুনিক স্থাপত্য নকশা,
                        পর্যাপ্ত আলো-বাতাস এবং সবুজ ব্যালকনি নিয়ে পরিকল্পিত এই ভবনে
                        থাকছে মানসম্পন্ন ফ্ল্যাট, যা একটি পরিবারের জন্য দীর্ঘমেয়াদী
                        নিরাপদ ও আরামদায়ক আবাসন নিশ্চিত করবে। আমাদের লক্ষ্য শুধু ভবন
                        নির্মাণ নয় — নির্ধারিত সময়ে, স্বচ্ছতার সাথে ক্রেতার হাতে দলিল
                        তুলে দেওয়া।
                    </p>

                    <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-5 ${glassCard.base}`}>
                        {stats.map((item) => (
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
            </div>
        </section>
    );
};