module View.Dialog.UnblockTurn exposing (viewUnblockTurnDialog)

{-| Dialog for managers to unblock a turn that could not be generated.

Shows what happened with the orders of each player, and lets the manager discard
the orders of some of them.

-}

import Api.TurnFailure exposing (TurnAttempt)
import Html exposing (..)
import Html.Attributes exposing (..)
import Html.Events exposing (..)
import Model exposing (UnblockTurnForm)
import Msg exposing (Msg(..))
import Set exposing (Set)
import Update.Admin
import Update.Server
import View.Helpers exposing (viewFormError)


{-| Dialog for unblocking a turn.
-}
viewUnblockTurnDialog : UnblockTurnForm -> Html Msg
viewUnblockTurnDialog form =
    let
        retry =
            Set.isEmpty form.discardOrders
    in
    div [ class "unblock-turn-dialog" ]
        [ div [ class "dialog__header" ]
            [ h2 [ class "dialog__title" ] [ text ("Year " ++ String.fromInt form.failure.year ++ " is blocked") ]
            , button
                [ class "dialog__close"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "x" ]
            ]
        , div [ class "dialog__body" ]
            [ viewFormError form.error
            , p [ class "unblock-turn-dialog__summary" ] [ text form.failure.summary ]
            , p [ class "unblock-turn-dialog__hint" ]
                [ text "Select the players whose orders must be discarded. They will have to submit new orders, the others have nothing to do. Select nobody to try again with the same orders." ]
            , div [ class "unblock-turn-dialog__attempts" ]
                (List.map (viewAttempt form.discardOrders) form.failure.attempts)
            ]
        , div [ class "dialog__footer dialog__footer--right" ]
            [ button
                [ class "btn btn-secondary"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "Cancel" ]
            , button
                [ class
                    (if retry then
                        "btn btn-primary"

                     else
                        "btn btn-danger"
                    )
                , classList [ ( "btn-loading", form.submitting ) ]
                , onClick (AdminMsg Update.Admin.SubmitUnblockTurn)
                , disabled form.submitting
                ]
                [ text
                    (if retry then
                        "Try Again"

                     else
                        "Discard Orders"
                    )
                ]
            ]
        ]


{-| Show what happened with some orders. Players have a checkbox to discard theirs.
-}
viewAttempt : Set Int -> TurnAttempt -> Html Msg
viewAttempt discardOrders attempt =
    let
        title_ =
            case attempt.playerOrder of
                Just playerOrder ->
                    label [ class "unblock-turn-dialog__player" ]
                        [ input
                            [ type_ "checkbox"
                            , checked (Set.member playerOrder discardOrders)
                            , onClick (AdminMsg (Update.Admin.ToggleDiscardOrders playerOrder))
                            ]
                            []
                        , text (attempt.nickname ++ " (player " ++ String.fromInt (playerOrder + 1) ++ ")")
                        ]

                Nothing ->
                    span [ class "unblock-turn-dialog__player" ]
                        [ text
                            (if attempt.orders == "no_orders" then
                                "Without any orders"

                             else
                                "With all orders"
                            )
                        ]
    in
    div [ class "unblock-turn-dialog__attempt" ]
        [ div [ class "unblock-turn-dialog__attempt-header" ]
            [ title_
            , span
                [ class "unblock-turn-dialog__result"
                , classList [ ( "unblock-turn-dialog__result--blocking", attempt.blocking ) ]
                ]
                [ text
                    (if attempt.blocking then
                        "Blocking"

                     else
                        "OK"
                    )
                ]
            ]
        , viewUnlessEmpty attempt.engineMessage
            (\message -> div [ class "unblock-turn-dialog__message" ] [ text ("Stars! says: " ++ message) ])
        , viewUnlessEmpty attempt.error
            (\message -> div [ class "unblock-turn-dialog__message" ] [ text message ])
        , viewUnlessEmpty attempt.screenshot
            (\png ->
                details [ class "unblock-turn-dialog__screenshot" ]
                    [ summary [] [ text "Screenshot" ]
                    , img
                        [ src ("data:image/png;base64," ++ png)
                        , alt "Screen of Stars! on the server"
                        ]
                        []
                    ]
            )
        ]


viewUnlessEmpty : String -> (String -> Html Msg) -> Html Msg
viewUnlessEmpty value view =
    if String.isEmpty value then
        text ""

    else
        view value
