import Image from 'next/image';
import Container from '@/components/Container';

export type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  children?: React.ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="relative text-white py-20 lg:py-28 overflow-hidden min-h-[420px] flex items-center">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
          quality={82}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/75 to-black/60" />
      </div>
      <Container className="relative z-10">
        <div className="max-w-4xl">
          {eyebrow ? (
            <p className="text-gold-light font-semibold tracking-wide uppercase text-sm mb-3">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">{subtitle}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}