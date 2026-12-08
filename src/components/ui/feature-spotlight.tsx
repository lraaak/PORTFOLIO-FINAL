import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button, type ButtonProps } from '@/components/ui/button';

export interface AnimatedFeatureSpotlightProps extends React.HTMLAttributes<HTMLElement> {
  preheaderIcon?: React.ReactNode;
  preheaderText: string;
  heading: React.ReactNode;
  description: string;
  buttonText: string;
  buttonProps?: ButtonProps;
  secondaryButtonText?: string;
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
      buttonProps,
      secondaryButtonText,
      secondaryButtonProps,
      imageUrl,
      imageAlt = 'Feature illustration',
      renderVisual,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        className={cn(
          'w-full max-w-6xl mx-auto p-8 md:p-12 rounded-2xl bg-[#151210]/95 border border-[#8C7764]/35 overflow-hidden shadow-2xl backdrop-blur-md',
          className
        )}
        aria-labelledby="feature-spotlight-heading"
        {...props}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Animated Text Content */}
          <div className="flex flex-col space-y-6 text-center md:text-left items-center md:items-start">
            <div
              className="flex items-center space-x-2 text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#D9C6B0] font-semibold animate-in fade-in slide-in-from-top-4 duration-700"
            >
              {preheaderIcon}
              <span>{preheaderText}</span>
            </div>
            <h2
              id="feature-spotlight-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-[#f7f2ec] animate-in fade-in slide-in-from-top-4 duration-700 delay-150"
            >
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-[#e2d7cc]/90 leading-relaxed font-sans animate-in fade-in slide-in-from-top-4 duration-700 delay-300">
              {description}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 animate-in fade-in slide-in-from-top-4 duration-700 delay-400">
              <Button size="lg" {...buttonProps}>
                {buttonText}
              </Button>
              {secondaryButtonText ? (
                <Button size="lg" variant="outline" {...secondaryButtonProps}>
                  {secondaryButtonText}
                </Button>
              ) : null}
            </div>
          </div>

          {/* Right Column: Animated Visual */}
          <div className="relative w-full min-h-[250px] md:min-h-[320px] flex items-center justify-center animate-in fade-in zoom-in-95 duration-700 delay-200">
            {renderVisual ? (
              <div className="w-full flex items-center justify-center animate-float">
                {renderVisual}
              </div>
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={imageAlt}
                className="w-full max-w-md object-contain animate-float rounded-xl border border-[#8C7764]/30 shadow-2xl"
              />
            ) : null}
          </div>
        </div>
      </section>
    );
  }
);
AnimatedFeatureSpotlight.displayName = 'AnimatedFeatureSpotlight';

export { AnimatedFeatureSpotlight };
