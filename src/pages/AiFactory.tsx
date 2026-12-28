import { aiFactoryCopy } from "@/lib/ai-factory";
import Markdown from "@/src/components/Markdown";
import SEO from "@/src/components/SEO";

export default function AiFactory() {
  return (
    <>
      <SEO
        title="AI Factory"
        description="I build and maintain your app with help from AI agents. They write the code. I plan the work and review every change."
        path="/ai-factory"
        noIndex
      />
      <div className="max-w-2xl mx-auto px-6 py-20">
        <Markdown content={aiFactoryCopy} />
      </div>
    </>
  );
}
