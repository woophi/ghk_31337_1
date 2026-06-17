import { globalStyle, style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

const vars = {
  colorBg: '#0f1419',
  colorSurface: '#161d26',
  colorSurfaceElevated: '#1c2530',
  colorText: '#e8ecf1',
  colorTextMuted: '#9aa5b1',
  colorBorder: '#2a3544',
  colorAccent: '#e64545',
  colorAccentHover: '#ff5a5a',
  colorAccentSecondary: '#3d8bfd',
  colorAccentSecondaryHover: '#6aa6ff',
  colorFocus: '#f5d547',
  shadowSoft: '0 12px 40px rgba(0, 0, 0, 0.35)',
  transition: '0.18s ease',
};

const space = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
  xxxl: '4.5rem',
};

const radius = {
  sm: '6px',
  md: '12px',
  lg: '20px',
};

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('html', {
  scrollBehavior: 'smooth',
});

globalStyle('body', {
  margin: 0,
  fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontSize: '1rem',
  lineHeight: 1.55,
  color: vars.colorText,
  background: vars.colorBg,
});

globalStyle('a:focus-visible, button:focus-visible', {
  outline: `3px solid ${vars.colorFocus}`,
  outlineOffset: 2,
});

globalStyle('h2', {
  margin: `0 0 ${space.md}`,
  fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)',
  letterSpacing: 0,
});

const container = style({
  width: `min(1120px, calc(100% - 2 * ${space.lg}))`,
  marginInline: 'auto',
});

const narrowContainer = style({
  width: `min(720px, calc(100% - 2 * ${space.lg}))`,
  marginInline: 'auto',
});

const skipLink = style({
  position: 'absolute',
  left: '-9999px',
  top: space.md,
  zIndex: 100,
  padding: `${space.sm} ${space.md}`,
  background: vars.colorText,
  color: vars.colorBg,
  borderRadius: radius.sm,
  fontWeight: 600,
  selectors: {
    '&:focus': {
      left: space.md,
      outline: `3px solid ${vars.colorFocus}`,
      outlineOffset: 2,
    },
  },
});

const siteHeader = style({
  position: 'sticky',
  top: 0,
  zIndex: 50,
  background: 'rgba(15, 20, 25, 0.94)',
  backdropFilter: 'blur(10px)',
  borderBottom: `1px solid ${vars.colorBorder}`,
  '@supports': {
    '(background: color-mix(in srgb, white 50%, black))': {
      background: `color-mix(in srgb, ${vars.colorBg} 92%, transparent)`,
    },
  },
});

const headerInner = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space.md,
  paddingBlock: space.md,
  flexWrap: 'wrap',
  '@media': {
    '(max-width: 900px)': {
      justifyContent: 'center',
    },
  },
});

const logo = style({
  fontWeight: 700,
  fontSize: '1.125rem',
  color: vars.colorText,
  textDecoration: 'none',
  letterSpacing: 0,
  transition: `color ${vars.transition}`,
  selectors: {
    '&:hover': {
      color: vars.colorAccentHover,
    },
  },
});

const nav = style({
  '@media': {
    '(max-width: 900px)': {
      order: 3,
      width: '100%',
      justifyContent: 'center',
    },
  },
});

