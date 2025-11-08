import { useNavigate, useParams } from "react-router";
import { type ClientEventMap } from "../useWebsocket";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { GameContext } from "./GameContext";
import Team from "./components/Team";

function Game() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const { send, gameState } = useContext(GameContext);
  // FIXME: better gameId parameter validation
  if (!gameId) {
    navigate("/game");
    return null;
  }

  function handleMovePlayer(data: ClientEventMap["change_team"]) {
    send({ type: "change_team", data, game_id: gameId });
  }

  return <div className="flex h-full w-full items-center text-stone-200">
    <Team color="blue" team={gameState?.teams.blue} side="l"/>
    <div className="">

    </div>
  </div>;
}

export default Game;
