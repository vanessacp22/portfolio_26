import { roles } from "../../data/roles";
import RoleCard from "../../layout/RoleCard";
import creatorPreview from "../../assets/card-preview.png";
import contentPreview from "../../assets/content.png";
import engPreview from "../../assets/eng.png";

const previewImages = { "01": contentPreview, "02": creatorPreview, "03": engPreview };

function RoleCardDeck() {
  return (
    <div className="card-deck">
      {roles.map((role) => (
        <RoleCard
          key={role.id}
          number={role.id}
          title={role.title}
          tagline={role.tagline}
          tags={role.tags ?? []}
          previewImage={previewImages[role.id]}
        />
      ))}
    </div>
  );
}

export default RoleCardDeck;
