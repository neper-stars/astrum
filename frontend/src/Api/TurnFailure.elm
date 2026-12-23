module Api.TurnFailure exposing
    ( TurnAttempt
    , TurnFailure
    , blockingPlayers
    )

{-| Report of a turn that could not be generated.

When some orders block Stars!, the server tries again with the orders of each
player alone to find who is responsible. Only managers can see this.

-}


{-| Why the current turn could not be generated.
-}
type alias TurnFailure =
    { year : Int
    , summary : String
    , attempts : List TurnAttempt
    }


{-| What happened when the server generated the turn with some orders.
-}
type alias TurnAttempt =
    { orders : String -- "all\_orders", "no\_orders" or "one\_player"
    , playerOrder : Maybe Int -- 0-indexed, only with the orders of one player
    , nickname : String
    , blocking : Bool
    , engineMessage : String -- text of the window Stars! was showing, if any
    , error : String -- other reason of the failure
    , screenshot : String -- PNG encoded in base64
    }


{-| Players (0-indexed) whose orders block the turn.
-}
blockingPlayers : TurnFailure -> List Int
blockingPlayers failure =
    failure.attempts
        |> List.filter .blocking
        |> List.filterMap .playerOrder
