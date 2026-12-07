import OurWorkClient from "../our-work/OurWorkClient";

export const metadata = {
  title: "Our Work & Case Studies | SM NextGen",
  description:
    "Explore selected client work (Apna Loanwala, TBH Events) and clearly labelled concept projects by SM NextGen.",
  alternates: {
    canonical: "https://www.smnextgen.com/our-work",
  },
};

export default function CaseStudiesPage() {
  return <OurWorkClient />;
}
