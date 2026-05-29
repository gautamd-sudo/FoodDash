import React from 'react';
import { Typography as TyTokens } from '../../tokens';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant:
    | 'headline-xl'
    | 'headline-lg'
    | 'headline-lg-mobile'
    | 'headline-md'
    | 'headline-sm'
    | 'body-lg'
    | 'body-md'
    | 'body-sm'
    | 'label-md'
    | 'label-sm'
    | 'button-lg';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'label';
}

export const Typography: React.FC<TypographyProps> = ({
  variant,
  as: Component = 'p',
  children,
  style,
  className = '',
  ...props
}) => {
  const getWeight = () => {
    if (variant.startsWith('headline') || variant === 'button-lg') return TyTokens.weights.bold;
    if (variant.startsWith('label')) return TyTokens.weights.semibold;
    return TyTokens.weights.regular;
  };

  const getLetterSpacing = () => {
    if (variant === 'headline-xl' || variant === 'headline-lg') return '-0.02em';
    return 'normal';
  };

  const defaultStyle: React.CSSProperties = {
    fontFamily: TyTokens.fontFamily,
    fontSize: TyTokens.sizes[variant],
    lineHeight: TyTokens.lineHeights[variant],
    fontWeight: getWeight(),
    letterSpacing: getLetterSpacing(),
    color: 'var(--color-on-surface, #1a1c1e)',
    margin: 0,
  };

  return (
    <Component style={{ ...defaultStyle, ...style }} className={className} {...props}>
      {children}
    </Component>
  );
};

// Typed exports for easier use
export const H1: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="headline-xl" as="h1" {...props} />
);
export const H2: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="headline-lg" as="h2" {...props} />
);
export const H3: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="headline-md" as="h3" {...props} />
);
export const Body: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="body-md" as="p" {...props} />
);
export const Label: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography variant="label-md" as="label" {...props} />
);
export const Caption: React.FC<Omit<TypographyProps, 'variant'>> = (props) => (
  <Typography
    variant="body-sm"
    as="span"
    style={{ color: 'var(--color-on-surface-variant)' }}
    {...props}
  />
);
