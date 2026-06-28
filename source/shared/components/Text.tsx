import { theme } from '@providers/theme.ts';
import { ComponentChildren } from 'preact';
import { css } from 'goober';

type TextProps = {
  children: ComponentChildren;
  classes?: string;
  size?: TextSize;
  weight?: TextWeightName;
};

type TextSize = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000;

enum TextWeight {
  REGULAR = 400,
  MEDIUM = 500,
  SEMIBOLD = 600,
  BOLD = 700,
}

type TextWeightName = 'regular' | 'medium' | 'semibold' | 'bold';

const FONT_SIZE_BY_SCALE: Record<TextSize, number> = {
  100: 10,
  200: 12,
  300: 14,
  400: 16,
  500: 20,
  600: 24,
  700: 28,
  800: 32,
  900: 40,
  1000: 68,
};

const FONT_WEIGHT_BY_NAME: Record<TextWeightName, TextWeight> = {
  regular: TextWeight.REGULAR,
  medium: TextWeight.MEDIUM,
  semibold: TextWeight.SEMIBOLD,
  bold: TextWeight.BOLD,
};

const DEFAULT_FONT_FAMILY =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

export const Text = (
  { children, classes: custom_classes, size, weight }: TextProps,
) => {
  const merged_class = [classes.text, custom_classes].filter(Boolean).join(' ');
  const inline_style = {
    fontSize: size ? `${FONT_SIZE_BY_SCALE[size]}px` : undefined,
    fontWeight: weight ? FONT_WEIGHT_BY_NAME[weight] : undefined,
  };

  return <span class={merged_class} style={inline_style}>{children}</span>;
};

const classes = {
  text: css`
    font-family: ${DEFAULT_FONT_FAMILY};
    color: ${theme.colors.text_primary};
  `,
};
