import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { pageJsonLd } from "@/lib/jsonld";

const description = "How this site is built and tested for accessibility, what has not been tested yet, and how to report a barrier.";

export const metadata: Metadata = {
  title: "Accessibility statement",
  description,
  alternates: { canonical: "/accessibility/" },
};

export default function AccessibilityPage() {
  return (
    <PageShell label="Accessibility" title="Accessibility statement" intro={description}>
      <h2>Our aim</h2>
      <p>
        The aim is to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. No conformance claim is made until a manual audit with assistive technology has been done and published.
      </p>

      <h2>How the site is built</h2>
      <ul>
        <li>Semantic HTML with landmarks, a heading for every section, and a skip link to the main content.</li>
        <li>Built to work with a keyboard, with a visible focus indicator on every control.</li>
        <li>Text colours chosen to meet a contrast ratio of at least 4.5:1.</li>
        <li>Animations respect the reduced-motion setting of your device, and content stays visible without JavaScript.</li>
        <li>Layouts work from narrow phone screens upward, and text can be zoomed.</li>
        <li>Status labels are written out as words, not shown by colour alone.</li>
      </ul>

      <h2>What has been tested</h2>
      <p>
        Each page was scanned with the axe-core automated checker in a desktop and a phone-sized browser window, checked for horizontal scrolling at 320 pixels wide, and the skip link was tested by keyboard. Automated tools find only some barriers, and a full keyboard walk-through by a person has not been recorded yet.
      </p>

      <h2>Not tested yet</h2>
      <ul>
        <li>Screen readers (NVDA, JAWS, VoiceOver, TalkBack) by people who use them daily.</li>
        <li>Voice control and switch access.</li>
        <li>French-language access, which is an open decision for the board.</li>
      </ul>

      <h2>Report a barrier</h2>
      <p>
        Use the{" "}
        <a href="https://github.com/ClearGla88/ClearGlass-Institute/issues/new?template=accessibility.yml">accessibility issue form</a>. Say which page, what got in the way, and which browser or assistive technology you use.
      </p>
      <JsonLd data={pageJsonLd("/accessibility/", "Accessibility statement", description)} />
    </PageShell>
  );
}
