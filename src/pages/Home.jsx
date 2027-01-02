import { Fragment } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Process from "../components/Process";
import Pricing from "../components/Pricing";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import { colors } from "../theme";

const SECTIONS = [About, Services, Testimonials, Process, Pricing, Faq, Contact];

export default function Home() {
  return (
    <>
      <Hero />
      {SECTIONS.map((Section, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <hr
              style={{
                border: "none",
                borderTop: `1px solid ${colors.border}`,
                maxWidth: "1000px",
                margin: "0 auto",
              }}
            />
          )}
          <Section />
        </Fragment>
      ))}
    </>
  );
}
