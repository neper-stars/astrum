module View.Dialog.SessionBackup exposing (viewSessionBackupDialog)

{-| Warning for managers before they download the files of all players.
-}

import Html exposing (..)
import Html.Attributes exposing (..)
import Html.Events exposing (..)
import Msg exposing (Msg(..))
import Update.Server
import Update.Sessions


{-| Dialog to confirm the download of a session backup.
-}
viewSessionBackupDialog : String -> Html Msg
viewSessionBackupDialog sessionId =
    div [ class "confirm-dialog" ]
        [ div [ class "confirm-dialog__icon is-danger" ] [ text "!" ]
        , h2 [ class "confirm-dialog__title" ] [ text "Download Backup?" ]
        , p [ class "confirm-dialog__message" ]
            [ text "This backup contains the game files of all players. If you continue, all players will be informed that you accessed them: they get a message, and it stays visible in the game page." ]
        , div [ class "confirm-dialog__actions" ]
            [ button
                [ class "btn btn-secondary"
                , onClick (ServerMsg Update.Server.CloseDialog)
                ]
                [ text "Cancel" ]
            , button
                [ class "btn btn-danger"
                , onClick (SessionsMsg (Update.Sessions.DownloadSessionBackup sessionId))
                ]
                [ text "Download and Inform Players" ]
            ]
        ]
