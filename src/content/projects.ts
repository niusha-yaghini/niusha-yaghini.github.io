import { profile } from "@/data/profile";

export type LocalImage = { src: string; alt: string };
export type Screenshot = LocalImage & {
  width: number;
  height: number;
  caption: string;
};
export type Video = { title: string } & (
  | { kind: "mp4"; src: string; poster?: string; captions?: string }
  | { kind: "embed"; src: string }
);

type Detail = { title: string; detail: string };

export interface ProjectPreview {
  slug: string;
  shortTitle: string;
  category: string;
  topics: string[];
  description: string;
  highlights: string[];
  coverImage: LocalImage;
  repository: string;
}

export interface Project extends ProjectPreview {
  title: string;
  subtitle?: string;
  featured: boolean;
  overview: string[];
  frame?: "lavender" | "sage" | "neutral";
  screenshots: {
    overview: Screenshot;
    workflow?: Screenshot[];
    implementation?: Screenshot;
  };
  video?: Video;
  problem: string;
  solution: string;
  workflow: string;
  features: Detail[];
  architecture: { stage: string; detail: string }[];
  implementation: Detail[];
  decision: string[];
  evaluation?: string[];
  stack: Record<string, string[]>;
  related?: string[];
}

// Only send card fields to the interactive project filters.
export function projectPreview({
  slug,
  shortTitle,
  category,
  topics,
  description,
  highlights,
  coverImage,
  repository,
}: Project): ProjectPreview {
  return {
    slug,
    shortTitle,
    category,
    topics,
    description,
    highlights,
    coverImage,
    repository,
  };
}

