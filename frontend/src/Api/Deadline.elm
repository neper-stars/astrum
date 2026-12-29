module Api.Deadline exposing (Deadline, choices, describe, duration, passed, summary, waitsFor)

{-| The time that the players of a session have for each turn.

What happens to the players without orders when it has passed is chosen by the managers: AIs replace them, or
the turn waits.

-}

import Api.OrdersStatus as OrdersStatus exposing (OrdersStatus)


{-| Deadline of the turns of a session.
-}
type alias Deadline =
    { minutes : Int
    , replaceMissing : Bool
    , dueAt : String -- of the current turn, local time ready to display. Empty before the start of the game
    , missed : Bool -- it has passed and the turn waits
    }


{-| Durations to choose from, in minutes. 0 is for no deadline. The current one is always there.
-}
choices : Int -> List Int
choices current =
    let
        hour =
            60

        day =
            24 * hour

        usual =
            [ 0, hour, 3 * hour, 6 * hour, 12 * hour, day, 2 * day, 3 * day, 7 * day, 14 * day, 30 * day ]
    in
    if List.member current usual then
        usual

    else
        List.sort (current :: usual)


{-| Tell a number of minutes with the largest unit that fits.
-}
duration : Int -> String
duration minutes =
    let
        count number unit =
            if number == 1 then
                "1 " ++ unit

            else
                String.fromInt number ++ " " ++ unit ++ "s"
    in
    if minutes == 0 then
        "No deadline"

    else if modBy (24 * 60) minutes == 0 then
        count (minutes // (24 * 60)) "day"

    else if modBy 60 minutes == 0 then
        count (minutes // 60) "hour"

    else
        count minutes "minute"


{-| For the list of the sessions.
-}
summary : Deadline -> String
summary deadline =
    if deadline.missed then
        "Passed"

    else if String.isEmpty deadline.dueAt then
        duration deadline.minutes ++ " per turn"

    else
        deadline.dueAt


{-| For the page of the session.
-}
describe : Deadline -> String
describe deadline =
    (if String.isEmpty deadline.dueAt then
        ""

     else
        deadline.dueAt ++ ", "
    )
        ++ duration deadline.minutes
        ++ " per turn, then "
        ++ (if deadline.replaceMissing then
                "AIs replace missing players"

            else
                "the turn waits for the managers"
           )


{-| The players whose orders are missing.
-}
waitsFor : OrdersStatus -> List String
waitsFor status =
    OrdersStatus.expected status.players
        |> List.filter (not << .submitted)
        |> List.map .nickname


{-| Tell that a turn waits.
-}
passed : List String -> String
passed missing =
    if List.isEmpty missing then
        "The deadline has passed, and orders are missing."

    else
        "The deadline has passed. Orders are missing from " ++ String.join ", " missing ++ "."
