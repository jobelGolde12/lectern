import { slideLayout, titleSize, type Deck, type Slide } from "@/lib/deck";

interface SlideViewProps {
  slide: Slide;
  index: number;
  deck: Deck;
  main?: boolean;
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="slide-points">
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  );
}

export function SlideView({ slide, index, deck, main = false }: SlideViewProps) {
  const layout = slideLayout(slide);
  const size = titleSize(slide.title || "");
  const isLast = index === deck.slides.length - 1;
  const brand = isLast ? <p className="slide-brandmark">Made with Lectern</p> : null;

  let body;
  if (/^image-/.test(layout) && slide.imageData) {
    body = (
      <>
        <div className="slide-copy">
          <p className="slide-kicker">{slide.kicker || ""}</p>
          <h2 className="slide-title">{slide.title}</h2>
          <Points items={slide.bullets} />
          {brand}
        </div>
        <figure className="slide-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slide.imageData.src} alt={slide.imageData.alt || ""} draggable={false} />
          <figcaption>Demo image · generated for Lectern</figcaption>
        </figure>
      </>
    );
  } else if (layout === "two-column") {
    const mid = Math.ceil(slide.bullets.length / 2);
    body = (
      <div className="slide-copy">
        <p className="slide-kicker">{slide.kicker || ""}</p>
        <h2 className="slide-title">{slide.title}</h2>
        <div className="slide-columns">
          <Points items={slide.bullets.slice(0, mid)} />
          <Points items={slide.bullets.slice(mid)} />
        </div>
        {brand}
      </div>
    );
  } else {
    body = (
      <div className="slide-copy">
        <p className="slide-kicker">{slide.kicker || ""}</p>
        <h2 className="slide-title">{slide.title}</h2>
        <Points items={slide.bullets} />
        {brand}
      </div>
    );
  }

  return (
    <article
      className={`slide theme-${deck.theme} layout-${layout}`}
      data-title-size={size}
      id={main ? "demo-slide" : undefined}
    >
      {body}
    </article>
  );
}
