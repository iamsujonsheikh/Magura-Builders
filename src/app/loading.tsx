import Image from "next/image";
import { glassCard } from "@/lib/constants/style";

// LOADING PAGE
const Loading = () => {
    return (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-32">
            {/* Logo with pulsing gold ring */}
            <div className="relative flex h-20 w-20 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-secondary/20" />
                <span className="absolute inset-0 animate-spin rounded-full border-2 border-secondary/20 border-t-secondary" />
                <div
                    className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full ${glassCard.base}`}
                >
                    <Image
                        src="/logo.png"
                        alt="মাগুরা বিল্ডার্স লোগো"
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                        priority
                    />
                </div>
            </div>

            <div className="text-center">
                <p className="font-heading text-sm font-semibold tracking-wide text-white">
                    মাগুরা বিল্ডার্স
                </p>
                <p className="mt-1 text-xs text-white/60">লোড হচ্ছে…</p>
            </div>
        </div>
    );
};

export default Loading;