const navList = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sm} ${space.lg}`,
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

globalStyle(`${navList} a`, {
  color: vars.colorTextMuted,
  textDecoration: 'none',
  fontSize: '0.9375rem',
  transition: `color ${vars.transition}`,
});

globalStyle(`${navList} a:hover`, {
  color: vars.colorText,
});

const headerCta = style({
  display: 'flex',
  gap: space.sm,
  alignItems: 'center',
  '@media': {
    '(max-width: 900px)': {
      marginLeft: 'auto',
    },
  },
});

export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    padding: '0.65rem 1.25rem',
    fontSize: '0.9375rem',
    fontWeight: 600,
    fontFamily: 'inherit',
    lineHeight: 1.2,
    textDecoration: 'none',
    borderRadius: radius.md,
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: `background ${vars.transition}, color ${vars.transition}, border-color ${vars.transition}, box-shadow ${vars.transition}`,
  },
  variants: {
    tone: {
      primary: {
        background: vars.colorAccent,
        color: '#fff',
        selectors: {
          '&:hover': {
            background: vars.colorAccentHover,
          },
        },
      },
      secondary: {
        background: 'transparent',
        color: vars.colorText,
        borderColor: vars.colorBorder,
        selectors: {
          '&:hover': {
            borderColor: vars.colorAccentSecondary,
            color: vars.colorAccentSecondaryHover,
          },
        },
      },
      ghost: {
        background: 'transparent',
        color: vars.colorTextMuted,
        borderColor: vars.colorBorder,
        selectors: {
          '&:hover': {
            color: vars.colorText,
            borderColor: vars.colorTextMuted,
          },
        },
      },
    },
    size: {
      regular: {},
      small: {
        padding: '0.45rem 0.85rem',
        fontSize: '0.8125rem',
      },
    },
  },
  defaultVariants: {
    tone: 'primary',
    size: 'regular',
  },
});

const hero = style({
  paddingBlock: `${space.xxxl} ${space.xxl}`,
  background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(230, 69, 69, 0.18), transparent 55%)',
});

const heroGrid = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: space.xxl,
  alignItems: 'start',
  '@media': {
    '(min-width: 880px)': {
      gridTemplateColumns: '1.1fr 0.9fr',
      alignItems: 'center',
    },
  },
});

const eyebrow = style({
  margin: `0 0 ${space.sm}`,
  fontSize: '0.8125rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: vars.colorAccentSecondary,
});

const heroTitle = style({
  margin: `0 0 ${space.md}`,
  fontSize: 'clamp(1.85rem, 4vw, 2.65rem)',
  lineHeight: 1.15,
  letterSpacing: 0,
});

const lead = style({
  margin: `0 0 ${space.xl}`,
  fontSize: '1.125rem',
  color: vars.colorTextMuted,
  maxWidth: '38ch',
});

const heroActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space.md,
  marginBottom: space.lg,
});

const heroNote = style({
  margin: 0,
  fontSize: '0.8125rem',
  color: vars.colorTextMuted,
  maxWidth: '48ch',
});

const heroPanel = style({
  display: 'flex',
  flexDirection: 'column',
  gap: space.md,
});

export const heroCard = recipe({
  base: {
    padding: space.lg,
    borderRadius: radius.lg,
    border: `1px solid ${vars.colorBorder}`,
    background: vars.colorSurfaceElevated,
    boxShadow: vars.shadowSoft,
  },
  variants: {
    role: {
      employer: {
        borderLeft: `4px solid ${vars.colorAccent}`,
      },
      seeker: {
        borderLeft: `4px solid ${vars.colorAccentSecondary}`,
      },
    },
  },
});

const heroCardLabel = style({
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  color: vars.colorTextMuted,
  marginBottom: space.xs,
});

const heroCardText = style({
  margin: 0,
  fontSize: '1rem',
});

const section = style({
  paddingBlock: space.xxxl,
});

const surfaceSection = style({
  background: vars.colorSurface,
  borderBlock: `1px solid ${vars.colorBorder}`,
});

const trustSection = style({
  background: `linear-gradient(180deg, ${vars.colorSurface} 0%, ${vars.colorBg} 100%)`,
});

const sectionIntro = style({
  margin: `0 0 ${space.xl}`,
  color: vars.colorTextMuted,
  maxWidth: '60ch',
});

const sectionCta = style({
  margin: `${space.xl} 0 0`,
});

const featureGrid = style({
  display: 'grid',
  gap: space.md,
  listStyle: 'none',
  margin: 0,
  padding: 0,
  '@media': {
    '(min-width: 700px)': {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
});

const featureCard = style({
  padding: space.lg,
  background: vars.colorSurfaceElevated,
  border: `1px solid ${vars.colorBorder}`,
  borderRadius: radius.md,
  selectors: {
    [`${surfaceSection} &`]: {
      background: vars.colorBg,
    },
  },
});

globalStyle(`${featureCard} h3`, {
  margin: `0 0 ${space.sm}`,
  fontSize: '1.0625rem',
});

globalStyle(`${featureCard} p`, {
  margin: 0,
  color: vars.colorTextMuted,
  fontSize: '0.9375rem',
});

const trustGrid = style({
  display: 'grid',
  gap: space.lg,
  listStyle: 'none',
  margin: 0,
  padding: 0,
  '@media': {
    '(min-width: 720px)': {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
});

const trustItem = style({
  minWidth: 0,
});

globalStyle(`${trustItem} h3`, {
  margin: `0 0 ${space.sm}`,
  fontSize: '1rem',
});

globalStyle(`${trustItem} p`, {
  margin: 0,
  color: vars.colorTextMuted,
  fontSize: '0.9375rem',
});

const trustStat = style({
  margin: 0,
});

const trustStatValue = style({
  display: 'block',
  fontSize: '2rem',
  fontWeight: 800,
  letterSpacing: 0,
  color: vars.colorText,
});

const trustStatHint = style({
  display: 'block',
  marginTop: space.sm,
  fontSize: '0.8125rem',
  color: vars.colorTextMuted,
});

const flowSplit = style({
  display: 'grid',
  gap: space.xl,
  '@media': {
    '(min-width: 720px)': {
      gridTemplateColumns: '1fr 1fr',
    },
  },
});

const flowBlock = style({
  padding: space.lg,
  borderRadius: radius.lg,
  border: `1px solid ${vars.colorBorder}`,
  background: vars.colorBg,
  selectors: {
    [`${surfaceSection} &`]: {
      background: vars.colorSurfaceElevated,
    },
  },
});

const flowBlockTitle = style({
  margin: `0 0 ${space.md}`,
  fontSize: '1.125rem',
});

const flowSteps = style({
  margin: 0,
  paddingLeft: '1.25rem',
  color: vars.colorTextMuted,
  display: 'flex',
  flexDirection: 'column',
  gap: space.sm,
});

globalStyle(`${flowSteps} li`, {
  paddingLeft: space.xs,
});

const faq = style({
  margin: `${space.xl} 0 0`,
});

const faqItem = style({
  paddingBlock: space.lg,
  borderBottom: `1px solid ${vars.colorBorder}`,
  selectors: {
    '&:first-child': {
      paddingTop: 0,
    },
  },
});

globalStyle(`${faqItem} dt`, {
  fontWeight: 700,
  fontSize: '1.0625rem',
  marginBottom: space.sm,
});

globalStyle(`${faqItem} dd`, {
  margin: 0,
  color: vars.colorTextMuted,
});

const finalCtaSection = style({
  textAlign: 'center',
  paddingBlock: space.xxxl,
  background: `radial-gradient(ellipse 70% 50% at 50% 100%, rgba(61, 139, 253, 0.12), transparent 55%), ${vars.colorSurface}`,
  borderTop: `1px solid ${vars.colorBorder}`,
});

const finalCta = style({});

globalStyle(`${finalCta} h2`, {
  marginBottom: space.md,
});

const finalCtaText = style({
  margin: `0 auto ${space.xl}`,
  color: vars.colorTextMuted,
  maxWidth: '42ch',
});

const finalCtaActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space.md,
  justifyContent: 'center',
});

const siteFooter = style({
  paddingBlock: space.xl,
  borderTop: `1px solid ${vars.colorBorder}`,
});

const footerInner = style({
  display: 'flex',
  flexDirection: 'column',
  gap: space.md,
});

const footerBrand = style({
  margin: 0,
  fontWeight: 600,
  fontSize: '0.9375rem',
});

const footerLegal = style({
  margin: 0,
  fontSize: '0.8125rem',
  color: vars.colorTextMuted,
  maxWidth: '75ch',
});

export const appSt = {
  container,
  narrowContainer,
  skipLink,
  siteHeader,
  headerInner,
  logo,
  nav,
  navList,
  headerCta,
  hero,
  heroGrid,
  eyebrow,
  heroTitle,
  lead,
  heroActions,
  heroNote,
  heroPanel,
  heroCardLabel,
  heroCardText,
  section,
  surfaceSection,
  trustSection,
  sectionIntro,
  sectionCta,
  featureGrid,
  featureCard,
  trustGrid,
  trustItem,
  trustStat,
  trustStatValue,
  trustStatHint,
  flowSplit,
  flowBlock,
  flowBlockTitle,
  flowSteps,
  faq,
  faqItem,
  finalCtaSection,
  finalCta,
  finalCtaText,
  finalCtaActions,
  siteFooter,
  footerInner,
  footerBrand,
  footerLegal,
};
