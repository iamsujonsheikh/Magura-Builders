import { Info } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import {
    COMMON_FACILITIES as commonFacilities,
    READY_FLAT_ITEMS as readyFlatItems,
    SPACE_PLAN_ITEMS as spacePlanItems,
    PRICING_ITEMS as pricingItems,
    COMPARISON_ROWS as comparisonRows,
    OVERVIEW_ITEMS as overviewItems,
} from "@/lib/constants/data";
import { Section } from "@/components/Section";

// PROJECT OVERVIEW COMPONENT
export const ProjectOverview = () => {
    return (
        <Section id="project-overview" spacing="lg" maxWidth="lg">
            {/* Heading — covers both the general overview cards and the
                detailed space-plan measurements below, since both describe
                the same flat's layout. */}
            <div>
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    এক নজরে প্রকল্প ও স্পেস পরিকল্পনা
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    ফ্লোর প্লান ও স্পেসিফিকেশনকে ভিত্তি করে ক্যাটালগ ও মাপ একসাথে সাজানো হয়েছে।
                </p>
            </div>

            {/* Overview cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {overviewItems.map(({ icon: Icon, accent, iconColor, title, details }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2">
                            {details.map((line) => (
                                <li key={line} className="text-sm leading-relaxed text-white/80">
                                    {line}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Space plan cards — merged into the section above (no separate
                heading), since both are about the same flat's layout. */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {spacePlanItems.map(({ icon: Icon, accent, iconColor, title, measurements, note }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <ul className="mt-4 flex flex-col gap-2">
                            {measurements.map((line) => (
                                <li key={line} className="text-sm leading-relaxed text-white/80">
                                    • {line}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 border-t border-dashed border-white/10 pt-4 text-xs leading-relaxed text-white/60">
                            {note}
                        </p>
                    </div>
                ))}
            </div>

            {/* Pricing heading — covers both the price cards and the
                semi-vs-full comparison table below, since both are about
                the same semi/full pricing decision. */}
            <div className="mt-16">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    দুই ধরনের মূল্য কাঠামো ও তুলনা
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    আপনার নির্দেশিত রেট অনুযায়ী মূল্য এবং কোন বিকল্পে কী পাবেন তার সংক্ষিপ্ত তুলনা। চূড়ান্ত চুক্তির আগে প্রকল্প কর্তৃপক্ষের অনুমোদন প্রয়োজন।
                </p>
            </div>

            {/* Pricing cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {pricingItems.map(({ icon: Icon, accent, iconColor, title, rate, calc, total }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <p className="mt-4 text-sm font-medium text-white/90">{rate}</p>
                        <p className="mt-2 text-sm leading-relaxed text-white/70">{calc}</p>
                        <p className={`mt-4 border-t border-dashed border-white/10 pt-4 font-heading text-xl font-bold ${iconColor}`}>
                            {total}
                        </p>
                    </div>
                ))}
            </div>

            {/* Pricing note */}
            <div className={`mt-6 flex items-start gap-3 p-5 ${glassCard.base}`}>
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <p className="text-sm leading-relaxed text-white/70">
                    উপরের হিসাবটি ফ্লোর প্ল্যানে উল্লেখিত ১,১৮৮ বর্গফুটকে উদাহরণ হিসেবে ব্যবহার করে করা হয়েছে। রেজিস্ট্রেশন, ইউটিলিটি, পার্কিং বা অন্যান্য চার্জ এই হিসাবের মধ্যে ধরা হয়নি, যদি আলাদাভাবে চুক্তিতে উল্লেখ না থাকে।
                </p>
            </div>

            {/* Comparison table — merged into the pricing section above
                (no separate heading), since both cover semi vs full. */}
            <div className={`mt-8 overflow-hidden ${glassCard.base}`}>
                <div className="custom-scrollbar overflow-x-auto pb-2">
                    <table className="w-full min-w-105 border-collapse text-left sm:min-w-140">
                        <thead>
                            <tr className="bg-primary-dark">
                                <th className="p-2.5 text-xs font-heading font-semibold text-white sm:p-4 sm:text-base">
                                    বিষয়
                                </th>
                                <th className="p-2.5 text-center text-xs font-heading font-semibold text-white sm:p-4 sm:text-base">
                                    সেমি কমপ্লিট
                                </th>
                                <th className="p-2.5 text-center text-xs font-heading font-semibold text-secondary sm:p-4 sm:text-base">
                                    ফুল কমপ্লিট
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonRows.map(({ label, semi, full }, index) => (
                                <tr
                                    key={label}
                                    className={`border-t border-white/10 ${index % 2 === 1 ? "bg-white/5" : ""}`}
                                >
                                    <td className="whitespace-nowrap p-2.5 text-xs font-medium text-white sm:p-4 sm:text-base">
                                        {label}
                                    </td>
                                    <td className="p-2.5 text-center text-xs text-white/80 sm:p-4 sm:text-base">
                                        {semi ? (
                                            <span className="text-emerald-400">অন্তর্ভুক্ত</span>
                                        ) : (
                                            <span className="text-white/60">ক্রেতা করবেন</span>
                                        )}
                                    </td>
                                    <td className="p-2.5 text-center text-xs sm:p-4 sm:text-base">
                                        {full ? (
                                            <span className="text-emerald-400">অন্তর্ভুক্ত</span>
                                        ) : (
                                            <span className="text-white/60">ক্রেতা করবেন</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            <tr className="border-t border-white/10 bg-white/10">
                                <td className="whitespace-nowrap p-2.5 text-xs font-heading font-semibold text-white sm:p-4 sm:text-base">
                                    প্রতি বর্গফুট মূল্য
                                </td>
                                <td className="p-2.5 text-center font-heading text-sm font-bold text-white sm:p-4 sm:text-lg">
                                    ৳ ২,২০০
                                </td>
                                <td className="p-2.5 text-center font-heading text-sm font-bold text-secondary sm:p-4 sm:text-lg">
                                    ৳ ২,৮০০
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <p className="mt-2 text-center text-[10px] text-white/40 sm:hidden">
                ← ডানে-বামে স্ক্রল করে সম্পূর্ণ তুলনা দেখুন →
            </p>

            {/* Ready flat finishing / Specifications heading */}
            <div id="specifications" className="mt-16 scroll-mt-24">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    রেডি ফ্ল্যাটে অন্তর্ভুক্ত ফিনিশিং
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    আপলোড করা &ldquo;রেডি ফ্ল্যাট বিক্রয়ের বিবরণ&rdquo; অনুসারে প্রধান স্পেসিফিকেশন।
                </p>
            </div>

            {/* Ready flat finishing cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {readyFlatItems.map(({ icon: Icon, accent, iconColor, title, details }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <ul className="mt-4 flex flex-col">
                            {details.map((line, index) => (
                                <li
                                    key={line}
                                    className={`py-2.5 text-sm leading-relaxed text-white/80 ${index !== details.length - 1
                                        ? "border-b border-dashed border-white/10"
                                        : ""
                                        }`}
                                >
                                    • {line}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Common facilities heading */}
            <div className="mt-16">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    ভবনের কমন সুবিধা ও সার্ভিস
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    সেমি ও ফুল উভয় বিকল্পে ডেভেলপার-প্রদত্ত কমন অবকাঠামোর সারসংক্ষেপ।
                </p>
            </div>

            {/* Common facilities cards */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {commonFacilities.map(({ icon: Icon, title, desc }) => (
                    <div
                        key={title}
                        className={`p-6 text-center shadow-xl shadow-primary-dark/10 transition-transform hover:-translate-y-1 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary ring-1 ring-secondary/40">
                            <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 font-heading text-base font-semibold text-white">
                            {title}
                        </h3>
                        <p className="mt-2 text-sm text-white/70">
                            {desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* Note */}
            <div className={`mt-6 flex items-start gap-3 p-5 ${glassCard.base}`}>
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <p className="text-sm leading-relaxed text-white/70">
                    নোট: গাড়ি পার্কিং আলাদা ক্রয় করতে হবে।
                </p>
            </div>
        </Section>
    );
};