//src/app/chairman/page.js

import ChairmanHero from "@/components/chairmain/chairmanHero";
import ExcoGrid from "@/components/chairmain/excoGrid";
import { chairman, excoMembers } from "@/components/data/leadership";

export default function ChairmanPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      <ChairmanHero data={chairman} />
      <ExcoGrid members={excoMembers} />
    </main>
  );
}