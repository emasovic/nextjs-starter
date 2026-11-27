import englishMessages from "@/messages/en.json";
import { renderWithProviders } from "@/tests/render-with-providers";
import { screen } from "@testing-library/react";
import type { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { Translated } from "./translated";

type HomeTranslator = ReturnType<typeof useTranslations<"home">>;

const richMessage =
  "Hi <emphasis><underline>{name}</underline></emphasis>! {count, plural, =0 {No experiences} one {# experience} other {# experiences}}. {pronoun, select, she {She} he {He} other {They}} joined.<break></break>";

const richMessages = {
  ...englishMessages,
  home: { ...englishMessages.home, title: richMessage },
};

describe("Translated", () => {
  it("renders a plain translation using the requested semantic element and variant", () => {
    renderWithProviders(
      <Translated
        namespace="home"
        variant="display"
        className="tracking-normal"
        renderTranslation={(t: HomeTranslator) => t("title")}
      />,
      { locale: "en" },
    );

    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Find something worth experiencing.",
    });

    expect(heading).toHaveClass(
      "type-display-lg",
      "font-heading",
      "tracking-normal",
    );
  });

  it("uses the active locale", () => {
    renderWithProviders(
      <Translated
        namespace="home"
        variant="h1"
        renderTranslation={(t) => t("title")}
      />,
      { locale: "sr-latn" },
    );

    expect(
      screen.getByRole("heading", {
        name: "Pronađi nešto vredno doživljaja.",
      }),
    ).toBeInTheDocument();
  });

  it.each([
    { count: 0, pronoun: "she", expected: "No experiences. She joined." },
    { count: 1, pronoun: "he", expected: "1 experience. He joined." },
    { count: 2, pronoun: "other", expected: "2 experiences. They joined." },
  ])(
    "renders ICU interpolation, plural and select branches for count=$count",
    ({ count, pronoun, expected }) => {
      const { container } = renderWithProviders(
        <Translated
          namespace="home"
          variant="body"
          renderTranslation={(t) =>
            t.rich("title", {
              name: "Mila",
              count,
              pronoun,
              emphasis: (chunks: ReactNode) => <strong>{chunks}</strong>,
              underline: (chunks: ReactNode) => <u>{chunks}</u>,
              break: () => <br />,
            } as never)
          }
        />,
        { locale: "en", messages: richMessages },
      );

      const name = container.querySelector("strong > u");
      expect(name).toHaveTextContent("Mila");
      expect(container).toHaveTextContent(expected);
      expect(container.querySelector("br")).toBeInTheDocument();
    },
  );

  it("supports optional messages through the namespace translator", () => {
    const homeWithoutTitle = Object.fromEntries(
      Object.entries(englishMessages.home).filter(([key]) => key !== "title"),
    );
    const messagesWithoutTitle = {
      ...englishMessages,
      home: homeWithoutTitle,
    };

    renderWithProviders(
      <Translated
        namespace="home"
        renderTranslation={(t: HomeTranslator) =>
          t.has("title") ? t("title") : "Fallback message"
        }
      />,
      { locale: "en", messages: messagesWithoutTitle },
    );

    expect(screen.getByText("Fallback message")).toBeInTheDocument();
  });

  it("renders arrays composed from multiple translated messages", () => {
    renderWithProviders(
      <Translated
        namespace="home"
        component="div"
        renderTranslation={(t: HomeTranslator) =>
          (["title", "description"] as const).map((key) => (
            <p key={key}>{t(key)}</p>
          ))
        }
      />,
      { locale: "en" },
    );

    expect(
      screen.getAllByText("Find something worth experiencing."),
    ).toHaveLength(1);
    expect(
      screen.getAllByText(
        "Discover experiences, meet people, and make real memories.",
      ),
    ).toHaveLength(1);
  });

  it("allows raw translation lookup when the caller explicitly requests it", () => {
    renderWithProviders(
      <Translated namespace="home" renderTranslation={(t) => t.raw("title")} />,
      { locale: "en" },
    );

    expect(
      screen.getByText("Find something worth experiencing."),
    ).toBeInTheDocument();
  });

  it("renders markup translations as escaped React text", () => {
    const markupMessages = {
      ...englishMessages,
      home: {
        ...englishMessages.home,
        title: "Hello <bold>{name}</bold>",
      },
    };

    renderWithProviders(
      <Translated
        namespace="home"
        renderTranslation={(t: HomeTranslator) =>
          t.markup("title", {
            name: "Mila",
            bold: (chunks: string) => `<b>${chunks}</b>`,
          } as never)
        }
      />,
      { locale: "en", messages: markupMessages },
    );

    expect(screen.getByText("Hello <b>Mila</b>")).toBeInTheDocument();
  });
});
