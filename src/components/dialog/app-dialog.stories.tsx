import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AppDialog } from "./app-dialog";

const meta = {
  title: "Design System/Dialog",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <AppDialog
      trigger={<Button>Open dialog</Button>}
      title="Dialog"
      description="Use Tab to move between controls and Escape to close."
      footer={
        <DialogClose render={<Button variant="outline" />}>Done</DialogClose>
      }
    >
      <Field>
        <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
        <Input id="dialog-name" />
      </Field>
    </AppDialog>
  ),
};

export const TallContent: Story = {
  render: () => (
    <AppDialog
      trigger={<Button>Open tall dialog</Button>}
      title="Tall dialog"
      description="Resize the canvas to see how the dialog scrolls."
      footer={<DialogClose render={<Button />}>Done</DialogClose>}
    >
      <div className="grid gap-5 py-2">
        {[
          "First name",
          "Last name",
          "Email",
          "Phone",
          "Address",
          "City",
          "Postal code",
        ].map((label, index) => (
          <Field key={label}>
            <FieldLabel htmlFor={`dialog-field-${index}`}>{label}</FieldLabel>
            <Input id={`dialog-field-${index}`} />
          </Field>
        ))}
        <Typography variant="small">End of the dialog content</Typography>
      </div>
    </AppDialog>
  ),
};
