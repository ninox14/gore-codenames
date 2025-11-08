import type { GameState, TeamColor } from "@/types";
import Player from "./Player";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

type Props = {
  team?: GameState["teams"][TeamColor];
  color: TeamColor;
  side: "l" | "r";
};

function Team({ team, color, side }: Props) {
  const captain = team?.players.find((p) => p.id === team.captain_id);
  return (
    <div className="flex max-w-60 flex-col px-2">
      <h3 className="my-5 w-full text-center text-4xl font-bold capitalize">
        {color}
      </h3>
      <div className="flex flex-col space-y-2">
        <h4 className="w-full text-center text-2xl font-bold capitalize">
          Captain
        </h4>
        {captain ? (
          <Player player={captain} side={side} />
        ) : (
          <Button variant="outline">
            <PlusIcon size={15} />
          </Button>
        )}
      </div>
      <div className="mt-2">
        <h4 className="w-full text-center text-2xl font-bold capitalize">
          Players
        </h4>
        {team &&
          team.players.map((p) =>
            p.id !== team.captain_id ? <Player player={p} side={side} /> : null,
          )}
        <Button variant="outline">
          <PlusIcon size={15} />
        </Button>
      </div>
    </div>
  );
}

export default Team;
