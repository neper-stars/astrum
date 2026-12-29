module Update.Deadline exposing
    ( Msg(..)
    , update
    )

{-| Update handlers for the deadline of the turns.
-}

import Api.Encode as Encode
import Api.Session exposing (Session)
import Model exposing (..)
import Ports


{-| Deadline messages.
-}
type Msg
    = OpenDeadlineDialog Session
    | SelectMinutes Int
    | SetReplaceMissing Bool
    | SubmitDeadline
    | DeadlineSet String (Result String ()) -- serverUrl, result


{-| Handle all deadline messages.
-}
update : Msg -> Model -> ( Model, Cmd Msg )
update msg model =
    case ( msg, model.dialog ) of
        ( OpenDeadlineDialog session, _ ) ->
            ( { model | dialog = Just (DeadlineDialog (emptyDeadlineForm session)) }, Cmd.none )

        ( SelectMinutes minutes, Just (DeadlineDialog form) ) ->
            ( { model | dialog = Just (DeadlineDialog { form | minutes = minutes }) }, Cmd.none )

        ( SetReplaceMissing replaceMissing, Just (DeadlineDialog form) ) ->
            ( { model | dialog = Just (DeadlineDialog { form | replaceMissing = replaceMissing }) }, Cmd.none )

        ( SubmitDeadline, Just (DeadlineDialog form) ) ->
            case model.selectedServerUrl of
                Just serverUrl ->
                    ( { model | dialog = Just (DeadlineDialog { form | submitting = True, error = Nothing }) }
                    , Ports.setDeadline
                        (Encode.setDeadline serverUrl form.sessionId { minutes = form.minutes, replaceMissing = form.replaceMissing })
                    )

                Nothing ->
                    ( model, Cmd.none )

        ( DeadlineSet serverUrl (Ok ()), Just (DeadlineDialog form) ) ->
            ( { model | dialog = Nothing }
            , Ports.getSession (Encode.getSession serverUrl form.sessionId)
            )

        ( DeadlineSet _ (Err err), Just (DeadlineDialog form) ) ->
            ( { model | dialog = Just (DeadlineDialog { form | submitting = False, error = Just err }) }, Cmd.none )

        ( DeadlineSet _ (Err err), _ ) ->
            ( { model | error = Just err }, Cmd.none )

        _ ->
            ( model, Cmd.none )
