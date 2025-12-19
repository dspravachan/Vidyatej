interface PageHeaderProps {
    title: string;
    description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
    return (
        <div className="text-center">
            <h1 className="font-headline text-4xl font-extrabold">{title}</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                {description}
            </p>
        </div>
    )
}
