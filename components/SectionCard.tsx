type SectionCardProps = {
    children: React.ReactNode;
    className?: string;
};
export default function SectionCard({
    children, className = "",
}: SectionCardProps) {
    return (
        <div className={`bg-gray-900/80 border border-gray-800 rounded-3xl p-8 shadow-lg ${className}`}>
            {children}
        </div>
    );
}