export type ResponseKey = 'yes' | 'friends' | 'time' | 'committed';

export interface StoryMoment {
  id: string;
  label: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
  text: string;
  kenburnsClass: string;
}

export interface DecoyOption {
  id: string;
  label: string;
  message: string;
}

export interface RealOption {
  key: ResponseKey;
  label: string;
  title: string;
  text: string;
  highlightName?: string;
  icon: 'heart' | 'flower' | 'hourglass' | 'sparkles';
}

export const PORTRAIT_IMAGE_PATH =
  '/assets/aistudio/Regal_Queen_on_a_Golden_Throne_8742216e.png';

export const STORY_MOMENTS: StoryMoment[] = [
  {
    id: 'scene-lift',
    label: 'Moment one',
    title: 'The crowded lift',
    image: '/src/assets/images/scene_lift_maria_1798386862991.jpg',
    alt: 'Illustration of the crowded lift moment',
    caption: 'Lift was full, you waited outside, and still looked in.',
    text: "The lift was packed, no room left. You stood outside waiting for the next one. But right before the doors closed, you looked at me through the gap. I don't know if you meant for me to notice. I did.",
    kenburnsClass: 'animate-kenburns-1',
  },
  {
    id: 'scene-hallway',
    label: 'Moment two',
    title: 'The hallway',
    image: '/src/assets/images/scene_hallway_maria_1798386864703.jpg',
    alt: 'Illustration of the hallway moment',
    caption: 'Mid-conversation with HR, and still that same glance.',
    text: "You were talking to someone from HR. I was just walking past, nothing special about it. But you looked over anyway, that same quick glance. Two separate days, two separate places, and somehow the same look both times. That's what got me.",
    kenburnsClass: 'animate-kenburns-2',
  },
  {
    id: 'scene-cricket',
    label: 'Moment three',
    title: 'The cricket ground',
    image: '/src/assets/images/scene_cricket_maria_1798386868767.jpg',
    alt: 'Illustration of the cricket ground moment',
    caption: 'Red t-shirt, jeans, a cap, walking across the ground.',
    text: "I was sitting in the corner watching the office match. You walked in, and right before you looked away, you glanced at me, just for a second. I noticed. I've thought about that second more times than I'd like to admit.",
    kenburnsClass: 'animate-kenburns-3',
  },
  {
    id: 'scene-conference',
    label: 'Moment four',
    title: 'The conference hall',
    image: '/src/assets/images/scene_conference_maria_1798386857924.jpg',
    alt: 'Illustration of the conference hall moment',
    caption: 'Demo session just wrapped up, you are heading for the door.',
    text: "The session had ended and everyone was filing out. I stayed back by purpose for a minute, just to feel the same last eye glance, with the doubt of whether I'd get it or not. You were almost at the door when you turned, just felt slightly, before stepping out. By then it wasn't a coincidence anymore. It was a pattern, and I finally let myself believe it.",
    kenburnsClass: 'animate-kenburns-4',
  },
];

export const DECOY_OPTIONS: DecoyOption[] = [
  {
    id: 'think',
    label: 'Let me think about it',
    message: 'Loading feelings.exe...',
  },
  {
    id: 'friend',
    label: 'Ask my best friend first',
    message: 'Wow, bold move',
  },
  {
    id: 'coffee',
    label: 'I need a coffee before I answer',
    message: 'Fair enough, no pressure at all',
  },
];

export const REAL_OPTIONS: RealOption[] = [
  {
    key: 'yes',
    label: 'Yes, I feel the same',
    title: 'Really?',
    text: "I was hoping you'd say that. I'd love to actually talk properly, no ground, no lift, no hallway glances this time, just a real conversation. Message me whenever you're ready.",
    icon: 'heart',
  },
  {
    key: 'friends',
    label: "Let's just stay friends",
    title: 'That is okay',
    text: "Thank you for being honest with me. I'm glad I said it out loud instead of wondering forever. Friendship is more than fine with me, ",
    highlightName: 'MARIA ANTHONY',
    icon: 'flower',
  },
  {
    key: 'time',
    label: 'I need time to think',
    title: 'Take all the time you need',
    text: "No rush at all. This wasn't meant to put you on the spot, just wanted you to know how I felt. Whenever you're ready to talk, I'm here.",
    icon: 'hourglass',
  },
  {
    key: 'committed',
    label: "I'm already committed",
    title: 'Understood, completely',
    text: "Thank you for telling me. I respect that fully, and I'm glad I got to say this instead of always wondering. Wishing you all the happiness, genuinely.",
    icon: 'sparkles',
  },
];
