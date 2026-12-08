import * as React from 'react';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonClasses, type ButtonProps } from '@/components/ui/button';

export interface AnimatedFeatureSpotlightProps extends React.HTMLAttributes<HTMLElement> {
  preheaderIcon?: React.ReactNode;
  preheaderText: string;
  heading: React.ReactNode;
  description: string;
  buttonText: string;
  buttonHref?: string;
  buttonProps?: ButtonProps;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  secondaryButtonProps?: ButtonProps;
  imageUrl?: string;
  imageAlt?: string;
  renderVisual?: React.ReactNode;
}

const AnimatedFeatureSpotlight = React.forwardRef<HTMLElement, AnimatedFeatureSpotlightProps>(
  (
    {
      className,
      preheaderIcon,
      preheaderText,
      heading,
      description,
      buttonText,
      buttonHref,
      buttonProps,
      secondaryButtonText,
      secondaryButtonHref,
      secondaryButtonProps,
      imageUrl,
      imageAlt = 'Feature illustration',
      renderVisual,
      ...props
    },
    ref
  ) => {
    const headingId = React.useId();
    const [glowPos, setGlowPos] = React.useState<{ x: number; y: number; active: boolean }>({
      x: 50,
      y: 50,
      active: false,
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setGlowPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      });
    };

    const handleMouseLeave = () => {
      setGlowPos((prev) => ({ ...prev, active: false }));
    };

    return (
      <article
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          'relative w-full max-w-6xl mx-auto p-8 md:p-12 rounded-2xl bg-surface/95 border border-mocha/35 hover:border-clay/60 transition-colors duration-300 overflow-hidden shadow-2xl backdrop-blur-md',
          className
        )}
        aria-labelledby={headingId}
        {...props}
      >
        {/* Interactive mouse-following warm sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            background: `radial-gradient(520px circle at ${glowPos.x}px ${glowPos.y}px, rgb(var(--c-sand) / 0.07), transparent 55%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Animated Text Content */}
          <div className="flex flex-col space-y-6 text-center md:text-left items-center md:items-start">
            <div className="flex items-center space-x-2 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-sand font-semibold animate-in fade-in slide-in-from-top-4 duration-700">
              {preheaderIcon}
              <span>{preheaderText}</span>
            </div>
            <h2
              id={headingId}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-cream animate-in fade-in slide-in-from-top-4 duration-700 delay-150"
            >
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-linen leading-relaxed font-sans animate-in fade-in slide-in-from-top-4 duration-700 delay-300">
              {description}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 animate-in fade-in slide-in-from-top-4 duration-700 delay-400">
              {buttonHref ? (
                <a
                  href={buttonHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ size: 'lg', variant: 'default' })}
                >
                  <span>{buttonText}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                </a>
              ) : (
                <Button size="lg" {...buttonProps}>
                  {buttonText}
                </Button>
              )}
              {secondaryButtonText ? (
                secondaryButtonHref ? (
                  <a
                    href={secondaryButtonHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({ size: 'lg', variant: 'outline' })}
                  >
                    <span>{secondaryButtonText}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </a>
                ) : (
                  <Button size="lg" variant="outline" {...secondaryButtonProps}>
                    {secondaryButtonText}
                  </Button>
                )
              ) : null}
            </div>
          </div>

          {/* Right Column: Interactive Visual */}
          <div className="relative w-full min-h-[260px] md:min-h-[340px] flex items-center justify-center animate-in fade-in zoom-in-95 duration-700 delay-200">
            {renderVisual ? (
              <div className="w-full flex items-center justify-center">
                {renderVisual}
              </div>
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={imageAlt}
                className="w-full max-w-md object-contain animate-float rounded-xl border border-mocha/30 shadow-2xl"
              />
            ) : null}
          </div>
        </div>
      </article>
    );
  }
);
AnimatedFeatureSpotlight.displayName = 'AnimatedFeatureSpotlight';

export { AnimatedFeatureSpotlight };
