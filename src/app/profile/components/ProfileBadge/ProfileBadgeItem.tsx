import { Badge } from "./ProfileBadge";

const ProfileBadgeItem = ({
  badge,
  selectedBadge,
  onSelectBadge,
}: {
  badge: Badge;
  selectedBadge?: Badge;
  onSelectBadge: (value: Badge) => void;
}) => {
  const { icon: Icon, backgroundColor } = badge;

  const isSelected = selectedBadge?.id === badge.id;

  return (
    <button
      style={{
        width: 115,
        height: 109,
        borderRadius: 20,
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 10,
        ...(isSelected && {
          borderWidth: 2,
          borderColor: "#E8A96A",
          backgroundColor: "#FFFAF1",
        }),
      }}
      onClick={() => onSelectBadge(badge)}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 50,
          backgroundColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={36} strokeWidth={1.25} />
      </div>

      <p style={{ fontSize: 10, fontWeight: "bold", color: "#3D3028" }}>{badge.name}</p>
    </button>
  );
};

export default ProfileBadgeItem;
