import { SiteShell } from "@/components/SiteShell";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Lectern",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: "An outline-first presentation maker that turns an idea into an editable PowerPoint and PDF deck.",
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro, billed monthly", price: "5", priceCurrency: "USD" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Is Lectern live yet?", acceptedAnswer: { "@type": "Answer", text: "Not yet. Lectern is at the plan stage, and this page is a working preview. You can edit the sample deck, download a real editable PowerPoint file and print it to PDF. Accounts, billing and cloud saving are not built here." } },
        { "@type": "Question", name: "Will my PowerPoint file stay editable?", acceptedAnswer: { "@type": "Answer", text: "That is the design goal. Text, shapes, tables and charts map to native PowerPoint objects, and speaker notes carry across. Every layout is built for PPTX first, so the file keeps the same geometry as your preview." } },
        { "@type": "Question", name: "What stops Lectern from inventing sources?", acceptedAnswer: { "@type": "Answer", text: "A citation appears only if you supplied the source or a retrieval step fetched it. Otherwise the claim is marked needs source. Lectern does not make up references to look complete." } },
        { "@type": "Question", name: "How is this different from other AI deck tools?", acceptedAnswer: { "@type": "Answer", text: "Four choices set it apart: you approve the outline before slides are written, the export is designed for PowerPoint first, sources stay honest, and the editor is built to work on a mid-range phone and a slow connection." } },
        { "@type": "Question", name: "Does it work on a phone?", acceptedAnswer: { "@type": "Answer", text: "Yes. The plan switches the editor to a vertical slide list on small screens, with touch-friendly controls. The preview on this page also works on a phone." } },
        { "@type": "Question", name: "Is my content used to train models?", acceptedAnswer: { "@type": "Answer", text: "No. You own your content, apart from third-party image licences, and Lectern does not train models on it. Data export and deletion are planned as self-serve actions." } },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteShell />
    </>
  );
}
