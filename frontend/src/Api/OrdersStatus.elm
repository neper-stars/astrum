module Api.OrdersStatus exposing (OrdersStatus, PlayerOrderStatus, expected)

{-| Order submission status for the pending turn.

Shows which players have submitted their orders for the current pending year.

-}


{-| Order status for all players in a session's pending turn.
-}
type alias OrdersStatus =
    { sessionId : String
    , pendingYear : Int
    , players : List PlayerOrderStatus
    }


{-| Order submission status for a single player.
-}
type alias PlayerOrderStatus =
    { playerOrder : Int
    , nickname : String
    , isBot : Bool
    , isAI : Bool -- an AI plays instead of this human
    , submitted : Bool
    }


{-| The players who have to submit orders: the others are played by the server.
-}
expected : List PlayerOrderStatus -> List PlayerOrderStatus
expected =
    List.filter (\player -> not player.isBot && not player.isAI)
