export type Film = {
  id: string;
  title: string;
  kicker: string;
  line: string;
  tags: string;
  src: string;
  poster: string;
};

export const films: Film[] = [
  {
    id: "places",
    title: "Places",
    kicker: "",
    line: "",
    tags: "Reel · Place",
    src: "/films/places.mp4?v=coast",
    poster: "/films/places.jpg?v=coast",
  },
  {
    id: "businesses",
    title: "Businesses",
    kicker: "",
    line: "The sign, the fire, and tea by the window.",
    tags: "Stills · Business",
    src: "/films/businesses.mp4?v=inn",
    poster: "/films/businesses.jpg?v=inn",
  },
  {
    id: "events",
    title: "Events",
    kicker: "The gathering",
    line: "The hour before guests arrive. Lights, tables, and a film people will send on.",
    tags: "Event · Social",
    src: "/films/events.mp4",
    poster: "/films/events.jpg",
  },
];

export const offers = [
  {
    title: "Reels",
    body: "Short films made to be posted, not stored.",
    poster: "/tiles/reels.jpg?v=4",
  },
  {
    title: "Management",
    body: "Calendar, captions, and replies after the shoot day.",
    poster: "/tiles/management.jpg?v=2",
  },
  {
    title: "Direction",
    body: "What to say, and what the feed should stop doing.",
    poster: "/tiles/direction.jpg?v=8",
  },
] as const;

export const features = [
  { n: "01", title: "Shoot day", body: "Placeholder. A morning on site, filmed for the feed." },
  { n: "02", title: "Cut & caption", body: "Placeholder. The edit, the line, and the post that goes with it." },
  { n: "03", title: "Monthly plan", body: "Placeholder. What goes out, and what stays off the grid." },
] as const;

export const projects = [
  {
    id: "blue-ball",
    name: "The Blue Ball Inn",
    tags: "Reel · Inn",
    src: "/films/project-inn.mp4?v=1",
    poster: "/films/project-inn.jpg?v=1",
  },
  {
    id: "boringdon",
    name: "Boringdon",
    tags: "Reel · Hotel",
    src: "/films/project-boringdon.mp4?v=1",
    poster: "/films/project-boringdon.jpg?v=1",
  },
  {
    id: "salon",
    name: "Love is in the hair",
    tags: "Reel · Salon",
    src: "/films/project-salon.mp4?v=1",
    poster: "/films/project-salon.jpg?v=1",
  },
  {
    id: "lost-kitchen",
    name: "The Lost Kitchen",
    tags: "Reel · Restaurant",
    src: "/films/project-lost-kitchen.mp4?v=1",
    poster: "/films/project-lost-kitchen.jpg?v=1",
  },
  {
    id: "ebrington",
    name: "Ebrington Arms",
    tags: "Reel · Pub",
    src: "/films/project-ebrington.mp4?v=1",
    poster: "/films/project-ebrington.jpg?v=1",
  },
] as const;

export const stories = [
  {
    quote: "They filmed the room the way regulars already see it. We stopped rewriting the caption.",
    name: "Mara Ellison",
    role: "Harbour Room",
  },
  {
    quote: "The monthly posts started to sound like us. I didn't have to explain the place again.",
    name: "Tom Beddoe",
    role: "Kiln & Co.",
  },
  {
    quote: "The evening was covered without a crew standing in the doorway. Guests just sent the film on.",
    name: "Helen Crowe",
    role: "Orchard Supper",
  },
] as const;

export const reels = [
  {
    id: "places",
    title: "Putsborough",
    tags: "Place",
    line: "The beach on a clear day.",
    src: "/films/places.mp4?v=coast",
    poster: "/films/places.jpg?v=coast",
  },
  {
    id: "inn",
    title: "The Blue Ball Inn",
    tags: "Business",
    line: "The sign, the fire, and tea by the window.",
    src: "/films/businesses.mp4?v=inn",
    poster: "/films/businesses.jpg?v=inn",
  },
  {
    id: "boringdon",
    title: "Boringdon",
    tags: "Hotel",
    line: "A reel for the grounds and the room.",
    src: "/films/project-boringdon.mp4?v=1",
    poster: "/films/project-boringdon.jpg?v=1",
  },
  {
    id: "salon",
    title: "Love is in the hair",
    tags: "Salon",
    line: "The chair, the cut, the colour.",
    src: "/films/project-salon.mp4?v=1",
    poster: "/films/project-salon.jpg?v=1",
  },
  {
    id: "lost-kitchen",
    title: "The Lost Kitchen",
    tags: "Restaurant",
    line: "The garden, the table, and the room.",
    src: "/films/project-lost-kitchen.mp4?v=1",
    poster: "/films/project-lost-kitchen.jpg?v=1",
  },
  {
    id: "ebrington",
    title: "Ebrington Arms",
    tags: "Pub",
    line: "The sign, the table, and the fire.",
    src: "/films/project-ebrington.mp4?v=1",
    poster: "/films/project-ebrington.jpg?v=1",
  },
] as const;

export const INSTAGRAM = "https://www.instagram.com/media.studio_uk/";
export const HANDLE = "@media.studio_uk";
