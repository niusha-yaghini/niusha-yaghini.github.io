import {
  AudioLines,
  BrainCircuit,
  CodeXml,
  MessagesSquare,
  Network,
  Route,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const expertise: { name: string; detail: string; icon: LucideIcon }[] = [
  {
    name: "Large Language Models",
    detail:
      "Connecting instruction-tuned models to conversational applications.",
    icon: MessagesSquare,
  },
  {
    name: "Retrieval-Augmented Generation",
    detail:
      "Finding and reranking passages to ground answers in source documents.",
    icon: Search,
  },
  {
    name: "Machine Learning",
    detail:
      "Preparing inputs and turning predictions into usable application features.",
    icon: Workflow,
  },
  {
    name: "Deep Learning",
    detail:
      "Training neural networks and serving image classifiers with PyTorch.",
    icon: BrainCircuit,
  },
  {
    name: "Natural Language Processing",
    detail: "Working with text chunks, embeddings, and semantic search.",
    icon: Network,
  },
  {
    name: "Speech AI",
    detail: "Combining speech recognition and synthesis for voice interaction.",
    icon: AudioLines,
  },
  {
    name: "Reinforcement Learning",
    detail: "Exploring how multiple agents share resources and allocate tasks.",
    icon: Route,
  },
  {
    name: "AI Application Engineering",
    detail:
      "Building APIs, streaming responses, and containerizing AI applications.",
    icon: CodeXml,
  },
];
