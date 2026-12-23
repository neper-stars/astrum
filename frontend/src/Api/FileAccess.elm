module Api.FileAccess exposing (FileAccess, describe)

{-| Downloads of the files of all players by a manager during the game.

Managers may need these files to rescue a game, but all players are informed.

-}


{-| A download of the files of all players.
-}
type alias FileAccess =
    { nickname : String
    , year : Int
    , allYears : Bool -- the files of the previous years too
    , date : String -- local time, ready to display
    }


{-| Tell who did it, in one sentence.
-}
describe : FileAccess -> String
describe access =
    access.nickname
        ++ " downloaded the files of all players"
        ++ (if access.allYears then
                ", up to year "

            else
                " for year "
           )
        ++ String.fromInt access.year
        ++ " ("
        ++ access.date
        ++ ")"
