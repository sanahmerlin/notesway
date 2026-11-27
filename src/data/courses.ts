import violinDark from "@/assets/violin-new.png";
import pianoDark from "@/assets/piano-dark.jpg";
import guitarDark from "@/assets/guitar-dark.jpg";
import vocalsDark from "@/assets/vocals-dark.jpg";
import danceDark from "@/assets/dance-dark.jpg";
import drumsImage from "@/assets/drums.jpg";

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
    image: violinDark,
    alt: "Violin in dramatic dark lighting",
    description:
      "Refine your technique and artistry through disciplined violin training.",
    overview:
      "Our violin program develops disciplined technique, tonal awareness, and musical expression. Students progress through structured levels — from holding the bow to performing full pieces — with personalized mentoring at every stage.",
    learn: [
      "Proper bow technique and posture",
      "Scales, arpeggios, and intonation",
      "Sight-reading and music theory",
      "Vibrato, dynamics, and expression",
      "Solo and ensemble performance",
    ],
    duration: "3 months per level · 4 levels",
    mode: "Online",
  },
  {
    id: "piano",
    title: "Piano",
    image: pianoDark,
    alt: "Piano keys in dramatic dark lighting",
    description:
      "Develop mastery across classical repertoire, jazz harmony, and modern composition on the piano.",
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
    image: guitarDark,
    alt: "Guitar in dramatic dark lighting",
    description:
      "From fingerstyle precision to expressive performance — build your voice on the guitar.",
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
    title: "Vocals",
    cardTitle: "Vocals (Carnatic)",
    image: vocalsDark,
    alt: "Vocalist singing in dramatic dark lighting",
    description:
      "Develop vocal range, breath control, and performance skills across various styles.",
    overview:
      "Our vocal program trains students in breath control, pitch accuracy, and expressive singing. Each level builds confidence and vocal range through structured exercises and repertoire.",
    learn: [
      "Breath support and diaphragmatic control",
      "Pitch accuracy and ear training",
      "Vocal range expansion and registers",
      "Various vocal styles and repertoire",
      "Stage presence and microphone technique",
    ],
    duration: "3 months per level · 4 levels",
    mode: "Online",
  },
  {
    id: "dance",
    title: "Dance",
    image: danceDark,
    alt: "Classical dancer in dramatic dark lighting",
    description:
      "Learn graceful movement, rhythm, and expression through structured dance training rooted in tradition.",
    overview:
      "Our dance program combines traditional and contemporary forms, building grace, rhythm, and expression. Students learn foundational movements, choreography, and performance skills in a structured and encouraging environment.",
    learn: [
      "Basic postures, adavus, and footwork",
      "Rhythm and tala coordination",
      "Hand gestures (mudras) and facial expressions",
      "Choreography and sequence building",
      "Stage performance and presentation",
    ],
    duration: "3 months per level · 4 levels",
    mode: "Online",
  },
  {
    id: "drums",
    title: "Drums",
    image: drumsImage,
    alt: "Young girl smiling and playing a drum set",
    description:
      "Master rhythm, coordination, and tempo control through energetic and structured drum kit training.",
    overview:
      "Our drum kit program builds foundational rhythm, hand-foot coordination, and timing accuracy. From basic beats to advanced rudiments and fills, students learn to play across rock, pop, jazz, and Latin styles with confidence.",
    learn: [
      "Rudiments, hand-foot coordination, and posture",
      "Basic rock, pop, and jazz beats",
      "Fill-ins, tempo control, and timing precision",
      "Reading drum sheet music and notation",
      "Playing along with tracks and solo performance",
    ],
    duration: "3 months per level · 4 levels",
    mode: "Online",
  },
];
