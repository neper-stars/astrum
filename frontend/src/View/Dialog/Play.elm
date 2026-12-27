module View.Dialog.Play exposing (viewPlayDialog)

{-| The game client of the server, in a frame. It asks static/js/ports.js for its tokens.
-}

import Html exposing (..)
import Html.Attributes exposing (..)
import Html.Events exposing (onClick)
import Model exposing (PlayPage)
import Msg exposing (Msg(..))
import Update.Server


viewPlayDialog : PlayPage -> Html Msg
viewPlayDialog page =
    div [ class "stars-browser-dialog" ]
        [ div [ class "dialog__header stars-browser-dialog__header" ]
            [ h2 [ class "dialog__title" ] [ text "Stars!" ]
            , button [ class "dialog__close", onClick (ServerMsg Update.Server.CloseDialog) ] [ text "×" ]
            ]
        , div [ class "stars-browser-dialog__body" ]
            [ iframe
                [ id "stars-browser-iframe"
                , class "stars-browser-dialog__iframe"
                , title "Stars!"
                , src page.url
                , attribute "data-server-url" page.serverUrl

                -- It must not replace the page of Astrum
                , sandbox "allow-scripts allow-same-origin allow-downloads"
                ]
                []
            ]
        ]
