import { Info, CheckCircle2, Circle } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import {
    COMMON_FACILITIES as commonFacilities,
    READY_FLAT_ITEMS as readyFlatItems,
    SPACE_PLAN_ITEMS as spacePlanItems,
    PRICING_ITEMS as pricingItems,
    REGISTRATION_NOTE as registrationNote,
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

            {/* Pricing structure heading — semi vs full, no money figures */}
            <div className="mt-16">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    দুই ধরনের কাঠামো ও তুলনা
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    কোন বিকল্পে কী কী অন্তর্ভুক্ত থাকবে তার সংক্ষিপ্ত তুলনা। চূড়ান্ত চুক্তির আগে প্রকল্প কর্তৃপক্ষের অনুমোদন প্রয়োজন।
                </p>
            </div>

            {/* Semi vs Full complete cards — merged pricing + scope comparison */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {pricingItems.map(({ icon: Icon, accent, iconColor, title, subtitle, includedItems, buyerNote, buyerItems }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <p className="mt-1.5 text-sm text-white/60">{subtitle}</p>

                        <ul className="mt-4 flex flex-col">
                            {includedItems.map((item, index) => (
                                <li
                                    key={item}
                                    className={`flex items-start gap-2 py-2 text-sm leading-relaxed text-white/80 ${index !== includedItems.length - 1
                                        ? "border-b border-dashed border-white/10"
                                        : ""
                                        }`}
                                >
                                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        {/* Buyer-responsibility note — only shown for semi complete */}
                        {buyerNote && buyerItems.length > 0 && (
                            <div className="mt-4 border-t border-dashed border-white/10 pt-4">
                                <p className="text-xs font-semibold text-white/60">{buyerNote}</p>
                                <ul className="mt-2 flex flex-col gap-1.5">
                                    {buyerItems.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-2 text-xs leading-relaxed text-white/60"
                                        >
                                            <Circle className="mt-1 h-2.5 w-2.5 shrink-0 text-white/30" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Land share + registration note */}
            <div className={`mt-6 flex items-start gap-3 p-5 ${glassCard.base}`}>
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <p className="text-sm leading-relaxed text-white/70">
                    {registrationNote}
                </p>
            </div>

            {/* Comparison table */}
            {/* <div className={`mt-8 overflow-hidden ${glassCard.base}`}>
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
            </div> */}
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
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
        </Section>
    );
};