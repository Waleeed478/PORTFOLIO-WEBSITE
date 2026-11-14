/** Imported (hashed, cacheable) derivatives from scripts/optimize-media.mjs. */
import n8n800 from '../../assets/images/optimized/n8n-workflow-800.webp';
import n8n1600 from '../../assets/images/optimized/n8n-workflow-1600.webp';
import n8nJpg from '../../assets/images/optimized/n8n-workflow-1600.jpg';
import rag640 from '../../assets/images/optimized/rag-architecture-640.webp';
import rag1376 from '../../assets/images/optimized/rag-architecture-1376.webp';
import ragJpg from '../../assets/images/optimized/rag-architecture-1376.jpg';
import promoMp4 from '../../assets/videos/optimized/promo-720.mp4';
import promoPoster from '../../assets/videos/optimized/promo-poster.jpg';

export const PROOF_MEDIA = {
  promo: {
    mp4: promoMp4,
    poster: promoPoster,
    width: 720,
    height: 1280,
  },
  n8nWorkflow: {
    webp: [
      [n8n800, 800],
      [n8n1600, 1600],
    ],
    fallback: n8nJpg,
    width: 1600,
    height: 963,
    // The nodes sit in the middle ~75% of a mostly empty canvas: zoom the CARD
    // crop onto them (static transform). The lightbox shows the whole image.
    cardClass: 'aspect-[2/1] object-cover object-[50%_40%] scale-[1.25] origin-[47%_42%]',
    alt: 'Screenshot of an n8n workflow canvas with nodes: Webhook – New Lead, Append Raw Lead (Google Sheets), Basic LLM Chain with Google Gemini Chat Model, Parse AI Output, Is HOT Lead?, Send Telegram Alert, and Update Lead Status.',
  },
  ragArchitecture: {
    webp: [
      [rag640, 640],
      [rag1376, 1376],
    ],
    fallback: ragJpg,
    width: 1376,
    height: 768,
    cardClass: 'aspect-video object-cover',
    alt: 'RAG architecture diagram: documents are chunked and embedded into a FAISS vector database; a user query is retrieved against it and passed with context to an LLM (Gemini API), which returns a grounded response.',
  },
};
