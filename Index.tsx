/** @import must precede all other statements */
@import url("https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=EB+Garamond:wght@400;500;600;700;800&family=Crimson+Text:wght@400;600&display=swap");

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  /**
   * Tailwind CSS theme
   * tailwind.config.ts expects the following color variables to be expressed as HSL values.
   * A different format will require also updating the theme in tailwind.config.ts.
  */
  :root {
    --background: 40 20% 96%;
    --foreground: 0 0% 15%;

    --card: 40 20% 97%;
    --card-foreground: 0 0% 15%;

    --popover: 40 20% 97%;
    --popover-foreground: 0 0% 15%;

    --primary: 110 30% 28%;
    --primary-foreground: 40 20% 96%;

    --secondary: 30 60% 48%;
    --secondary-foreground: 0 0% 15%;

    --muted: 40 15% 82%;
    --muted-foreground: 0 0% 40%;

    --accent: 30 60% 48%;
    --accent-foreground: 40 20% 96%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;

    --border: 40 15% 88%;
    --input: 40 15% 92%;
    --ring: 110 30% 28%;

    --green-forest: 110 30% 28%;
    --gold-accent: 30 60% 48%;

    --radius: 0.25rem;

    --sidebar-background: 0 0% 98%;

    --sidebar-foreground: 240 5.3% 26.1%;

    --sidebar-primary: 240 5.9% 10%;

    --sidebar-primary-foreground: 0 0% 98%;

    --sidebar-accent: 240 4.8% 95.9%;

    --sidebar-accent-foreground: 240 5.9% 10%;

    --sidebar-border: 220 13% 91%;

    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
  }

  :where(p, span, li, h1, h2, h3, h4, h5, h6, a, button, label, td, th) {
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  pre,
  code {
    overflow-x: auto;
    white-space: pre;
  }

  /* Magazine Editorial Styles */
  .drop-cap::first-letter {
    font-size: 3em;
    float: left;
    line-height: 2.5rem;
    padding-right: 0.5rem;
    font-family: "EB Garamond", serif;
    font-weight: 700;
    color: hsl(var(--primary));
  }

  .small-caps {
    font-variant: small-caps;
    letter-spacing: 0.05em;
    font-weight: 600;
  }

  .pull-quote {
    position: relative;
    padding: 2rem 2rem 2rem 3rem;
    margin: 2rem 0;
    border-left: 3px solid hsl(var(--primary));
    font-style: italic;
    font-size: 1.25rem;
    line-height: 1.8;
  }

  .pull-quote::before {
    content: '"';
    position: absolute;
    left: 0;
    top: -0.5rem;
    font-size: 4rem;
    color: hsl(var(--primary));
    opacity: 0.2;
    font-family: "EB Garamond", serif;
    font-weight: 700;
  }

  .section-divider {
    @apply my-16 border-t border-foreground;
  }

  .magazine-number {
    font-family: "EB Garamond", serif;
    font-size: 6rem;
    font-weight: 700;
    color: hsl(var(--primary));
    opacity: 0.15;
    line-height: 1;
  }

  a.editorial-link {
    position: relative;
    text-decoration: none;
    color: hsl(var(--primary));
    font-weight: 600;
  }

  a.editorial-link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: hsl(var(--primary));
    transition: width 0.3s ease;
  }

  a.editorial-link:hover::after {
    width: 100%;
  }
}
