import { Avatar, AVATAR_BOX } from "@/components/pixel/Pixels";

export default function HeroAvatar({ className = "" }: { className?: string }) {
  const { x, y, w, h } = AVATAR_BOX;
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} shapeRendering="crispEdges" className={`hero-avatar ${className}`} role="img" aria-label="Avatar pixel de Gustavo">
      <Avatar x={0} y={0} outfit="casual" />
    </svg>
  );
}
