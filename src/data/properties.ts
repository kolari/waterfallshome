// Property content. Photos currently load from Hospitable's image CDN.
// To self-host, drop files in public/photos/ and swap the URLs.

const img = (property: string, id: string) =>
  `https://assets.hospitable.com/property_images/${property}/${id}.jpg`;

// Generic "book" buttons send guests to our own stays page first, so they never land on
// the Hospitable homepage hero. Property buttons go straight to each property's booking page.
export const BOOKING_HOME = '/stays/';

export type Property = {
  slug: string;
  name: string;
  short: string;
  sleeps: number;
  bedrooms: number | null;
  baths: number;
  milesToGate: number;
  bookingUrl: string;
  hero: string;
  heroAlt: string;
  summary: string;
  body: string[];
  highlights: string[];
  goodToKnow: string[];
  gallery: { src: string; alt: string }[];
};

export const properties: Property[] = [
  {
    slug: 'waterfall-house',
    name: 'The Waterfall House',
    short: 'Two bedrooms on a deck over Nelder Creek falls',
    sleeps: 6,
    bedrooms: 2,
    baths: 2,
    milesToGate: 13,
    bookingUrl:
      'https://book.waterfallshome.com/property/yosemite-waterfalls-view-from-deck-modern-decor',
    hero: img('18903', 'QGJk4EqRjg7tUdeOLcBonqBq4jw9TzhcFnUKQpWL'),
    heroAlt: 'Nelder Creek waterfall pouring over granite boulders behind the house',
    summary:
      'Walk out of the living room and the waterfall is right there. The deck hangs over a rocky cliff above Nelder Creek, and you hear the water from every room.',
    body: [
      'The main floor of the house is yours: two bedrooms, two baths, a gas fireplace, a full kitchen and a living room that opens onto the deck. Everything sits on one level, so there are no stairs inside.',
      'The deck is the heart of the place. Eat breakfast over the falls, work from it in the afternoon, and turn the lights off at night to see how dark the Sierra sky gets.',
      'Yosemite’s south gate is about 30 minutes up Highway 41. The valley floor is about an hour with no traffic. Leave before 7 on busy days and you’ll beat the tour buses.',
    ],
    highlights: [
      'Private deck over the waterfall',
      'Two bedrooms, two baths, single level',
      'Gas fireplace and split AC/heat in each room',
      'Full kitchen and gas grill',
      '100 Mbps cable internet and a real desk',
      'Solar with a Tesla Powerwall for outages',
      'Crib, board games and kids’ books',
    ],
    goodToKnow: [
      'The downstairs studio (the Rock Room) has its own entrance and is sometimes rented separately.',
      'Stay off the rocks and out of the creek. The current is stronger than it looks.',
      'Four exterior cameras cover the stairs, driveway, back of the house and deck. None inside.',
      'The path to the house is tricky after dark. Read the arrival notes before you drive up.',
    ],
    gallery: [
      { src: img('18903', '2UkLAUApbwN5WOInhzac4u3iyQUzjJs7pThar23k'), alt: 'Deck with outdoor seating under oaks' },
      { src: img('18903', 'm30pIwugPFhsV3ts3UXmDcPHjbnAYThnok4519gF'), alt: 'Living room with fireplace and timber ceiling' },
      { src: img('18903', '3ZEcn4JHdAHhgVbZGn5TalrpeEWuY8j9xStXnnjo'), alt: 'Open living and dining room' },
      { src: '/photos/waterfall-house-coffee-deck.jpg', alt: 'Coffee mug on the deck rail with the waterfall and boulders behind' },
      { src: img('18903', 'AlN4PneiOhFkUDW9LdA3nfHm0IIK8Pkar3NIIs6e'), alt: 'Interior view of the house' },
      { src: img('18903', 'mrnlZWZKSAj4z02iHoRQivpE8QfnYRdxfZjYao84'), alt: 'Interior view of the house' },
    ],
  },
  {
    slug: 'rock-room',
    name: 'The Rock Room',
    short: 'A room built around a granite boulder, with the falls outside the window',
    sleeps: 2,
    bedrooms: null,
    baths: 1,
    milesToGate: 15,
    bookingUrl:
      'https://book.waterfallshome.com/property/rock-room-at-waterfallshome-near-yosemite',
    hero: '/photos/rock-room-deck-waterfall.jpg',
    heroAlt: 'Deck under string lights at dusk, with the waterfall pouring between granite boulders',
    summary:
      'The house was built into the rocks, and this room wraps around a natural granite boulder. You fall asleep to the creek and wake up looking at the waterfall.',
    body: [
      'The Rock Room is a private studio with its own entrance and its own bath, tucked under the Waterfall House. It feels like a treehouse that someone made comfortable.',
      'It is simple on purpose. There is a bed, a coffee maker, a microwave and a fridge. There is no kitchen. Grab dinner in Oakhurst, ten minutes down the hill.',
      'Light sleepers, take note: you are in the forest, next to moving water, inside a house built on rock. You will hear nature all night. That’s the point.',
    ],
    highlights: [
      'Built around a natural granite boulder',
      'Waterfall view from the window',
      'Private entrance and private bath',
      'Coffee maker, microwave and fridge',
      '100 Mbps cable internet',
    ],
    goodToKnow: [
      'No kitchen or cooking utensils.',
      'Other guests may stay upstairs in the Waterfall House. You won’t share any space.',
      'Two exterior cameras cover the entry door and the stairway to the driveway. None inside.',
      'Stay off the rocks and out of the creek.',
    ],
    gallery: [
      { src: img('18905', 'pQHomoyec3CvfAacOcANIz3XQAyx7lAiHYxhqVmR'), alt: 'Deck and stairs among oaks and boulders' },
      { src: img('18905', 'LIu3CVP3huuhcAhrvqYbOMABzO3x4AJKja9RA1wj'), alt: 'The waterfall seen from the deck' },
      { src: img('18905', 'D1vZgZTd8BCxzAhHG4yZkqrr7BJvSe45Znu8bGy4'), alt: 'Bright modern room interior' },
      { src: img('18905', 'hLZCJhHqXTPzcDAlwfogafZwgJz7paWQKGZ5YpRL'), alt: 'The house set into the rocks above the creek' },
      { src: img('18905', 'z5oIbCcdqd7STj6aEPmeH4pQQJrveqxdMnU3sv0u'), alt: 'Room interior' },
      { src: img('18905', 'uoYAMc8ZW6mqN8w42hkN03EtWZIe6MGXKE3xFBXF'), alt: 'Room interior' },
    ],
  },
  {
    slug: 'artists-retreat',
    name: 'The Artist’s Retreat',
    short: 'Three bedrooms, sunset views and furniture we made ourselves',
    sleeps: 8,
    bedrooms: 3,
    baths: 3,
    milesToGate: 15,
    bookingUrl:
      'https://book.waterfallshome.com/property/artists-getaway-near-yosemite-with-views',
    hero: img('530506', 'ZWwvrT0UPqBButYSlG7eFkPAiC7d3vOPB2Nzdl9J'),
    heroAlt: 'Back deck at sunset looking over the Sierra foothills',
    summary:
      'A whole house in the foothills with a long view to the west. The sun sets over the ridgelines, then the stars come out over a sky with no city glow.',
    body: [
      'We made much of the furniture and art in this house ourselves. Sit by the stone fireplace, or gather at the live-edge dining table in front of a wall of windows.',
      'It works for families and groups. Three bedrooms and three baths, extra beds for kids, a washer and dryer, and an all-white kitchen with everything you need to cook for eight.',
      'Two bathrooms are built for easier access. One has a walk-in seated shower. The other has a walk-in tub.',
    ],
    highlights: [
      'Panoramic sunset views from the back deck',
      'Three bedrooms, three baths, sleeps 8',
      'Stone fireplace and live-edge dining table',
      'Furniture and art made by the hosts',
      'Walk-in shower and walk-in tub',
      'Full kitchen, washer and dryer',
    ],
    goodToKnow: [
      'You have the entire home and the back deck to yourselves.',
      'Rural internet works for streaming and calls, with the occasional dip.',
      'Six exterior cameras cover the doors, driveway, carport and deck. None inside.',
      'No car? YARTS buses run from the area into Yosemite.',
    ],
    gallery: [
      { src: img('530506', 'BFCFxKnmJU5hCAwtPWI7HlBYGRbKTt7mBuu3BtAX'), alt: 'Live-edge dining table in front of a wall of windows' },
      { src: img('530506', 'TVHT4xf81MqtoPZdGVBVDpSL2ns0RuoKFFzaVRKV'), alt: 'The house lit up at dusk' },
      { src: img('530506', 'wSJKiE5m1TWO4IN6CuyIRGdVpxidtnmHTIYKbvrJ'), alt: 'All-white kitchen' },
      { src: img('530506', 'GjIAM8coBT7Db8YY18GgmRhmemMssFt9zpdmXoGx'), alt: 'Interior of the house' },
      { src: img('530506', '1wK1EG1q66BZjywSO7QsIU6xjNz0h5J06bI02WTY'), alt: 'Interior of the house' },
      { src: img('530506', 'SzB3naSt8MKvi0LsvrugG9t9z576Q7jA6SD6GOZf'), alt: 'Interior of the house' },
    ],
  },
];
