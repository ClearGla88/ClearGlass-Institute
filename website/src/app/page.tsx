import { JsonLd } from "@/components/JsonLd";
import { Audiences } from "@/components/sections/Audiences";
import { Focus } from "@/components/sections/Focus";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Knowledge } from "@/components/sections/Knowledge";
import { Leadership } from "@/components/sections/Leadership";
import { Mission } from "@/components/sections/Mission";
import { Programs } from "@/components/sections/Programs";
import { Support } from "@/components/sections/Support";
import { Updates } from "@/components/sections/Updates";
import { pageJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <Focus />
      <Programs />
      <Knowledge />
      <Impact />
      <Audiences />
      <Leadership />
      <Support />
      <Updates />
      <JsonLd
        data={pageJsonLd(
          "/",
          "ClearGlass Institute",
          "A proposed Ontario not-for-profit for public education in AI literacy, cybersecurity resilience and digital safety.",
        )}
      />
    </>
  );
}
