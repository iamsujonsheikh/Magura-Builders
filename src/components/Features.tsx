import { Building2, Users, Home, ShieldCheck } from "lucide-react";
import { glassCard } from "@/lib/constants/style";

const features = [
    {
        icon: Building2,
        title: "১০ তলা ভবন",
        desc: "শহরের প্রাণকেন্দ্রে অবস্থিত সুউচ্চ ও আধুনিক স্থাপত্য।",
    },
    {
        icon: Users,
        title: "লিফট ও সিঁড়ি",
        desc: "৩টি ফাস্ট প্যাসেঞ্জার লিফট এবং ৩টি প্রশস্ত সিঁড়ি।",
    },
    {
        icon: Home,
        title: "কমিউনিটি সুবিধা",
        desc: "কমিউনিটি হল, নামাজের কক্ষ এবং বাচ্চাদের প্লে-গ্রাউন্ড।",
    },
    {
        icon: ShieldCheck,
        title: "পার্কিং ও নিরাপত্তা",
        desc: "পার্কিং সুব্যবস্থা, ২৪/৭ সিসি ক্যামেরা এবং জেনারেটর।",
    },
];

// FEATURES COMPONENT
export const Features = () => {
    return (
        <section className="relative z-10 px-6 pt-16 sm:pt-24">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <div
                            key={feature.title}
                            className={`p-6 text-center shadow-xl shadow-primary-dark/10 transition-transform hover:-translate-y-1 ${glassCard.base} ${glassCard.hover}`}
                        >
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary ring-1 ring-secondary/40">
                                <Icon className="h-6 w-6" />
                            </div>
                            <h3 className="mt-4 font-heading text-base font-semibold text-white">
                                {feature.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/80">
                                {feature.desc}
                            </p>
                            <span className="mx-auto mt-4 block h-1 w-10 rounded-full bg-secondary" />
                        </div>
                    );
                })}
            </div>
        </section>
    );
};