module Update.Rules exposing
    ( Msg(..)
    , update
    )

{-| Update handlers for rules dialog messages.

Handles rules dialog and all rule field updates.

-}

import Api.Encode as Encode
import Api.Rules exposing (Rules)
import Dict
import Model exposing (..)
import Ports
import Update.Helpers exposing (updateRules, updateRulesForm)


{-| Rules-specific messages.
-}
type Msg
    = OpenRulesDialog String Bool -- sessionId, rulesIsSet
    | GotRules String String (Result String Rules) -- serverUrl, sessionId, result
    | ChangeRules (Rules -> Rules)
    | SubmitRules
    | RulesSet String (Result String Rules) -- serverUrl, result


{-| Handle all Rules messages.
-}
update : Msg -> Model -> ( Model, Cmd Msg )
update msg model =
    case msg of
        OpenRulesDialog sessionId rulesIsSet ->
            handleOpenRulesDialog model sessionId rulesIsSet

        GotRules serverUrl sessionId result ->
            handleGotRules model serverUrl sessionId result

        ChangeRules change ->
            ( updateRules model change, Cmd.none )

        SubmitRules ->
            handleSubmitRules model

        RulesSet serverUrl result ->
            handleRulesSet model serverUrl result



-- =============================================================================
-- RULES DIALOG
-- =============================================================================


{-| Open rules dialog.
-}
handleOpenRulesDialog : Model -> String -> Bool -> ( Model, Cmd Msg )
handleOpenRulesDialog model sessionId rulesIsSet =
    case model.selectedServerUrl of
        Just serverUrl ->
            let
                currentData =
                    getServerData serverUrl model.serverData

                currentUserId =
                    case currentData.connectionState of
                        Connected info ->
                            Just info.userId

                        _ ->
                            Nothing

                isManager =
                    case ( currentUserId, getSessionById sessionId currentData.sessions ) of
                        ( Just userId, Just session ) ->
                            List.member userId session.managers

                        _ ->
                            False

                cachedRules =
                    Dict.get sessionId currentData.sessionRules

                ( initialForm, cmd ) =
                    case ( rulesIsSet, cachedRules ) of
                        ( True, Just rules ) ->
                            ( { sessionId = sessionId
                              , rules = rules
                              , isManager = isManager
                              , error = Nothing
                              , submitting = False
                              , loading = False
                              }
                            , Cmd.none
                            )

                        ( True, Nothing ) ->
                            ( { sessionId = sessionId
                              , rules = Api.Rules.defaultRules
                              , isManager = isManager
                              , error = Nothing
                              , submitting = False
                              , loading = True
                              }
                            , Ports.getRules (Encode.getRules serverUrl sessionId)
                            )

                        ( False, _ ) ->
                            ( { sessionId = sessionId
                              , rules = Api.Rules.defaultRules
                              , isManager = isManager
                              , error = Nothing
                              , submitting = False
                              , loading = False
                              }
                            , Cmd.none
                            )
            in
            ( { model | dialog = Just (RulesDialog initialForm) }
            , cmd
            )

        Nothing ->
            ( model, Cmd.none )


{-| Handle rules result.
-}
handleGotRules : Model -> String -> String -> Result String Rules -> ( Model, Cmd Msg )
handleGotRules model serverUrl sessionId result =
    case result of
        Ok rules ->
            ( { model
                | dialog =
                    case model.dialog of
                        Just (RulesDialog form) ->
                            Just (RulesDialog { form | rules = rules, loading = False })

                        other ->
                            other
                , serverData =
                    updateServerData serverUrl
                        (\sd ->
                            { sd
                                | sessionRules =
                                    Dict.insert sessionId rules sd.sessionRules
                            }
                        )
                        model.serverData
              }
            , Cmd.none
            )

        Err err ->
            ( updateRulesForm model (\f -> { f | error = Just err, loading = False })
            , Cmd.none
            )


{-| Submit rules.
-}
handleSubmitRules : Model -> ( Model, Cmd Msg )
handleSubmitRules model =
    case model.dialog of
        Just (RulesDialog form) ->
            case model.selectedServerUrl of
                Just serverUrl ->
                    ( updateRulesForm model (\f -> { f | submitting = True, error = Nothing })
                    , Ports.setRules (Encode.setRules serverUrl form.sessionId form.rules)
                    )

                Nothing ->
                    ( model, Cmd.none )

        _ ->
            ( model, Cmd.none )


{-| Handle rules set result.
-}
handleRulesSet : Model -> String -> Result String Rules -> ( Model, Cmd Msg )
handleRulesSet model serverUrl result =
    case ( result, model.dialog ) of
        ( Ok rules, Just (RulesDialog form) ) ->
            ( { model
                | dialog = Nothing
                , serverData =
                    updateServerData serverUrl
                        (\sd ->
                            { sd
                                | sessionRules =
                                    Dict.insert form.sessionId rules sd.sessionRules
                            }
                        )
                        model.serverData
              }
            , Ports.getSession (Encode.getSession serverUrl form.sessionId)
            )

        ( Ok _, _ ) ->
            ( { model | dialog = Nothing }
            , Cmd.none
            )

        ( Err err, _ ) ->
            ( updateRulesForm model (\f -> { f | submitting = False, error = Just err })
            , Cmd.none
            )
