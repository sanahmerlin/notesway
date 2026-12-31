import violinImage from "@/assets/alizu_violin.png";
import pianoImage from "@/assets/niana_piano.png";
import guitarImage from "@/assets/guitar2.png";
import vocalsImage from "@/assets/vocals.png";
import danceImage from "@/assets/haizu_dance.png";
import drumsImage from "@/assets/aarav_drums.png";

export interface Course {
  id: string;
  title: string;
  cardTitle?: string;
  image: string;
  alt: string;
  description: string;
  overview: string;
  learn: string[];
  duration: string;
  mode: string;
  comingSoon?: boolean;
}

export const courses: Course[] = [
  {
    id: "violin",
    title: "Violin",
    image: violinImage,
    alt: "Young girl playing the violin",
    description:
      "Start from scratch and learn how to hold the bow, play clear notes, and enjoy simple tunes step by step.",
    overview:
      "Learn how to draw a smooth, pleasant sound from the violin through calm, step-by-step guidance. Following the Trinity College London syllabus, beginners learn posture, bow control, and finger placement at a comfortable speed, with the option to work toward official international grade certificates.",
    learn: [
      "Standing or sitting well, holding the violin comfortably, and moving the bow evenly",
      "Putting fingers in the right spots so notes sound clear and pleasant rather than squeaky",
      "Following rhythm and reading basic sheet music at a gentle pace",
      "Playing sweet, approachable classical tunes and everyday melodies",
      "Optional preparation for Trinity College London graded exams (Initial to Grade 8)",
    ],
    duration: "Flexible — takes as long as you need as you learn (Initial to Grade 8)",
    mode: "Online",
  },
  {
    id: "piano",
    title: "Piano",
    image: pianoImage,
    alt: "Young girl smiling and playing the piano",
    description:
      "Begin with your very first notes on the keys and build up to playing full songs with both hands.",
    overview:
      "You don't need any prior musical experience to start. Our piano course guides you step by step—from finding your first notes on the keyboard to playing full songs with both hands. Following the internationally recognized Trinity College London syllabus, you can learn purely for enjoyment or take optional graded exams (Initial to Grade 8) to earn global certificates.",
    learn: [
      "Comfortably placing your hands and moving fingers smoothly across the keys",
      "Reading music notes step by step—starting simple and building up naturally",
      "Playing a tune with one hand while adding simple backing notes or chords with the other",
      "Playing familiar classical pieces, popular songs, and basic music rules made easy",
      "Feeling relaxed and confident when playing a song from start to finish",
    ],
    duration: "Flexible — takes as long as you need as you learn (Initial to Grade 8)",
    mode: "Online",
  },
  {
    id: "guitar",
    title: "Guitar",
    image: guitarImage,
    alt: "Guitar in dramatic dark lighting",
    description:
      "Learn how to hold the guitar, strum chords, and play real songs step by step, even as a total beginner.",
    overview:
      "Pick up the guitar with confidence, even if you've never held one before. Aligned with Trinity College London's Classical or Rock & Pop tracks, this course teaches you how to make clean sounds, strum along to songs, and earn recognized certificates if you choose to take exams.",
    learn: [
      "Holding the guitar comfortably, tuning it, and pressing strings cleanly without hurting your fingers",
      "Everyday strumming patterns, basic chords, and plucking individual strings",
      "Reading simple music notes and easy guitar charts",
      "Playing real acoustic, rock, or classical tunes step by step",
      "Optional preparation for Trinity graded exams (Initial to Grade 8)",
    ],
    duration: "Flexible — takes as long as you need as you learn (Initial to Grade 8)",
    mode: "Online",
  },
  {
    id: "vocals",
    title: "Vocals (Western and Carnatic)",
    cardTitle: "Vocals (Western and Carnatic)",
    image: vocalsImage,
    alt: "Vocalist singing in dramatic dark lighting",
    description:
      "Build steady pitch, comfortable breathing, and clear rhythm step by step with traditional melodies.",
    overview:
      "Learn to sing with better control, steadier pitch, and more confidence in a welcoming online space. This structured course introduces traditional Carnatic singing step by step so beginners can build strong vocal habits without feeling lost.",
    learn: [
      "Simple breathing habits that help you sing smoothly without straining your voice",
      "Listening carefully and matching musical notes (swaras) accurately",
      "Keeping a steady beat and rhythm (talam) while you sing",
      "Classic foundational exercises (Sarali Varisai, Geethams) that lead into full songs",
      "Singing expressively and comfortably for family, gatherings, or recitals",
    ],
    duration: "Flexible — takes as long as you need as you learn (Beginner to Advanced)",
    mode: "Online",
  },
  {
    id: "dance",
    title: "Dance",
    image: danceImage,
    alt: "Young girl happily dancing in a white dress",
    description:
      "Develop rhythm, balance, and confident movement through easy-to-follow steps and routines with no experience needed.",
    overview:
      "Build coordination, rhythm, and confidence through guided movement—no dance background needed. Inspired by Trinity College London's performing arts framework, classes break steps and timing into easy pieces so learners of any age can enjoy moving to music.",
    learn: [
      "Everyday posture, balance, stretching, and moving different parts of the body smoothly",
      "Staying on beat and feeling changes in rhythm and music speed",
      "Learning basic steps, expressive hand movements, and simple storytelling through dance",
      "Putting moves together into complete, fun routines at your own speed",
      "Building stamina and comfort performing in front of others",
    ],
    duration: "Flexible — takes as long as you need as you learn (Beginner to Advanced)",
    mode: "Online",
  },
  {
    id: "drums",
    title: "Drums",
    image: drumsImage,
    alt: "Young boy smiling and playing a drum set",
    description:
      "Learn steady beats, timing, and hand-foot coordination while playing along to music from day one.",
    overview:
      "Build rhythm, timing, and coordination from the ground up. Using Trinity College London's Rock & Pop Drum Kit syllabus, complete beginners start with simple beats and work up to playing along with real backing tracks—with optional graded exams along the way.",
    learn: [
      "Holding drumsticks naturally and controlling how fast or loud you play",
      "Getting your hands and feet to work together for steady, reliable beats",
      "Reading straightforward drum patterns and following how a song is put together",
      "Playing along to energetic rock, pop, and groove backing tracks",
      "Optional preparation for Trinity Rock & Pop graded exams (Initial to Grade 8)",
    ],
    duration: "Flexible — takes as long as you need as you learn (Initial to Grade 8)",
    mode: "Online",
  },
];
