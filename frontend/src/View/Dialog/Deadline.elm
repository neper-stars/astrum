module View.Dialog.Deadline exposing (viewDeadlineDialog)

{-| Dialog for managers to limit the time that players have for each turn.
-}

import Api.Deadline as Deadline
import Html exposing (..)
import Html.Attributes exposing (..)
import Html.Events exposing (..)
import Model exposing (DeadlineForm)
import Msg exposing (Msg(..))
import Update.Deadline
import Update.Server
import View.Helpers exposing (viewFormError)


{-| Dialog for the deadline of the turns.
-}
viewDeadlineDialog : DeadlineForm -> Html Msg
viewDeadlineDialog form =
    div [ class "deadline-dialog" ]
        [ div [ class "dialog__header" ]
            [ h2 [ class "dialog__title" ] [ text "Deadline" ]
            , button
                [ class "dialog__close"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "x" ]
            ]
        , div [ class "dialog__body" ]
            [ viewFormError form.error
            , div [ class "form-group" ]
                [ label [ class "form-label", for "deadline-minutes" ] [ text "Time for each turn" ]
                , select
                    [ class "form-select"
                    , id "deadline-minutes"
                    , onInput (String.toInt >> Maybe.withDefault form.minutes >> Update.Deadline.SelectMinutes >> DeadlineMsg)
                    ]
                    (List.map (viewChoice form.minutes) (Deadline.choices form.current))
                , if form.started && form.minutes /= 0 then
                    p [ class "form-help" ] [ text "Players have all this time from now for the current turn." ]

                  else
                    text ""
                ]
            , if form.minutes == 0 then
                text ""

              else
                viewReplaceMissing form.replaceMissing
            ]
        , div [ class "dialog__footer dialog__footer--right" ]
            [ button
                [ class "btn btn-secondary"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "Cancel" ]
            , button
                [ class "btn btn-primary"
                , classList [ ( "btn-loading", form.submitting ) ]
                , onClick (DeadlineMsg Update.Deadline.SubmitDeadline)
                , disabled form.submitting
                ]
                [ text "Save" ]
            ]
        ]


viewChoice : Int -> Int -> Html Msg
viewChoice chosen minutes =
    option
        [ value (String.fromInt minutes)
        , selected (chosen == minutes)
        ]
        [ text (Deadline.duration minutes) ]


{-| What happens to the players without orders.
-}
viewReplaceMissing : Bool -> Html Msg
viewReplaceMissing replaceMissing =
    div [ class "form-group" ]
        [ label [ class "form-checkbox" ]
            [ input
                [ type_ "checkbox"
                , checked replaceMissing
                , onCheck (Update.Deadline.SetReplaceMissing >> DeadlineMsg)
                ]
                []
            , span [ class "form-checkbox__label" ] [ text "Replace missing players with AIs" ]
            ]
        , p [ class "form-help" ]
            [ text
                (if replaceMissing then
                    "After the deadline, an AI takes the place of each player without orders and the turn is generated. When nobody submitted orders, the turn waits for the managers."

                 else
                    "After the deadline, the turn waits for the managers: they replace missing players, give more time, or wait for the orders."
                )
            ]
        ]
