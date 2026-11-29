import { Badge } from "./ProfileBadge";
import ProfileBadgeItem from "./ProfileBadgeItem";

const ProfileBadgeList = ({
  badges,
  selectedBadge,
  onSelectBadge,
}: {
  badges: Badge[];
  selectedBadge?: Badge;
  onSelectBadge: (value: Badge) => void;
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        padding: 10,
        gap: 10,
      }}
    >
      {badges.map((badge) => (
        <ProfileBadgeItem key={badge.id} badge={badge} selectedBadge={selectedBadge} onSelectBadge={onSelectBadge} />
      ))}
    </div>
  );
};

export default ProfileBadgeList;
