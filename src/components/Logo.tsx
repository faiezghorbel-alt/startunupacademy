import logoLight from "@/assets/logo/startunup-light.webp";
import logoDark from "@/assets/logo/startunup-dark.webp";
import { cn } from "@/lib/utils";

/**
 * Single entry point for the brand logo. The version follows the theme by itself (the `dark`
 * class on <html>), with no script: both images are in the page and CSS shows the right one.
 * light = navy lettering for light surfaces, dark = white lettering for dark surfaces.
 */
const SOURCES: { light: string; dark: string } = {
  light: logoLight,
  dark: logoDark,
};

type LogoProps = {
  className?: string;
  alt?: string;
  /** Force one version on a surface that does not follow the theme (e.g. an always-dark banner). */
  variant?: "auto" | "light" | "dark";
};

const Logo = ({ className, alt = "StarTunUp Academy", variant = "auto" }: LogoProps) => {
  const base = cn("w-auto", className);
  if (variant !== "auto") {
    return <img src={variant === "dark" ? SOURCES.dark : SOURCES.light} alt={alt} width={750} height={220} className={base} />;
  }
  return (
    <>
      <img src={SOURCES.light} alt={alt} width={750} height={220} className={cn(base, "dark:hidden")} />
      <img src={SOURCES.dark} alt={alt} width={750} height={220} className={cn(base, "hidden dark:block")} />
    </>
  );
};

export default Logo;
