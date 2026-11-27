import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SensitiveInput } from "@/components/ui/sensitive-input";
import { Textarea } from "@/components/ui/textarea";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field, FieldError, FieldLabel } from "./index";

const meta = {
  title: "Design System/Fields",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => (
    <div className="max-w-form grid gap-5">
      <Field>
        <FieldLabel htmlFor="story-name">Name</FieldLabel>
        <Input id="story-name" placeholder="Enter your name" />
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="story-email">Email address</FieldLabel>
        <Input
          id="story-email"
          type="email"
          defaultValue="name@"
          aria-invalid="true"
          aria-describedby="story-email-error"
        />
        <FieldError id="story-email-error">
          Enter a complete email address.
        </FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="story-password">Password</FieldLabel>
        <SensitiveInput id="story-password" defaultValue="Example password" />
      </Field>
      <Field>
        <FieldLabel htmlFor="story-language">Language</FieldLabel>
        <Select>
          <SelectTrigger id="story-language" className="w-full">
            <SelectValue placeholder="Choose a language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="sr-Latn">Srpski</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="story-notes">Notes</FieldLabel>
        <Textarea id="story-notes" disabled defaultValue="Read-only example" />
      </Field>
    </div>
  ),
};
