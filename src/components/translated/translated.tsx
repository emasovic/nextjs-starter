import { Typography } from "@/components/ui/typography";
import {
  useTranslations,
  type Messages,
  type NamespaceKeys,
  type NestedKeyOf,
} from "next-intl";
import {
  createElement,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";

type TranslationNamespace = NamespaceKeys<Messages, NestedKeyOf<Messages>>;
type Translator<TNamespace extends TranslationNamespace> = ReturnType<
  typeof useTranslations<TNamespace>
>;

export type TranslatedProps<
  TNamespace extends TranslationNamespace,
  TElement extends ElementType = "p",
> = {
  component?: TElement;
  className?: string;
  variant?: string;
  namespace: TNamespace;
  renderTranslation: (t: Translator<TNamespace>) => ReactNode;
} & Partial<
  Omit<ComponentPropsWithoutRef<TElement>, "children" | "className" | "variant">
>;

export function Translated<
  TNamespace extends TranslationNamespace,
  TElement extends ElementType = "p",
>({
  namespace,
  renderTranslation,
  component,
  ...componentProps
}: TranslatedProps<TNamespace, TElement>) {
  const t = useTranslations(namespace);
  const translatedContent = renderTranslation(t);
  const Component = component ?? Typography;

  return createElement(
    Component,
    {
      ...componentProps,
    } as ComponentPropsWithoutRef<TElement>,
    translatedContent,
  );
}
