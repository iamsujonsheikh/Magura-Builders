// APPLICATION BG-BASE DESIGN COMPONENT
export const BaseDesign = () => {
    return (
        <div
            aria-hidden
            className="fixed inset-0 -z-10 overflow-hidden bg-primary-dark"
        >
            {/* Soft radial glow */}
            <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />

            {/* Decorative bar-chart silhouette, bottom right */}
            <div className="pointer-events-none absolute bottom-0 right-0 hidden items-end gap-3 opacity-40 sm:flex">
                <span className="h-24 w-10 rounded-t-md bg-primary-light/40" />
                <span className="h-40 w-10 rounded-t-md bg-primary-light/30" />
                <span className="h-16 w-10 rounded-t-md bg-primary-light/40" />
            </div>
        </div>
    );
};