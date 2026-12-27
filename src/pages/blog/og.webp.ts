import type { OgImageData } from "@/lib/og";
import { getImageBufferFromMarkup, getMarkupFromOgData } from "@/lib/og";

const imageData: OgImageData = {
  description:
    "Blogs by Anshul Raj Verma on data science, GenAI, LangChain, Python tooling and lessons from building real-world projects.",
  icon: "lucide:newspaper",
  title: "Blog",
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
