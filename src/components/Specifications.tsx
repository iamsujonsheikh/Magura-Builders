import { CheckCircle2, User, Check, X, Info } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const developerProvides = [
    "মূল বিল্ডিং স্ট্রাকচার (১০ তলা)",
    "৩টি লিফট এবং ১টি জেনারেটর",
    "৩টি সিঁড়ি (নিরাপত্তা সহ)",
    "ভবনের ভিতরে ও বাইরে প্লাস্টার",
    "প্রতিটি দরজার চৌকাঠ",
    "জানালা ও বেলকনি গ্রীল",
    "ইলেকট্রিক কনসিল ওয়্যারিং (পাইপ)",
    "স্যানিটারি মেইন লাইন",
    "ভবনের মূল গেইট (Main Gate)",
];

const buyerProvides = [
    "ফ্ল্যাটের ভিতরের টাইলস ও ফিটিংস",
    "স্যানিটারি ফিটিংস ও কল",
    "দরজার পাল্লা",
    "জানালার থাই গ্লাস",
    "ফ্ল্যাটের ভিতরের রং (Paint)",
    "ইলেকট্রিক ফিটিংস ও তার",
];

// SPEACIFICATIONS CONPONENT
export const Specifications = () => {
    return (
        <section id="specifications" className="relative z-10 px-6 py-20 sm:py-28">
            <div className="mx-auto w-full max-w-5xl">
                {/* Heading */}
                <div className="text-center">
                    <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
                        সেমি কমপ্লিট ফ্ল্যাট বিক্রয়ের বিবরণ
                    </h2>
                </div>

                {/* Two columns */}
                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Developer provides */}
                    <div className={`overflow-hidden border-t-4 border-t-emerald-400 p-6 sm:p-8 ${glassCard.base}`}>
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                            ডেভেলপার কোম্পানি করে দিবে
                        </h3>
                        <ul className="mt-5 flex flex-col">
                            {developerProvides.map((item, index) => (
                                <li
                                    key={item}
                                    className={`flex items-start gap-3 py-3 text-sm text-white/80 ${index !== developerProvides.length - 1
                                        ? "border-b border-dashed border-white/10"
                                        : ""
                                        }`}
                                >
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Buyer provides */}
                    <div className={`overflow-hidden border-t-4 border-t-secondary p-6 sm:p-8 ${glassCard.base}`}>
                        <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-white sm:text-lg">
                            <User className="h-5 w-5 shrink-0 text-secondary" />
                            ক্রেতা নিজ খরচে করে নিবে
                        </h3>
                        <ul className="mt-5 flex flex-col">
                            {buyerProvides.map((item, index) => (
                                <li
                                    key={item}
                                    className={`flex items-start gap-3 py-3 text-sm text-white/80 ${index !== buyerProvides.length - 1
                                        ? "border-b border-dashed border-white/10"
                                        : ""
                                        }`}
                                >
                                    <X className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Warning note */}
                        <div className="mt-4 flex items-start gap-2 border-t border-dashed border-white/10 pt-4 text-sm text-red-400">
                            <Info className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>বি:দ্র: গাড়ি পার্কিং আলাদা ক্রয় করতে হবে</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};