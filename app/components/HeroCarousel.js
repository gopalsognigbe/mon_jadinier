"use client";

const imageUrl = (id) =>
  `https://images.unsplash.com/photo-${id}?w=480&h=640&fit=crop&auto=format&q=80`;

const ROW_ONE = [
  {
    src: imageUrl("1580600301354-0ce8faef576c"),
    alt: "Allée de briques entre des plantes vertes",
  },
  {
    src: imageUrl("1598368457390-95a84ecb87c4"),
    alt: "Fleurs violettes au bord d'une rivière",
  },
  {
    src: imageUrl("1597201278257-3687be27d954"),
    alt: "Jardin de fleurs rouges et blanches",
  },
  {
    src: imageUrl("1716635145459-6ca9accc0da0"),
    alt: "Chemin de briques dans un parc verdoyant",
  },
  {
    src: imageUrl("1719403409530-69f942dbe29f"),
    alt: "Jardin rempli de fleurs colorées",
  },
  {
    src: imageUrl("1560352693-acdce87ce264"),
    alt: "Bougainvilliers roses et violets en fleurs",
  },
  {
    src: imageUrl("1612387290123-34af734b5f61"),
    alt: "Allée entre de grands arbres verts",
  },
  {
    src: imageUrl("1625687101893-23a92791ea25"),
    alt: "Plantes vertes luxuriantes en plein soleil",
  },
];

const ROW_TWO = [
  {
    src: imageUrl("1713383658268-6b9bd03beb19"),
    alt: "Chemin à travers un parc verdoyant",
  },
  {
    src: imageUrl("1416879595882-3373a0480b5b"),
    alt: "Jardin fleuri en pleine floraison",
  },
  {
    src: imageUrl("1585320806297-9794b3e4eeae"),
    alt: "Potager avec légumes frais",
  },
  {
    src: imageUrl("1592419044706-39796d40f98c"),
    alt: "Herbes aromatiques du jardin",
  },
  {
    src: imageUrl("1626828804065-652534dfe7d8"),
    alt: "Fleurs rouges en gros plan",
  },
  {
    src: imageUrl("1711890007534-4b5d29109cfe"),
    alt: "Parc avec arbres et sentier naturel",
  },
  {
    src: imageUrl("1558618666-fcd25c85cd64"),
    alt: "Mains qui plantent une jeune pousse",
  },
  {
    src: imageUrl("1598531950928-1770d9e9b91f"),
    alt: "Champ vert sous un ciel bleu",
  },
];

function CarouselRow({ images, reverse = false }) {
  const items = [...images, ...images];

  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-4 px-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {items.map((image, index) => (
          <div
            key={`${image.src}-${index}`}
            className="h-52 w-40 shrink-0 overflow-hidden rounded-2xl md:h-64 md:w-52"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroCarousel() {
  return (
    <div className="flex flex-col gap-4 pb-10">
      <CarouselRow images={ROW_ONE} />
      <CarouselRow images={ROW_TWO} reverse />
    </div>
  );
}
