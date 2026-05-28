type PageHeaderProps = {
    title: string;
    description: string;
};
export default function PageHeader({
        title,
        description,
}: PageHeaderProps){
    return (
        <section>
            <h1 className="text-6xl font-bold">{title}</h1>
            <p className="mt-6 text-gray-400 text-lg max-w-3xl">{description}</p>
        </section>
    );
}