export const projects: Project[] = [
  {
    slug: "docmind-rag",
    title: "DocMind",
    subtitle: "Retrieval-Augmented Generation System",
    shortTitle: "DocMind RAG",
    category: "LLMs & RAG",
    topics: ["LLMs & RAG", "Software Engineering"],
    description:
      "DocMind answers questions about uploaded documents. It combines semantic and keyword search, reranks passages locally, and lets readers check a streamed answer against the text it cites.",
    coverImage: {
      src: "/portfolio/images/projects/docmind.svg",
      alt: "Illustration of layered documents with highlighted passages",
    },
    repository: profile.github + "/docmind-rag",

    overview: [
      "How long does a password have to be? DocMind answers questions like this from a collection of Word documents and pasted text. A reader can follow a numbered citation back to the policy excerpt, check the wording and revisit the exchange in the question history.",
      "I built the retrieval pipeline around two ways of finding evidence. One searches for similar meanings, while the other looks for matching words. A local cross-encoder model then reads the question alongside each candidate passage to decide which excerpts belong in the prompt. The interface streams the answer and shows the sources once generation finishes.",
    ],
    highlights: ["Django", "LangChain", "pgvector"],
    featured: true,
    frame: "lavender",
    screenshots: {
      overview: {
        src: "/portfolio/images/projects/docmind-rag/cited-answer.webp",
        width: 2840,
        height: 1252,
        alt: "A saved answer about password length with the cited sample policy expanded",
        caption:
          "The saved answer cites the sample password policy. Expanding source 1 reveals the supporting clause.",
      },
      workflow: [
        {
          src: "/portfolio/images/projects/docmind-rag/documents.webp",
          width: 2842,
          height: 1256,
          alt: "Document upload form and indexed documents with chunk counts",
          caption:
            "The Documents page pairs file and text input with indexing status and chunk counts.",
        },
        {
          src: "/portfolio/images/projects/docmind-rag/ask.webp",
          width: 2879,
          height: 1263,
          alt: "DocMind question field with a sample query about a remote work stipend",
          caption:
            "The Ask page shows a sample question about a remote work stipend.",
        },
      ],
      implementation: {
        src: "/portfolio/images/projects/docmind-rag/api-response.webp",
        width: 1306,
        height: 878,
        alt: "Swagger response containing an answer and a list of source excerpts",
        caption:
          "The JSON response links each excerpt to a document ID and chunk position. The API also returns ranking scores.",
      },
    },
    problem:
      "A reader might ask about a home office allowance when the policy uses the term “stipend.” A search for those exact words can miss the relevant clause. A search by meaning can find several similar policies with different amounts or eligibility rules. The challenge is to select the right passage and let the reader verify it.",
    solution:
      "A Django service stores each passage, its embedding and its searchable terms together in PostgreSQL. DocMind merges the rankings from semantic and full-text search by passage ID. A cross-encoder then scores each shortlisted passage against the question. The answer can cite the same passage numbers that the model sees in its prompt.",
    workflow:
      "A reader uploads a DOCX file or pastes text, checks that indexing succeeded, then asks a question. The answer appears incrementally. Expanding a source reveals the document title, passage and relevance score when available.",
    features: [
      {
        title: "Index status",
        detail: "A failed document shows an error and can be reindexed.",
      },
      {
        title: "Search without generation",
        detail:
          "The search endpoint returns ranked passages without asking the language model to write an answer.",
      },
      {
        title: "Evidence checks",
        detail:
          "The prompt asks for a direct answer, a qualified partial answer or an explicit statement that the documents lack evidence.",
      },
      {
        title: "Question history",
        detail:
          "Saved exchanges include source excerpts, the model name and response time.",
      },
    ],
    architecture: [
      {
        stage: "Ingestion",
        detail: "Django reads DOCX or plain text",
      },
      {
        stage: "Indexing",
        detail: "PostgreSQL stores embeddings and terms",
      },
      {
        stage: "Retrieval",
        detail: "Cosine and text rankings merge",
      },
      {
        stage: "Reranking",
        detail: "MiniLM scores question–passage pairs",
      },
      {
        stage: "Answer",
        detail: "LangChain streams a cited response",
      },
    ],
    implementation: [
      {
        title: "Keeping the document in order",
        detail:
          "The extractor walks paragraphs and tables in document order. LangChain’s recursive splitter targets 1,000 characters per chunk with up to 150 characters of overlap by default. Overlap gives a clause near a boundary some context from the preceding passage.",
      },
      {
        title: "Building two indexes",
        detail:
          "DocMind requests embeddings from OpenRouter in batches and checks vector dimensions before writing. A database transaction replaces the chunks and builds their English search vectors. PostgreSQL uses a pgvector HNSW index for similarity search and a GIN index for full-text search.",
      },
      {
        title: "Combining rankings",
        detail:
          "The retriever asks for up to 20 results per search. It compares embeddings by cosine distance and joins distinct query terms with OR for text search. Reciprocal Rank Fusion adds 1 / (60 + rank) for each list a passage appears in. Using rank avoids comparing raw scores measured on different scales.",
      },
      {
        title: "Choosing the evidence",
        detail:
          "FastEmbed runs a local MiniLM cross-encoder on up to 20 fused candidates. It reads each question and passage together, then selects up to five passages for generation. If the reranker fails, the retriever uses the fused order. An empty result skips the language model call.",
      },
      {
        title: "Connecting answers to sources",
        detail:
          "LangChain labels each excerpt with a number and document title, then sends the question and context to a chat model through OpenRouter. Django REST Framework offers a complete JSON response at /api/ask/ and a Server-Sent Events stream at /api/ask/stream/. The stream ends with the saved exchange and source metadata. When a reply has no valid citation, the service keeps the retrieved passages for inspection. An explicit no-answer reply clears them.",
      },
    ],
    decision: [
      "Docker Compose starts Django after the PostgreSQL health check passes, with separate volumes for database records and uploads. Embedding requests happen before the database transaction, keeping network waits outside the write. If extraction or embedding fails, the service clears stale chunks from earlier versions.",
      "Retrieval runs on the Django request thread before generation. This avoids extra thread-local database connections from parallel LangChain tasks while still allowing the model to stream its answer.",
    ],
    evaluation: [
      "The project report records 59 passing tests against PostgreSQL with pgvector. Deterministic embeddings and a stub language model make retrieval, citation handling and fallback behavior repeatable.",
      "A separate 26-question evaluation compares vector, full-text, hybrid and reranked search. It measures how often the expected passage appears in the first one, three or five results and its mean reciprocal rank. An embedding quota blocked the live comparison, so the improvement from reranking remains unmeasured.",
    ],
    stack: {
      Backend: ["Django", "Django REST Framework", "Python", "python-docx"],
      "Retrieval & generation": [
        "LangChain",
        "OpenRouter",
        "FastEmbed",
        "MiniLM",
      ],
      Storage: ["PostgreSQL", "pgvector"],
      "Runtime & tests": ["Docker Compose", "Gunicorn", "pytest"],
    },
    related: ["voice-assistant", "digit-recognition"],
  },
  {
    slug: "voice-assistant",
    title: "AI Voice Assistant",
    subtitle: "Speech Recognition & Synthesis",
    shortTitle: "AI Voice Assistant",
    category: "Speech AI",
    topics: ["Speech AI", "Machine Learning", "Software Engineering"],
    description:
      "This browser-based voice assistant runs three models on a local CPU. It shows the transcript first, uses recent conversation history to answer follow-ups, and synthesizes speech on demand.",
    coverImage: {
      src: "/portfolio/images/projects/voice.svg",
      alt: "Illustration of layered speech waveforms",
    },
    repository: profile.github + "/voice-assistant-asr-tts",

    overview: [
      "Ask the assistant for the capital of France, then ask what it looks like. The second question makes sense only if the assistant can connect “it” to Paris. This browser application carries that context from one spoken question to the next and lets the listener decide which answers to hear aloud.",
      "I connected three models through a local FastAPI service. The browser sends a recording for English transcription, displays the words it heard, then requests a reply with recent conversation history. Speech synthesis starts when the listener presses Play. Once the model files are available, all three stages run on the laptop’s CPU.",
    ],
    highlights: ["FastAPI", "faster-whisper", "Piper"],
    featured: true,
    frame: "sage",
    screenshots: {
      overview: {
        src: "/portfolio/images/projects/voice-assistant/conversation.webp",
        width: 2844,
        height: 1272,
        alt: "A follow-up question about Paris with transcript timings and separate Play and Stop controls",
        caption:
          "A follow-up question refers back to Paris. Each reply has its own playback control and the interface shows stage timings.",
      },
      workflow: [
        {
          src: "/portfolio/images/projects/voice-assistant/welcome.webp",
          width: 2878,
          height: 1262,
          alt: "Voice Assistant welcome screen with a microphone, example questions, and three local models",
          caption:
            "The welcome screen shows model readiness, example questions and the microphone control for starting a conversation.",
        },
      ],
    },
    problem:
      "A single spoken turn can involve three rounds of inference before the listener hears anything. On a CPU, generating the reply can take several seconds. During that wait, the listener needs to see whether the system heard the question correctly. Each previous turn also adds more text for the language model to process.",
    solution:
      "The browser coordinates three FastAPI endpoints. It displays the transcript as soon as recognition finishes, then requests a reply using recent turns for context. Speech synthesis runs only on request. Separating the stages also lets the interface show how much time transcription and answer generation each took.",
    workflow:
      "Press the microphone button or spacebar to start and stop a recording. The assistant shows the transcript, adds a written answer, then offers Play and Stop controls for that reply. A follow-up question can refer to an earlier answer.",
    features: [
      {
        title: "Recording feedback",
        detail:
          "A live waveform and timer show microphone activity. Recording stops automatically after 30 seconds.",
      },
      {
        title: "Sample questions",
        detail:
          "A suggested question starts a text exchange without microphone access.",
      },
      {
        title: "Conversation controls",
        detail:
          "Starting a new chat clears previous turns and releases cached audio.",
      },
      {
        title: "Model readiness",
        detail:
          "The interface checks the health endpoint until all three models have loaded.",
      },
    ],
    architecture: [
      {
        stage: "Capture",
        detail: "MediaRecorder collects browser audio",
      },
      {
        stage: "Transcription",
        detail: "faster-whisper returns English text",
      },
      {
        stage: "Context",
        detail: "The browser sends text and history",
      },
      {
        stage: "Reply",
        detail: "Qwen generates a written answer",
      },
      {
        stage: "Playback",
        detail: "Piper returns WAV audio on demand",
      },
    ],
    implementation: [
      {
        title: "Recording in the browser",
        detail:
          "MediaRecorder collects the microphone stream while a Web Audio analyser samples the waveform. When recording stops, the browser combines the chunks into a single audio file and posts it to /api/transcribe. FastAPI rejects empty, oversized or undecodable input.",
      },
      {
        title: "Turning speech into a question",
        detail:
          "PyAV decodes the upload in memory and resamples it to 16 kHz mono. The base.en model runs through faster-whisper with int8 computation and voice activity detection. The service joins the recognized segments into one transcript. If it is empty, the interface prompts the listener to try again.",
      },
      {
        title: "Carrying context into Qwen",
        detail:
          "The page sends completed exchanges to /api/chat. The server takes up to 12 recent messages by default and drops an opening reply if its question fell outside the window. Transformers applies the Qwen2.5-0.5B-Instruct chat template. Greedy decoding generates up to 120 new tokens, and only the new text returns to the browser.",
      },
      {
        title: "Synthesizing a selected reply",
        detail:
          "Pressing Play sends that answer to /api/tts. Piper generates audio in sentence-sized chunks, which the service writes into a single in-memory WAV file. The browser keeps an audio URL for each reply so replaying it requires no further inference.",
      },
    ],
    decision: [
      "FastAPI loads the three models once and runs a warm-up synthesis with Piper before reporting that the service is ready. Requests reuse the same instances, and the first listener avoids the cost of initializing the voice model.",
      "The browser keeps the full conversation while the server limits the messages passed to Qwen. This bounds the number of earlier turns the CPU processes and keeps session storage out of the backend. Reloading the page clears the conversation.",
    ],
    evaluation: [
      "The repository reports individual measurements on an Intel Core i9-13900H laptop CPU. Transcribing a 2.5-second clip took about 0.5 seconds. Generating roughly 60 tokens took about 4.8 seconds, with observations up to 13 seconds when the CPU was busy. Producing 1.8 seconds of speech took about 0.2 seconds.",
      "The browser times transcription and answer requests separately. The measurements identify text generation as the longest stage in this example. Actual timings depend on the prompt, hardware and CPU load.",
    ],
    stack: {
      Speech: ["faster-whisper", "PyAV", "Piper"],
      "Language model": ["Qwen2.5-0.5B-Instruct", "Transformers", "PyTorch"],
      Backend: ["Python", "FastAPI", "Uvicorn"],
      Browser: ["JavaScript", "MediaRecorder", "Web Audio API"],
    },
    related: ["docmind-rag", "digit-recognition"],
  },
  {
    slug: "digit-recognition",
    title: "Handwritten Digit Recognition Platform",
    shortTitle: "Handwritten Digit Recognition",
    category: "Deep Learning / Computer Vision",
    topics: [
      "Deep Learning",
      "Machine Learning",
      "Computer Vision",
      "Software Engineering",
    ],
    description:
      "A PyTorch model trained on MNIST classifies handwritten digits uploaded through React. An Express API validates each file and checks the prediction and confidence score returned by FastAPI.",
    coverImage: {
      src: "/portfolio/images/projects/digits.svg",
      alt: "Illustration of a handwritten seven on a pixel grid",
    },
    repository: profile.github + "/digit-recognition-platform",

    overview: [
      "Upload a handwritten digit and the application shows a preview, a predicted class from zero to nine and a confidence score for that image. The example here follows a handwritten eight from the upload form to the result shown in the browser.",
      "I built the classifier in PyTorch and connected it to a React interface through two APIs. A Node.js service handles uploads and checks the structure of the prediction. A Python service prepares the pixels and runs the model trained on MNIST. Docker Compose connects the three services, with Nginx providing a single address for the browser to load the application and request predictions.",
    ],
    highlights: ["PyTorch", "React", "FastAPI"],
    featured: true,
    frame: "neutral",
    screenshots: {
      overview: {
        src: "/portfolio/images/projects/digit-recognition/prediction.webp",
        width: 698,
        height: 1116,
        alt: "An uploaded handwritten eight and its predicted digit and confidence in the results panel",
        caption:
          "The uploaded eight and its predicted class appear together. The percentage describes this single prediction.",
      },
    },
    problem:
      "MNIST gives the model a fixed input shape. A browser can send a large color photograph, a corrupt file or an empty upload with a valid image extension. Even when the pixels are usable, a delayed or malformed response from another service can leave the interface showing a misleading result.",
    solution:
      "Each layer checks the part of the request it can interpret. Express inspects the upload size and declared file type. FastAPI decodes the image and converts it to the input shape used during training. Express validates the returned digit and confidence before React displays them.",
    workflow:
      "Select a PNG or JPEG and check the preview. Choosing Recognize Digit sends the image for classification. In the example above, the network selects eight from ten possible classes. Express returns the checked result to React, which displays it below the preview.",
    features: [
      {
        title: "Input preview",
        detail:
          "Selecting a new image clears the previous result and any error message.",
      },
      {
        title: "Request state",
        detail:
          "The recognition button is disabled while a prediction is pending or no file is selected.",
      },
      {
        title: "Prediction details",
        detail:
          "The interface displays the predicted digit and its confidence as a percentage.",
      },
      {
        title: "Error feedback",
        detail:
          "Rejected uploads and failed requests produce an error message in the same view.",
      },
    ],
    architecture: [
      {
        stage: "React",
        detail: "Preview an image and submit it",
      },
      {
        stage: "Nginx",
        detail: "Proxy /api/predict to Node.js",
      },
      {
        stage: "Express",
        detail: "Validate and forward the file",
      },
      {
        stage: "FastAPI",
        detail: "Decode and prepare a 28 × 28 input",
      },
      {
        stage: "PyTorch",
        detail: "Score ten classes and return a prediction",
      },
    ],
    implementation: [
      {
        title: "Training on MNIST",
        detail:
          "The training script loads separate training and test sets with Torchvision. It shuffles the training data in batches of 64, then uses Adam and cross-entropy loss for five epochs on the CPU. The script saves the final model weights for the inference service.",
      },
      {
        title: "From pixels to ten scores",
        detail:
          "The network flattens a 28 × 28 image into 784 input values. Two fully connected layers with 128 and 64 units use ReLU activations. A final layer produces one score per digit. The highest score selects the class, and softmax converts the ten scores into probabilities. The service reports the selected class’s probability as confidence.",
      },
      {
        title: "Handling the upload",
        detail:
          "React posts the image as multipart form data to /api/predict. Nginx routes the request to Express, where Multer buffers one PNG or JPEG in memory with a 5 MB limit. Node.js forwards the file to the Python service’s /predict endpoint with a 30-second timeout.",
      },
      {
        title: "Preparing a single prediction",
        detail:
          "FastAPI loads the saved weights once at startup and switches the model to evaluation mode. Pillow decodes the file and Torchvision converts it to grayscale, resizes it and creates a tensor. The prediction function checks for one image, one channel and 28 × 28 pixels before running inference without gradient tracking.",
      },
    ],
    decision: [
      "Express checks that the returned digit is an integer from zero to nine and that confidence is finite and between zero and one. A timeout produces a service-unavailable error. A malformed prediction produces a bad-gateway error. React receives an explicit failure in either case.",
      "Docker Compose waits for the inference service to pass its health check before starting the backend, then waits for the backend before starting Nginx. Only the frontend publishes a host port.",
    ],
    evaluation: [
      "The training loop computes loss and accuracy on the MNIST test split after each epoch. The repository gives no final test accuracy. The confidence in the application screenshot describes a single classification.",
      "Pytest checks output shape, finite scores and invalid input dimensions. API tests substitute an untrained model to exercise valid, empty, corrupt and oversized uploads independently of prediction quality. GitHub Actions runs those tests, builds the inference image, checks its health endpoint and validates the Compose configuration.",
    ],
    stack: {
      "Model & images": ["PyTorch", "Torchvision", "Pillow"],
      "Inference API": ["Python", "FastAPI", "Uvicorn"],
      "Application API": ["Node.js", "Express", "Multer", "TypeScript"],
      Frontend: ["React", "Vite"],
      "Runtime & tests": [
        "Nginx",
        "Docker Compose",
        "pytest",
        "GitHub Actions",
      ],
    },
    related: ["voice-assistant", "docmind-rag"],
  },
];
