import { GaneshCard } from "@/components/invite/GaneshCard";
import { ScrollCard } from "@/components/invite/ScrollCard";
import { CelebrationsRow } from "@/components/invite/Celebrations";
import { BlessingsCard, FamiliesCard, PhotosCard, PreWeddingRow, RsvpCard, VenueCard, WishesCard } from "@/components/invite/sections";

export default function Home() {
  return (
    <main className="bg-paper">
      <GaneshCard />
      <ScrollCard />
      <BlessingsCard />
      <FamiliesCard />
      <CelebrationsRow />
      <PreWeddingRow />
      <WishesCard />
      <PhotosCard />
      <RsvpCard />
      <VenueCard />
    </main>
  );
}
