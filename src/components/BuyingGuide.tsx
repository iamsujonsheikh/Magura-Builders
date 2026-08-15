import { ArrowRight } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { BUYING_GUIDE_ITEMS as guideItems } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// BUYING GUIDE COMPONENT
export const BuyingGuide = () => {
    return (
        <Section id="buying-guide" spacing="lg" maxWidth="lg">
            {/* Heading */}
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    ফ্ল্যাট বুকিংয়ের আগে যা যাচাই করবেন
                </h2>
                <p className="mt-3 text-sm text-white/60 sm:text-base">
                    আমাদের অভিজ্ঞতা থেকে সংক্ষিপ্ত কিছু পরামর্শ, যা ফ্ল্যাট
                    কেনার সিদ্ধান্তটা আরও নিরাপদ করবে।
                </p>
            </div>

            {/* Cards — same accent-top card language used across the site */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {guideItems.map(({ icon: Icon, accent, iconColor, title, body }) => (
                    <div
                        key={title}
                        className={`overflow-hidden border-t-4 ${accent} p-6 sm:p-7 ${glassCard.base} ${glassCard.hover}`}
                    >
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
                            {title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                            {body}
                        </p>
                    </div>
                ))}

                {/* Inline CTA card — fills the grid instead of a separate banner block */}
                <div
                    className={`flex flex-col justify-center gap-3 border-t-4 border-t-secondary p-6 sm:p-7 ${glassCard.base}`}
                >
                    <h3 className="font-heading text-base font-semibold text-white sm:text-lg">
                        সব মিলিয়ে গেলে?
                    </h3>
                    <p className="text-sm leading-relaxed text-white/70">
                        তাহলে বুকিং স্ট্যাটাস দেখে নিন অথবা সরাসরি যোগাযোগ করুন।
                    </p>
                    <a
                        href="#booking-status"
                        className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-secondary-light"
                    >
                        বুকিং স্ট্যাটাস দেখুন
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </Section>
    );
};