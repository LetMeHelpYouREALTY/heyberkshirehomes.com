import SectionTitle from "./SectionTitle";
import Container from "./Container";

interface Props {
    id: string;
    title: string;
    description: string;
    className?: string;
    /** One-sentence extractable answer for AEO scanners (visible on page). */
    aeoSnippet?: string;
}

const Section: React.FC<React.PropsWithChildren<Props>> = ({ 
    id, 
    title, 
    description,
    aeoSnippet,
    className = '',
    children 
}: React.PropsWithChildren<Props>) => {
    return (
        <section id={id} className={`py-10 lg:py-20 ${className}`}>
            <Container>
                <SectionTitle>
                    <h2 className="text-center mb-4 text-3xl md:text-4xl font-bold font-display">{title}</h2>
                </SectionTitle>
                <p className="mb-6 text-center text-lg text-foreground-accent max-w-2xl mx-auto">{description}</p>
                {aeoSnippet ? (
                    <p className="mb-10 text-center text-base text-slate max-w-3xl mx-auto font-medium leading-relaxed">
                        {aeoSnippet}
                    </p>
                ) : (
                    <div className="mb-6" aria-hidden />
                )}
                {children}
            </Container>
        </section>
    )
}

export default Section