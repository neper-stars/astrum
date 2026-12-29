module View.Dialog.Rules exposing (viewRulesDialog)

{-| Rules dialog for configuring game rules.
-}

import Html exposing (..)
import Html.Attributes exposing (..)
import Html.Events exposing (..)
import Model exposing (RulesForm)
import Msg exposing (Msg(..))
import Update.Rules
import Update.Server
import View.Helpers exposing (viewFormError)
import View.Rules


{-| Dialog for viewing or editing game rules.
-}
viewRulesDialog : RulesForm -> Html Msg
viewRulesDialog form =
    div [ class "rules-dialog" ]
        [ div [ class "dialog__header" ]
            [ h2 [ class "dialog__title" ]
                [ text
                    (if form.isManager then
                        "Configure Game Rules"

                     else
                        "Game Rules"
                    )
                ]
            , button
                [ class "dialog__close"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "x" ]
            ]
        , div [ class "dialog__body rules-dialog__body" ]
            [ viewFormError form.error
            , if form.loading then
                div [ class "loading" ]
                    [ div [ class "spinner" ] []
                    , text "Loading rules..."
                    ]

              else
                View.Rules.view { editable = form.isManager, change = RulesMsg << Update.Rules.ChangeRules } form.rules
            ]
        , div [ class "dialog__footer dialog__footer--right" ]
            [ button
                [ class "btn btn-secondary"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text
                    (if form.isManager then
                        "Cancel"

                     else
                        "Close"
                    )
                ]
            , if form.isManager then
                button
                    [ class "btn btn-primary"
                    , disabled form.submitting
                    , onClick (RulesMsg Update.Rules.SubmitRules)
                    ]
                    [ text
                        (if form.submitting then
                            "Saving..."

                         else
                            "Save Rules"
                        )
                    ]

              else
                text ""
            ]
        ]
