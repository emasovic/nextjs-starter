import { Typography, type TypographyVariant } from "@/components/ui/typography";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Design System/Foundations",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <main className="page-gutter max-w-content mx-auto py-8">
        <Story />
      </main>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const swatches = [
  { name: "Forest", className: "bg-primary" },
  { name: "Warm ivory", className: "bg-background" },
  { name: "Ink", className: "bg-foreground" },
  { name: "Terracotta", className: "bg-brand-accent" },
  { name: "Sage", className: "bg-secondary" },
  { name: "Sand border", className: "bg-border" },
];

export const Palette: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
      {swatches.map(({ name, className }) => (
        <figure key={name}>
          <div className={`h-16 rounded-md border ${className}`} />
          <Typography component="figcaption" variant="label" className="mt-2">
            {name}
          </Typography>
        </figure>
      ))}
    </div>
  ),
};

const typeSamples: { name: string; variant: TypographyVariant }[] = [
  { name: "Display large", variant: "display" },
  { name: "Display medium", variant: "display-md" },
  { name: "Heading 1", variant: "h1" },
  { name: "Heading 2", variant: "h2" },
  { name: "Heading 3", variant: "h3" },
  { name: "Heading 4", variant: "h4" },
  { name: "Body large", variant: "lead" },
  { name: "Body medium", variant: "body" },
  { name: "Body small", variant: "small" },
  { name: "Label medium", variant: "label" },
  { name: "Label small", variant: "label-sm" },
  { name: "Caption", variant: "caption" },
];

export const TypeScale: Story = {
  render: () => (
    <dl className="max-w-reading divide-y">
      {typeSamples.map(({ name, variant }) => (
        <div
          key={name}
          className="grid gap-2 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline"
        >
          <Typography component="dt" variant="caption">
            {name}
          </Typography>
          <Typography component="dd" variant={variant} lang="sr-Latn">
            Čaša, ćilim, šuma, žar i đumbir
          </Typography>
        </div>
      ))}
    </dl>
  ),
};

const elevation = [
  { name: "Flat", className: "rounded-lg" },
  { name: "Raised control", className: "rounded-sm shadow-control" },
  { name: "Dropdown", className: "rounded-md shadow-dropdown" },
  { name: "Popover", className: "rounded-lg shadow-popover" },
  { name: "Dialog", className: "rounded-xl shadow-dialog" },
];

export const SpacingAndElevation: Story = {
  render: () => (
    <div className="grid gap-8">
      <ul className="flex flex-wrap items-end gap-4">
        {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128].map((size) => (
          <li key={size} className="grid gap-2">
            <div
              className="bg-secondary h-3 rounded-xs"
              style={{ width: size }}
            />
            <Typography variant="caption">{size}px</Typography>
          </li>
        ))}
      </ul>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {elevation.map(({ name, className }) => (
          <li key={name} className={`bg-card border p-4 ${className}`}>
            <Typography variant="label">{name}</Typography>
          </li>
        ))}
      </ul>
    </div>
  ),
};
