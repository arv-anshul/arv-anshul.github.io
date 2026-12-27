import type { OgImageData } from "@/lib/og";
import { getImageBufferFromMarkup, getMarkupFromOgData } from "@/lib/og";

const imageData: OgImageData = {
  description:
    "Explore data science and GenAI projects by Anshul Raj Verma — end-to-end ML systems, LangChain apps and open-source tools.",
  icon: "lucide:rocket",
  title: "Projects",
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
