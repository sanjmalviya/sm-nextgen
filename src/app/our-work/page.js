import OurWorkClient from "./OurWorkClient";

export const metadata = {
  title: "Our Work | SM NextGen Case Studies & Concept Projects",
  description:
    "Explore selected client work (Apna Loanwala, TBH Events) and clearly labelled concept architecture (CK Homestay) demonstrating SM NextGen's connected growth methodology.",
  alternates: {
    canonical: "https://www.smnextgen.com/our-work",
  },
};

export default function OurWorkPage() {
  return <OurWorkClient />;
}
