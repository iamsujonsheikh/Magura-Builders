import { Info } from "lucide-react";
import { glassCard } from "@/lib/constants/style";
import { BOOKING_STEPS } from "@/lib/constants/data";
import { Section } from "@/components/Section";

// BOOKING PROCESS COMPONENT
export const BookingProcess = () => {
    return (
        <Section id="booking-process" spacing="lg" maxWidth="lg">
            {/* Heading */}
            <div>
                <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                    কাস্টমারের জন্য প্রস্তাবিত বুকিং প্রক্রিয়া
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
                    এই ধাপগুলো কোম্পানির নিজস্ব নীতিমালা অনুযায়ী পরবর্তীতে সম্পাদনা করা যাবে।
                </p>
            </div>

            {/* Stepper */}
            <div className="mt-14 overflow-x-auto">
                <div className="grid min-w-160 grid-cols-6 items-start">
                    {BOOKING_STEPS.map(({ number, label }, index) => {
                        const isGold = number <= 3;
                        return (
                            <div key={number} className="relative flex flex-col items-center px-2 text-center">
                                {/* Connector line */}
                                {index !== 0 && (
                                    <div className="absolute right-1/2 top-6 h-px w-full -translate-y-1/2 bg-white/15" />
                                )}
                                {/* Circle */}
                                <div
                                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-lg font-bold shadow-md ${isGold
                                        ? "bg-secondary text-primary-dark"
                                        : "bg-primary-light text-white"
                                        }`}
                                >
                                    {number}
                                </div>
                                {/* Label */}
                                <p className="mt-4 text-xs font-medium leading-relaxed text-white/85 sm:text-sm">
                                    {label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Note */}
            <div className={`mt-14 flex items-start gap-3 border-l-4 border-secondary p-5 sm:p-6 ${glassCard.base}`}>
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <div>
                    <h3 className="font-heading text-base font-semibold text-white sm:text-lg">
                        পরবর্তী সংস্করণে যোগ করা যায়
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                        প্রকল্পের ঠিকানা, জমির পরিমাণ, মোট তলা, হস্তান্তরের সময়, বুকিং মানি, কিস্তির সিডিউল, পার্কিং মূল্য, রেজিস্ট্রেশন খরচ, অনুমোদন নম্বর এবং যোগাযোগের তথ্য।
                    </p>
                </div>
            </div>
        </Section>
    );
};