export type Story = {
  slug: string;
  title: string;
  subtitle: string;
  genre: string;
  minutes: number;
  date: string;
  excerpt: string;
  body: string[];
  cover: string;
  featured?: boolean;
};

export const stories: Story[] = [
  {
    slug: "last-letter",
    title: "The Last Letter",
    subtitle: "A story of what remains.",
    genre: "Drama",
    minutes: 2,
    date: "Nov 18, 2026",
    excerpt: "Some letters never die.",
    body: [
      "It was never meant to be found.",
      "The letter, tucked between the pages of a forgotten book, had waited for years. Perhaps decades. Its words were a secret no one remembered leaving behind.",
      "The paper had softened at the folds. A small, dark seal held the envelope closed, though the wax had cracked along one edge.",
      "Outside, rain moved slowly down the library windows. Inside, the clock continued its patient argument with time.",
      "She turned the envelope over. Her name was written on the front in a hand she knew better than her own.",
      "Some letters never die. They only wait for the right reader.",
    ],
    cover: "cover-letter",
    featured: true,
  },
  {
    slug: "clockmakers-daughter",
    title: "The Clockmaker's Daughter",
    subtitle: "A lullaby in gears and time.",
    genre: "Fantasy",
    minutes: 4,
    date: "Nov 12, 2026",
    excerpt: "Every clock in the shop kept a different kind of time.",
    body: [
      "Every clock in the shop kept a different kind of time.",
      "The smallest counted the seconds between apologies. The tallest measured the distance between two people who had almost met. In the corner, beneath a veil of dust, a silver clock counted the days until a promise could be kept.",
      "Mara knew them all by sound. She had grown up among their ticking, learning that time was less a river than a room full of doors.",
      "Her father had built the clocks. She had learned to listen.",
    ],
    cover: "cover-clock",
    featured: true,
  },
  {
    slug: "velvet-confessions",
    title: "Velvet Confessions",
    subtitle: "Some secrets never fade.",
    genre: "Romance",
    minutes: 3,
    date: "Nov 04, 2026",
    excerpt: "The rose was pressed between two pages, still impossibly red.",
    body: [
      "The rose was pressed between two pages, still impossibly red.",
      "It had been left there on a Thursday, though the year had become uncertain. A note accompanied it, folded twice and written in a hand that leaned toward the margins.",
      "She read the words once. Then again, more slowly.",
      "There are confessions that arrive too late, and others that have been waiting for us to become brave.",
    ],
    cover: "cover-rose",
    featured: true,
  },
  {
    slug: "midnight-library",
    title: "The Midnight Library",
    subtitle: "Step inside, if you dare.",
    genre: "Mystery",
    minutes: 5,
    date: "Oct 29, 2026",
    excerpt: "At midnight, the library added a room that had not been there before.",
    body: [
      "At midnight, the library added a room that had not been there before.",
      "No one saw it appear. The night porter only noticed that the corridor had grown longer, and that a thin line of amber light rested beneath a door with no handle.",
      "On the other side, someone was turning pages.",
      "The porter had worked there for forty years. He knew every shelf, every stair, every locked cabinet. He also knew when a place was asking to be left alone.",
    ],
    cover: "cover-moon",
    featured: true,
  },
  {
    slug: "the-house-of-moths",
    title: "The House of Moths",
    subtitle: "A small history of beautiful ruin.",
    genre: "Gothic",
    minutes: 6,
    date: "Oct 21, 2026",
    excerpt: "The house kept its windows lit long after the family had gone.",
    body: [
      "The house kept its windows lit long after the family had gone.",
      "In summer, moths gathered against the glass like tiny, pale letters. In winter, the lamps burned for no one.",
      "The neighbors said the house was empty. The postman disagreed. Every Wednesday, he delivered a parcel wrapped in brown paper and tied with green thread.",
    ],
    cover: "cover-house",
  },
  {
    slug: "blue-hour",
    title: "The Blue Hour",
    subtitle: "A map of the almost remembered.",
    genre: "Literary",
    minutes: 3,
    date: "Oct 14, 2026",
    excerpt: "There is a color between leaving and staying.",
    body: [
      "There is a color between leaving and staying.",
      "It settles over the rooftops just before evening, when familiar streets look briefly like somewhere you have dreamed.",
      "He walked that hour every day, carrying a map that showed only places he had lost.",
    ],
    cover: "cover-blue",
  },
];