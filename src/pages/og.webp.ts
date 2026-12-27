import type { OgImageData } from "@/lib/og";
import { getImageBufferFromMarkup, getMarkupFromOgData } from "@/lib/og";

const imageData: OgImageData = {
  description:
    "Data Scientist building end-to-end GenAI apps with LangChain, LangGraph and MCP. Explore my projects, blog, resume and journal.",
  title: "Anshul Raj Verma",
};

export const GET = async ({
  request,
}: {
  props: OgImageData;
  request: Request;
}) => {
  const markup = await getMarkupFromOgData(request.url, imageData);
  const imageBuffer = await getImageBufferFromMarkup(markup);
  return new Response(imageBuffer);
};
