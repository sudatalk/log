import { Badge } from "./ProfileBadge";

const ProfileBadgeDetail = ({ badge }: { badge: Badge }) => {
  return (
    <div
      style={{
        width: "100%",
        padding: 14,
        backgroundColor: "#FFFDF9",
        borderRadius: 15,
        borderWidth: 1,
        borderColor: "#E4D9C9",
        gap: 6,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <p style={{ fontSize: 12, fontWeight: "bold", color: "#3D352C" }}>{badge.name}</p>

        <div
          style={{
            padding: "4px 8px",
            borderRadius: 50,
            backgroundColor: badge.acquired ? "#E5EEE1" : "#F0ECE6",
            color: badge.acquired ? "#5E7657" : "#A09484",
            fontSize: 9,
            fontWeight: "bold",
          }}
        >
          {badge.acquired ? "획득 완료" : "도전 중"}
        </div>
      </div>

      <p style={{ fontSize: 10, color: "#807464" }}>{badge.description}</p>

      <p style={{ fontSize: 9, fontWeight: "bold", color: "#9A7651" }}>{badge.condition}</p>

      {badge.acquired && <p style={{ fontSize: 9, color: "#A09484" }}>{badge.acquiredAt}</p>}
    </div>
  );
};

export default ProfileBadgeDetail;
