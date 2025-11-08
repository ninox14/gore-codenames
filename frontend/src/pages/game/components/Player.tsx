import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { GameStatePlayer } from "@/types";

type Props = {
  player: GameStatePlayer;
  isHost?: boolean;
  side: "l" | "r";
};

function Player({ player, isHost, side }: Props) {
  return (
    <div className={cn("flex", { "flex-row-reverse": side === "r" })}>
      {player.name}
      {isHost && (
        <Badge className="ml-2" variant="default">
          Host
        </Badge>
      )}
    </div>
  );
}

export default Player;
