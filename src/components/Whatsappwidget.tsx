"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { SITE } from "@/lib/constants/site";
import { WHATSAPP_CONTENT } from "@/lib/constants/data";

const WHATSAPP_NUMBER = SITE.phoneHref;
const AGENT_NAME = SITE.whatsappAgentName;
const AGENT_PHOTO = WHATSAPP_CONTENT.agentPhoto;
const WHATSAPP_ICON = WHATSAPP_CONTENT.icon;
const AGENT_MESSAGE = WHATSAPP_CONTENT.message;

function WhatsAppIcon({ size = 26 }: { size?: number }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={WHATSAPP_ICON} alt="WhatsApp" width={size} height={size} />;
};

// WHATSAPP WIDGET COMPONENT
export const WhatsAppWidget = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className="fixed bottom-5 right-5 left-5 z-50 flex flex-col items-end gap-3 sm:left-auto">
            {/* Chat card */}
            {open && (
                <div
                    className="w-full max-w-75 overflow-hidden rounded-2xl"
                    style={{
                        background: "#FFFFFF",
                        boxShadow: "0 20px 48px rgba(8,62,38,0.28)",
                        border: "1px solid #E7E4DC",
                    }}
                >
                    {/* Header */}
                    <div
                        className="relative flex items-center gap-3 px-5 py-4"
                        style={{ background: "#083E26" }}
                    >
                        <button
                            type="button"
                            aria-label="বন্ধ করুন"
                            onClick={() => setOpen(false)}
                            className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                        >
                            <X size={14} color="#FFFFFF" />
                        </button>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={AGENT_PHOTO}
                            alt={AGENT_NAME}
                            width={44}
                            height={44}
                            className="h-11 w-11 shrink-0 rounded-full border-2 object-cover"
                            style={{ borderColor: "#E1BE68" }}
                        />
                        <div>
                            <p className="font-heading text-sm font-bold text-white">
                                {AGENT_NAME}
                            </p>
                            <span className="mt-0.5 flex items-center gap-1.5 text-xs text-white/80">
                                <span
                                    className="inline-block h-2 w-2 rounded-full"
                                    style={{ background: "#22C55E" }}
                                />
                                Online
                            </span>
                        </div>
                    </div>

                    {/* Message bubble */}
                    <div className="px-4 pt-4">
                        <div
                            className="rounded-md px-3 py-3 text-sm leading-6"
                            style={{
                                background: "#F4F3F0",
                                borderLeft: "3px solid #22C55E",
                                color: "#403D37",
                            }}
                        >
                            {AGENT_MESSAGE}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="p-4">
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                                AGENT_MESSAGE
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition-colors"
                            style={{ background: "#22C55E" }}
                        >
                            <WhatsAppIcon size={18} />
                            চ্যাট শুরু করুন
                        </a>
                    </div>
                </div>
            )}

            {/* Floating toggle button */}
            <button
                type="button"
                aria-label={open ? "চ্যাট বন্ধ করুন" : "চ্যাট খুলুন"}
                onClick={() => setOpen((prev) => !prev)}
                className="flex h-14 w-14 items-center justify-center rounded-full transition-transform hover:scale-105"
                style={{
                    background: "#22C55E",
                    boxShadow: "0 10px 24px rgba(34,197,94,0.4)",
                }}
            >
                {open ? <X size={24} color="#FFFFFF" /> : <WhatsAppIcon size={28} />}
            </button>
        </div>
    );
};