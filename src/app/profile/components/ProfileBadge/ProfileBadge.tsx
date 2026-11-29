import { Crown, Flame, Heart } from "lucide-react";
import ProfileBadgeDetail from "./ProfileBadgeDetail";
import ProfileBadgeHeader from "./ProfileBadgeHeader";
import ProfileBadgeList from "./ProfileBadgeList";
import { useState } from "react";

const BADGES = [
  {
    id: 1,
    name: "베스트 리뷰어",
    description: "한 권의 책에서 가장 많은 좋아요를 받은 리뷰를 남겼어요",
    condition: "베스트 리뷰 1회 선정",
    acquiredAt: "2026. 01. 12 획득",
    icon: Crown,
    acquired: true,
    backgroundColor: "#FDDA92",
  },
  {
    id: 2,
    name: "사랑받은 리뷰",
    description: "내 리뷰들이 5개 이상의 좋아요를 받았어요",
    condition: "좋아요 5개 이상 수집",
    icon: Heart,
    acquired: false,
    backgroundColor: "#FFC2B9",
  },
  {
    id: 3,
    name: "꾸준한 독자",
    description: "3권의 책과 가까이 지냈어요",
    condition: "베스트 리뷰 1회 선정",
    acquiredAt: "2026. 01. 12 획득",
    icon: Flame,
    acquired: true,
    backgroundColor: "#F5E1D5",
  },
];

export type Badge = (typeof BADGES)[number];

const ProfileBadge = () => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | undefined>();

  const handleSelectBadge = (value: Badge) => {
    if (selectedBadge?.id === value.id) {
      setSelectedBadge(undefined);
      return;
    }

    setSelectedBadge(value);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ProfileBadgeHeader />

      <div
        style={{
          padding: 10,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          borderWidth: 1,
          borderColor: "#C4B4A4",
          alignItems: "center",
          borderRadius: 15,
        }}
      >
        <ProfileBadgeList badges={BADGES} selectedBadge={selectedBadge} onSelectBadge={handleSelectBadge} />

        {selectedBadge && <ProfileBadgeDetail badge={selectedBadge} />}
      </div>
    </div>
  );
};

export default ProfileBadge;
