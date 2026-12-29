module UpdateTest exposing (..)

{-| Tests for the Update module.

These tests verify that session updates are correctly applied to the right server
and don't affect other servers' data.

-}

import Api.Deadline
import Api.OrdersStatus exposing (OrdersStatus)
import Api.Session exposing (Session, SessionState(..))
import Api.FileAccess
import Api.TurnFailure exposing (TurnFailure)
import Api.TurnFiles exposing (TurnFiles)
import Dict
import Api.Decode
import Expect
import Json.Decode
import Model exposing (..)
import Msg exposing (Msg(..))
import Set
import Test exposing (..)
import Time
import Update exposing (update)
import Update.Admin
import Update.Deadline
import Update.Notifications
import Update.Server
import Update.Sessions
import Update.SessionDetail
import Update.TurnFiles


{-| Test suite for update isolation between servers.
-}
suite : Test
suite =
    describe "Update Tests"
        [ sessionUpdateTests
        , turnFilesTests
        , ordersStatusTests
        , viewInvitedSessionTests
        , blockedTurnTests
        , deadlineTests
        , fileAccessTests
        , playTests
        , browserTests
        ]


{-| A page of the server itself has nothing to choose: it asks to sign in at once.
-}
browserTests : Test
browserTests =
    let
        neper =
            { url = "https://neper.test", name = "Neper", iconUrl = Nothing, hasCredentials = False, defaultUsername = Nothing, isConnected = False, order = 0 }

        started inBrowser =
            init { inBrowser = inBrowser }
                |> Tuple.first
                |> update (ServerMsg (Update.Server.GotServers (Ok [ neper ])))
                |> Tuple.first
    in
    describe "Host"
        [ test "in a browser, the only server is selected and asks to sign in" <|
            \_ ->
                started True
                    |> Expect.all
                        [ .selectedServerUrl >> Expect.equal (Just neper.url)
                        , .dialog >> Expect.equal (Just (ConnectDialog neper.url emptyConnectForm))
                        , .loading >> Expect.equal False
                        ]
        , test "the desktop application lets the user choose" <|
            \_ ->
                started False
                    |> Expect.all
                        [ .selectedServerUrl >> Expect.equal Nothing
                        , .dialog >> Expect.equal Nothing
                        ]
        ]


{-| The game client opens for the server that the user sees.
-}
playTests : Test
playTests =
    let
        opened result =
            update (TurnFilesMsg (Update.TurnFiles.PlayOpened result)) { modelWithTwoServers | selectedServerUrl = Just "https://a.test", dialog = Nothing, error = Nothing } |> Tuple.first
    in
    describe "Play"
        [ test "shows the page of the server" <|
            \_ ->
                (opened (Ok { serverUrl = "https://a.test", url = "https://a.test/play/?session=ring" })).dialog
                    |> Expect.equal (Just (PlayDialog { serverUrl = "https://a.test", url = "https://a.test/play/?session=ring" }))
        , test "not when another server is selected meanwhile" <|
            \_ ->
                (opened (Ok { serverUrl = "https://b.test", url = "https://b.test/play/?session=ring" })).dialog
                    |> Expect.equal Nothing
        , test "tells why it does not open" <|
            \_ ->
                (opened (Err "this server does not have the game client")).error
                    |> Expect.equal (Just "this server does not have the game client")
        ]


{-| Tests for session update isolation between servers.
-}
sessionUpdateTests : Test
sessionUpdateTests =
    describe "Session Updates"
        [ describe "GotFetchEndTime"
            [ test "updates sessions for the specified server only" <|
                \_ ->
                    let
                        -- Setup: model with two servers, each with different sessions
                        initialModel =
                            modelWithTwoServers

                        -- New sessions for serverA (removing session1, keeping session2)
                        newSessionsForServerA =
                            [ makeSession "session2" "Session Two" ]

                        -- Process GotFetchEndTime for serverA
                        ( updatedModel, _ ) =
                            update
                                (SessionsMsg (Update.Sessions.GotFetchEndTime "http://serverA" (Ok newSessionsForServerA) (Time.millisToPosix 1000)))
                                initialModel

                        -- Get sessions for each server
                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData
                    in
                    Expect.all
                        [ -- ServerA should have the new sessions
                          \_ ->
                            Expect.equal
                                (List.map .id serverAData.sessions)
                                [ "session2" ]
                        , -- ServerB should still have its original sessions (unchanged)
                          \_ ->
                            Expect.equal
                                (List.map .id serverBData.sessions)
                                [ "session3", "session4" ]
                        ]
                        ()
            , test "does not affect other server when receiving sessions" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- Completely new sessions for serverB
                        newSessionsForServerB =
                            [ makeSession "session5" "New Session" ]

                        ( updatedModel, _ ) =
                            update
                                (SessionsMsg (Update.Sessions.GotFetchEndTime "http://serverB" (Ok newSessionsForServerB) (Time.millisToPosix 1000)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData
                    in
                    Expect.all
                        [ -- ServerA should be completely unchanged
                          \_ ->
                            Expect.equal
                                (List.map .id serverAData.sessions)
                                [ "session1", "session2" ]
                        , -- ServerB should have the new sessions
                          \_ ->
                            Expect.equal
                                (List.map .id serverBData.sessions)
                                [ "session5" ]
                        ]
                        ()
            , test "handles session deletion via empty list" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- Empty sessions list (all deleted) for serverA
                        ( updatedModel, _ ) =
                            update
                                (SessionsMsg (Update.Sessions.GotFetchEndTime "http://serverA" (Ok []) (Time.millisToPosix 1000)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData
                    in
                    Expect.all
                        [ -- ServerA should have no sessions
                          \_ ->
                            Expect.equal serverAData.sessions []
                        , -- ServerB should still have its sessions
                          \_ ->
                            Expect.equal
                                (List.map .id serverBData.sessions)
                                [ "session3", "session4" ]
                        ]
                        ()
            , test "updates fetch result for correct server" <|
                \_ ->
                    let
                        -- Setup model with fetch start time for serverA
                        initialModel =
                            { modelWithTwoServers
                                | serverData =
                                    updateServerData "http://serverA"
                                        (\sd -> { sd | fetchStartTime = Just 500 })
                                        modelWithTwoServers.serverData
                            }

                        newSessions =
                            [ makeSession "s1" "S1", makeSession "s2" "S2", makeSession "s3" "S3" ]

                        ( updatedModel, _ ) =
                            update
                                (SessionsMsg (Update.Sessions.GotFetchEndTime "http://serverA" (Ok newSessions) (Time.millisToPosix 1000)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData
                    in
                    Expect.all
                        [ -- ServerA should have fetch result
                          \_ ->
                            Expect.equal
                                serverAData.lastFetchResult
                                (Just { sessionCount = 3, durationMs = 500 })
                        , -- ServerB should have no fetch result
                          \_ ->
                            Expect.equal serverBData.lastFetchResult Nothing
                        ]
                        ()
            ]
        , describe "GotSessions routing"
            [ test "GotSessions forwards to GotFetchEndTime with correct serverUrl" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- GotSessions should create a command (Task) but not update model directly
                        ( updatedModel, _ ) =
                            update
                                (SessionsMsg (Update.Sessions.GotSessions "http://serverA" (Ok [ makeSession "new" "New" ])))
                                initialModel
                    in
                    -- Model should be unchanged (GotSessions just forwards via Task)
                    Expect.equal updatedModel initialModel
            ]
        , describe "Three connections to same server (different users)"
            [ test "private session update only affects connections that can see it" <|
                \_ ->
                    let
                        -- Scenario: 3 connections to same server, different users
                        -- - conn1 (userA): sees private session "private1"
                        -- - conn2 (userB): sees private session "private1"
                        -- - conn3 (userC): does NOT see "private1" (not a member)
                        initialModel =
                            modelWithThreeConnections

                        -- Private session is modified - only conn1 and conn2 receive updates
                        -- Simulate: conn1 receives updated sessions (private1 renamed)
                        ( afterConn1Update, _ ) =
                            update
                                (SessionsMsg
                                    (Update.Sessions.GotFetchEndTime "http://server:8080/userA"
                                        (Ok
                                            [ makeSession "public1" "Public Session"
                                            , makeSession "private1" "Private Session MODIFIED"
                                            ]
                                        )
                                        (Time.millisToPosix 1000)
                                    )
                                )
                                initialModel

                        -- Simulate: conn2 receives updated sessions (private1 renamed)
                        ( afterConn2Update, _ ) =
                            update
                                (SessionsMsg
                                    (Update.Sessions.GotFetchEndTime "http://server:8080/userB"
                                        (Ok
                                            [ makeSession "public1" "Public Session"
                                            , makeSession "private1" "Private Session MODIFIED"
                                            ]
                                        )
                                        (Time.millisToPosix 1000)
                                    )
                                )
                                afterConn1Update

                        -- conn3 receives NO update (user not member of private session)
                        -- So we don't call update for conn3
                        conn1Data =
                            getServerData "http://server:8080/userA" afterConn2Update.serverData

                        conn2Data =
                            getServerData "http://server:8080/userB" afterConn2Update.serverData

                        conn3Data =
                            getServerData "http://server:8080/userC" afterConn2Update.serverData
                    in
                    Expect.all
                        [ -- conn1 should see the modified private session
                          \_ ->
                            Expect.equal
                                (List.map .name conn1Data.sessions)
                                [ "Public Session", "Private Session MODIFIED" ]
                        , -- conn2 should also see the modified private session
                          \_ ->
                            Expect.equal
                                (List.map .name conn2Data.sessions)
                                [ "Public Session", "Private Session MODIFIED" ]
                        , -- conn3 should still have original sessions (no private1)
                          \_ ->
                            Expect.equal
                                (List.map .name conn3Data.sessions)
                                [ "Public Session" ]
                        ]
                        ()
            , test "private session deletion only affects connections that could see it" <|
                \_ ->
                    let
                        initialModel =
                            modelWithThreeConnections

                        -- Private session is deleted - only conn1 and conn2 receive updates
                        -- Simulate: conn1 receives sessions without private1
                        ( afterConn1Update, _ ) =
                            update
                                (SessionsMsg
                                    (Update.Sessions.GotFetchEndTime "http://server:8080/userA"
                                        (Ok [ makeSession "public1" "Public Session" ])
                                        (Time.millisToPosix 1000)
                                    )
                                )
                                initialModel

                        -- Simulate: conn2 receives sessions without private1
                        ( afterConn2Update, _ ) =
                            update
                                (SessionsMsg
                                    (Update.Sessions.GotFetchEndTime "http://server:8080/userB"
                                        (Ok [ makeSession "public1" "Public Session" ])
                                        (Time.millisToPosix 1000)
                                    )
                                )
                                afterConn1Update

                        -- conn3 receives NO notification (wasn't member, can't see deletion)
                        conn1Data =
                            getServerData "http://server:8080/userA" afterConn2Update.serverData

                        conn2Data =
                            getServerData "http://server:8080/userB" afterConn2Update.serverData

                        conn3Data =
                            getServerData "http://server:8080/userC" afterConn2Update.serverData
                    in
                    Expect.all
                        [ -- conn1 should no longer have the private session
                          \_ ->
                            Expect.equal
                                (List.map .id conn1Data.sessions)
                                [ "public1" ]
                        , -- conn2 should no longer have the private session
                          \_ ->
                            Expect.equal
                                (List.map .id conn2Data.sessions)
                                [ "public1" ]
                        , -- conn3 still has only public session (unchanged)
                          \_ ->
                            Expect.equal
                                (List.map .id conn3Data.sessions)
                                [ "public1" ]
                        ]
                        ()
            ]
        ]


{-| Tests for turn files update isolation between servers.
-}
turnFilesTests : Test
turnFilesTests =
    describe "Turn Files Updates"
        [ describe "GotTurnFiles"
            [ test "stores turn files for the specified server only" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        turnFiles =
                            makeTurnFiles "session1" 2400

                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotTurnFiles "http://serverA" (Ok turnFiles)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverATurns =
                            Dict.get "session1" serverAData.sessionTurns
                                |> Maybe.andThen (Dict.get 2400)

                        serverBTurns =
                            Dict.get "session1" serverBData.sessionTurns
                    in
                    Expect.all
                        [ -- ServerA should have the turn files cached
                          \_ ->
                            Expect.equal (Maybe.map .year serverATurns) (Just 2400)
                        , -- ServerB should have no turn files for this session
                          \_ ->
                            Expect.equal serverBTurns Nothing
                        ]
                        ()
            , test "stores turn files for non-selected server" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        turnFiles =
                            makeTurnFiles "session3" 2401

                        -- ServerB is NOT selected, but we receive turn files for it
                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotTurnFiles "http://serverB" (Ok turnFiles)))
                                initialModel

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverBTurns =
                            Dict.get "session3" serverBData.sessionTurns
                                |> Maybe.andThen (Dict.get 2401)
                    in
                    -- Should still store the turn files even though serverB is not selected
                    Expect.equal (Maybe.map .year serverBTurns) (Just 2401)
            ]
        , describe "GotLatestTurn"
            [ test "stores latest turn for the specified server only" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        turnFiles =
                            makeTurnFiles "session1" 2402

                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotLatestTurn "http://serverA" (Ok turnFiles)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverATurns =
                            Dict.get "session1" serverAData.sessionTurns
                                |> Maybe.andThen (Dict.get 2402)

                        serverBTurns =
                            Dict.get "session1" serverBData.sessionTurns
                    in
                    Expect.all
                        [ \_ -> Expect.equal (Maybe.map .year serverATurns) (Just 2402)
                        , \_ -> Expect.equal serverBTurns Nothing
                        ]
                        ()
            , test "stores latest turn for non-selected server" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        turnFiles =
                            makeTurnFiles "session3" 2403

                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotLatestTurn "http://serverB" (Ok turnFiles)))
                                initialModel

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverBTurns =
                            Dict.get "session3" serverBData.sessionTurns
                                |> Maybe.andThen (Dict.get 2403)
                    in
                    Expect.equal (Maybe.map .year serverBTurns) (Just 2403)
            ]
        ]


{-| Tests for orders status update isolation between servers.
-}
ordersStatusTests : Test
ordersStatusTests =
    describe "Orders Status Updates"
        [ describe "GotOrdersStatus"
            [ test "stores orders status for the specified server only" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        ordersStatus =
                            makeOrdersStatus "session1" 2400

                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotOrdersStatus "http://serverA" (Ok ordersStatus)))
                                initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverAOrders =
                            Dict.get "session1" serverAData.sessionOrdersStatus
                                |> Maybe.andThen (Dict.get 2400)

                        serverBOrders =
                            Dict.get "session1" serverBData.sessionOrdersStatus
                    in
                    Expect.all
                        [ -- ServerA should have the orders status cached
                          \_ ->
                            Expect.equal (Maybe.map .pendingYear serverAOrders) (Just 2400)
                        , -- ServerB should have no orders status for this session
                          \_ ->
                            Expect.equal serverBOrders Nothing
                        ]
                        ()
            , test "stores orders status for non-selected server" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        ordersStatus =
                            makeOrdersStatus "session3" 2401

                        -- ServerB is NOT selected, but we receive orders status for it
                        ( updatedModel, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotOrdersStatus "http://serverB" (Ok ordersStatus)))
                                initialModel

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        serverBOrders =
                            Dict.get "session3" serverBData.sessionOrdersStatus
                                |> Maybe.andThen (Dict.get 2401)
                    in
                    -- Should still store the orders status even though serverB is not selected
                    Expect.equal (Maybe.map .pendingYear serverBOrders) (Just 2401)
            , test "three servers: turn notification updates correct server only" <|
                \_ ->
                    let
                        -- Simulate the bug scenario: 3 connections, turn ready notification
                        initialModel =
                            modelWithThreeConnections

                        ordersStatus =
                            makeOrdersStatus "session1" 2400

                        -- userA receives the orders status
                        ( afterUserA, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotOrdersStatus "http://server:8080/userA" (Ok ordersStatus)))
                                initialModel

                        -- userB receives the orders status
                        ( afterUserB, _ ) =
                            update
                                (TurnFilesMsg (Update.TurnFiles.GotOrdersStatus "http://server:8080/userB" (Ok ordersStatus)))
                                afterUserA

                        conn1Data =
                            getServerData "http://server:8080/userA" afterUserB.serverData

                        conn2Data =
                            getServerData "http://server:8080/userB" afterUserB.serverData

                        conn3Data =
                            getServerData "http://server:8080/userC" afterUserB.serverData

                        conn1Orders =
                            Dict.get "session1" conn1Data.sessionOrdersStatus
                                |> Maybe.andThen (Dict.get 2400)

                        conn2Orders =
                            Dict.get "session1" conn2Data.sessionOrdersStatus
                                |> Maybe.andThen (Dict.get 2400)

                        conn3Orders =
                            Dict.get "session1" conn3Data.sessionOrdersStatus
                    in
                    Expect.all
                        [ -- conn1 (userA) should have orders status
                          \_ ->
                            Expect.equal (Maybe.map .pendingYear conn1Orders) (Just 2400)
                        , -- conn2 (userB) should have orders status
                          \_ ->
                            Expect.equal (Maybe.map .pendingYear conn2Orders) (Just 2400)
                        , -- conn3 (userC) should NOT have orders status (didn't receive notification)
                          \_ ->
                            Expect.equal conn3Orders Nothing
                        ]
                        ()
            ]
        ]


{-| Tests for ViewInvitedSession and GotSession upsert behavior.
-}
viewInvitedSessionTests : Test
viewInvitedSessionTests =
    describe "ViewInvitedSession and GotSession"
        [ describe "ViewInvitedSession"
            [ test "sets pendingViewSessionId and closes dialog" <|
                \_ ->
                    let
                        initialModel =
                            let
                                ( base, _ ) =
                                    init { inBrowser = False }
                            in
                            { base
                                | selectedServerUrl = Just "http://serverA"
                                , dialog = Just InvitationsDialog
                            }

                        ( updatedModel, _ ) =
                            update (SessionDetailMsg (Update.SessionDetail.ViewInvitedSession "invited-session")) initialModel
                    in
                    Expect.all
                        [ \_ -> Expect.equal updatedModel.pendingViewSessionId (Just "invited-session")
                        , \_ -> Expect.equal updatedModel.dialog Nothing
                        ]
                        ()
            , test "does nothing when no server selected" <|
                \_ ->
                    let
                        ( initialModel, _ ) =
                            init { inBrowser = False }

                        modelWithDialog =
                            { initialModel | dialog = Just InvitationsDialog }

                        ( updatedModel, _ ) =
                            update (SessionDetailMsg (Update.SessionDetail.ViewInvitedSession "invited-session")) modelWithDialog
                    in
                    Expect.all
                        [ \_ -> Expect.equal updatedModel.pendingViewSessionId Nothing
                        , \_ -> Expect.equal updatedModel.dialog (Just InvitationsDialog)
                        ]
                        ()
            ]
        , describe "GotSession upsert"
            [ test "updates existing session in list for correct server" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- Update session1 with new name
                        updatedSession =
                            makeSession "session1" "Updated Session One"

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverA" (Ok updatedSession))) initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData

                        session1 =
                            List.filter (\s -> s.id == "session1") serverAData.sessions
                                |> List.head
                    in
                    Expect.all
                        [ -- Session name should be updated
                          \_ -> Expect.equal (Maybe.map .name session1) (Just "Updated Session One")
                        , -- Session count should remain the same (2 sessions)
                          \_ -> Expect.equal (List.length serverAData.sessions) 2
                        , -- ServerB should be unchanged
                          \_ -> Expect.equal (List.length serverBData.sessions) 2
                        ]
                        ()
            , test "adds new session to list when not found" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- New session that doesn't exist
                        newSession =
                            makeSession "new-session" "Brand New Session"

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverA" (Ok newSession))) initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        hasNewSession =
                            List.any (\s -> s.id == "new-session") serverAData.sessions
                    in
                    Expect.all
                        [ -- New session should be added
                          \_ -> Expect.equal hasNewSession True
                        , -- Session count should increase (2 -> 3 sessions)
                          \_ -> Expect.equal (List.length serverAData.sessions) 3
                        ]
                        ()
            , test "adds session to correct server even when not selected" <|
                \_ ->
                    let
                        initialModel =
                            modelWithTwoServers

                        -- New session for serverB (not selected)
                        newSession =
                            makeSession "new-session" "Brand New Session"

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverB" (Ok newSession))) initialModel

                        serverAData =
                            getServerData "http://serverA" updatedModel.serverData

                        serverBData =
                            getServerData "http://serverB" updatedModel.serverData
                    in
                    Expect.all
                        [ -- ServerA should be unchanged (still 2 sessions)
                          \_ -> Expect.equal (List.length serverAData.sessions) 2
                        , -- ServerB should have the new session (2 -> 3 sessions)
                          \_ -> Expect.equal (List.length serverBData.sessions) 3
                        , -- New session should be in serverB
                          \_ -> Expect.equal (List.any (\s -> s.id == "new-session") serverBData.sessions) True
                        ]
                        ()
            , test "opens session detail when pendingViewSessionId matches and server is selected" <|
                \_ ->
                    let
                        initialModel =
                            let
                                base =
                                    modelWithTwoServers
                            in
                            { base
                                | pendingViewSessionId = Just "new-session"
                                , sessionDetail = Nothing
                            }

                        newSession =
                            makeSession "new-session" "Fetched Session"

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverA" (Ok newSession))) initialModel
                    in
                    Expect.all
                        [ -- Session detail should be opened (serverA is selected)
                          \_ ->
                            Expect.equal
                                (Maybe.map .sessionId updatedModel.sessionDetail)
                                (Just "new-session")
                        , -- pendingViewSessionId should be cleared
                          \_ -> Expect.equal updatedModel.pendingViewSessionId Nothing
                        ]
                        ()
            , test "does not open session detail when server is not selected" <|
                \_ ->
                    let
                        initialModel =
                            let
                                base =
                                    modelWithTwoServers
                            in
                            { base
                                | pendingViewSessionId = Just "new-session"
                                , sessionDetail = Nothing
                            }

                        newSession =
                            makeSession "new-session" "Fetched Session"

                        -- Session comes from serverB but serverA is selected
                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverB" (Ok newSession))) initialModel
                    in
                    Expect.all
                        [ -- Session detail should NOT be opened (wrong server)
                          \_ -> Expect.equal updatedModel.sessionDetail Nothing
                        , -- pendingViewSessionId should NOT be cleared (waiting for correct server)
                          \_ -> Expect.equal updatedModel.pendingViewSessionId (Just "new-session")
                        , -- Session should still be added to serverB
                          \_ ->
                            Expect.equal
                                (List.any (\s -> s.id == "new-session")
                                    (getServerData "http://serverB" updatedModel.serverData).sessions
                                )
                                True
                        ]
                        ()
            , test "does not open session detail when pendingViewSessionId doesn't match" <|
                \_ ->
                    let
                        initialModel =
                            let
                                base =
                                    modelWithTwoServers
                            in
                            { base
                                | pendingViewSessionId = Just "other-session"
                                , sessionDetail = Nothing
                            }

                        newSession =
                            makeSession "session1" "Updated Session"

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverA" (Ok newSession))) initialModel
                    in
                    Expect.all
                        [ -- Session detail should NOT be opened
                          \_ -> Expect.equal updatedModel.sessionDetail Nothing
                        , -- pendingViewSessionId should NOT be cleared (different session)
                          \_ -> Expect.equal updatedModel.pendingViewSessionId (Just "other-session")
                        ]
                        ()
            , test "clears pendingViewSessionId on error" <|
                \_ ->
                    let
                        initialModel =
                            let
                                base =
                                    modelWithTwoServers
                            in
                            { base | pendingViewSessionId = Just "some-session" }

                        ( updatedModel, _ ) =
                            update (SessionsMsg (Update.Sessions.GotSession "http://serverA" (Err "Session not found"))) initialModel
                    in
                    Expect.equal updatedModel.pendingViewSessionId Nothing
            ]
        ]



-- =============================================================================
-- TEST FIXTURES
-- =============================================================================


{-| Create a model with two servers, each having different sessions.
-}
modelWithTwoServers : Model
modelWithTwoServers =
    let
        ( baseModel, _ ) =
            init { inBrowser = False }

        serverAData =
            { emptyServerData
                | sessions =
                    [ makeSession "session1" "Session One"
                    , makeSession "session2" "Session Two"
                    ]
                , connectionState = Connected { username = "userA", userId = "userA-id", isManager = False, serialKey = "" }
            }

        serverBData =
            { emptyServerData
                | sessions =
                    [ makeSession "session3" "Session Three"
                    , makeSession "session4" "Session Four"
                    ]
                , connectionState = Connected { username = "userB", userId = "userB-id", isManager = False, serialKey = "" }
            }
    in
    { baseModel
        | serverData =
            Dict.empty
                |> Dict.insert "http://serverA" serverAData
                |> Dict.insert "http://serverB" serverBData
        , selectedServerUrl = Just "http://serverA"
    }


{-| Create a model with three connections to the same server (different users).

Simulates:

  - conn1 (userA): sees public1 + private1
  - conn2 (userB): sees public1 + private1
  - conn3 (userC): sees only public1 (not member of private1)

-}
modelWithThreeConnections : Model
modelWithThreeConnections =
    let
        ( baseModel, _ ) =
            init { inBrowser = False }

        -- userA and userB can see the private session
        conn1Data =
            { emptyServerData
                | sessions =
                    [ makeSession "public1" "Public Session"
                    , makeSession "private1" "Private Session"
                    ]
                , connectionState = Connected { username = "userA", userId = "userA-id", isManager = False, serialKey = "" }
            }

        conn2Data =
            { emptyServerData
                | sessions =
                    [ makeSession "public1" "Public Session"
                    , makeSession "private1" "Private Session"
                    ]
                , connectionState = Connected { username = "userB", userId = "userB-id", isManager = False, serialKey = "" }
            }

        -- userC cannot see the private session (not a member)
        conn3Data =
            { emptyServerData
                | sessions =
                    [ makeSession "public1" "Public Session"
                    ]
                , connectionState = Connected { username = "userC", userId = "userC-id", isManager = False, serialKey = "" }
            }
    in
    { baseModel
        | serverData =
            Dict.empty
                |> Dict.insert "http://server:8080/userA" conn1Data
                |> Dict.insert "http://server:8080/userB" conn2Data
                |> Dict.insert "http://server:8080/userC" conn3Data
        , selectedServerUrl = Just "http://server:8080/userA"
    }


{-| Create a minimal session for testing.
-}
makeSession : String -> String -> Session
makeSession id name =
    { id = id
    , name = name
    , isPublic = True
    , members = []
    , managers = []
    , state = Pending
    , rulesIsSet = False
    , players = []
    , pendingInvitation = False
    , deadline = Nothing
    }


{-| Create minimal turn files for testing.
-}
makeTurnFiles : String -> Int -> TurnFiles
makeTurnFiles sessionId year =
    { sessionId = sessionId
    , year = year
    , universe = "universe-data"
    , turn = "turn-data"
    }


{-| Create minimal orders status for testing.
-}
makeOrdersStatus : String -> Int -> OrdersStatus
makeOrdersStatus sessionId year =
    { sessionId = sessionId
    , pendingYear = year
    , players = []
    }


{-| Tests for the deadline of the turns.
-}
deadlineTests : Test
deadlineTests =
    let
        serverUrl =
            "http://serverA"

        send msg model =
            Tuple.first (update (DeadlineMsg msg) model)

        plain =
            makeSession "session1" "Ring"

        limited =
            { plain | deadline = Just { minutes = 90, replaceMissing = True, dueAt = "2026-12-30 18:00", missed = False } }

        open session =
            { modelWithTwoServers | selectedServerUrl = Just serverUrl }
                |> send (Update.Deadline.OpenDeadlineDialog session)

        chosen model =
            case model.dialog of
                Just (DeadlineDialog form) ->
                    Just ( form.minutes, form.replaceMissing, form.error )

                _ ->
                    Nothing

        player nickname isBot submitted =
            { playerOrder = 0, nickname = nickname, isBot = isBot, isAI = nickname == "sam", submitted = submitted }
    in
    describe "Deadline"
        [ test "the dialog starts with what the session has" <|
            \_ ->
                ( chosen (open plain), chosen (open limited) )
                    |> Expect.equal ( Just ( 0, False, Nothing ), Just ( 90, True, Nothing ) )
        , test "an unusual time stays among the choices" <|
            \_ ->
                ( List.member 90 (Api.Deadline.choices 90), List.member 90 (Api.Deadline.choices 0) )
                    |> Expect.equal ( True, False )
        , test "the dialog closes when it is saved" <|
            \_ ->
                open plain
                    |> send (Update.Deadline.SelectMinutes 1440)
                    |> send (Update.Deadline.SetReplaceMissing True)
                    |> send Update.Deadline.SubmitDeadline
                    |> send (Update.Deadline.DeadlineSet serverUrl (Ok ()))
                    |> .dialog
                    |> Expect.equal Nothing
        , test "it stays open with the error of the server" <|
            \_ ->
                open plain
                    |> send (Update.Deadline.SelectMinutes 1440)
                    |> send (Update.Deadline.DeadlineSet serverUrl (Err "no"))
                    |> chosen
                    |> Expect.equal (Just ( 1440, False, Just "no" ))
        , test "durations are told with their largest unit" <|
            \_ ->
                List.map Api.Deadline.duration [ 0, 45, 60, 90, 720, 1440, 10080 ]
                    |> Expect.equal [ "No deadline", "45 minutes", "1 hour", "90 minutes", "12 hours", "1 day", "7 days" ]
        , test "the turn waits for the humans without orders" <|
            \_ ->
                { sessionId = "session1", pendingYear = 2410, players = [ player "merry" False False, player "gollum" False True, player "Bot" True False, player "sam" False False ] }
                    |> Api.Deadline.waitsFor
                    |> Expect.equal [ "merry" ]
        , test "the session of the backend is decoded" <|
            \_ ->
                [ """{"id":"a","name":"b","isPublic":true,"deadline":null}"""
                , """{"id":"a","name":"b","isPublic":true,"deadline":{"minutes":90,"replaceMissing":true,"dueAt":"","missed":false}}"""
                ]
                    |> List.map (Json.Decode.decodeString Api.Decode.session >> Result.map (.deadline >> Maybe.map Api.Deadline.summary))
                    |> Expect.equal [ Ok Nothing, Ok (Just "90 minutes per turn") ]
        ]


{-| Tests for managers unblocking a turn.
-}
blockedTurnTests : Test
blockedTurnTests =
    let
        serverUrl =
            "http://serverA"

        failure : TurnFailure
        failure =
            { year = 2400
            , summary = "Blocking: merry (player 1). Passing: gollum (player 2)."
            , attempts =
                [ attempt "all_orders" Nothing True
                , attempt "no_orders" Nothing False
                , attempt "one_player" (Just 0) True
                , attempt "one_player" (Just 1) False
                ]
            }

        attempt orders playerOrder blocking =
            { orders = orders
            , playerOrder = playerOrder
            , nickname = ""
            , blocking = blocking
            , engineMessage = ""
            , error = ""
            , screenshot = ""
            }

        send msg model =
            Tuple.first (update msg model)

        blockedModel =
            { modelWithTwoServers | selectedServerUrl = Just serverUrl }
                |> send (AdminMsg (Update.Admin.GotTurnFailure serverUrl "session1" (Ok (Just failure))))

        failureOf url model =
            Dict.get "session1" (getServerData url model.serverData).sessionTurnFailures

        discardOrders model =
            case model.dialog of
                Just (UnblockTurnDialog form) ->
                    Just (Set.toList form.discardOrders)

                _ ->
                    Nothing

        openDialog =
            send (AdminMsg (Update.Admin.OpenUnblockTurnDialog "session1" failure))
    in
    describe "Blocked turns"
        [ test "the failure is stored for its server only" <|
            \_ ->
                ( failureOf serverUrl blockedModel, failureOf "http://serverB" blockedModel )
                    |> Expect.equal ( Just failure, Nothing )
        , test "it is forgotten when the turn is ready" <|
            \_ ->
                blockedModel
                    |> send (NotificationsMsg (Update.Notifications.NotificationSessionTurn serverUrl "session1" "ready" (Just 2401)))
                    |> failureOf serverUrl
                    |> Expect.equal Nothing
        , test "it is forgotten when another manager unblocks the turn" <|
            \_ ->
                blockedModel
                    |> send (NotificationsMsg (Update.Notifications.NotificationTurnFailure serverUrl "session1" "deleted"))
                    |> failureOf serverUrl
                    |> Expect.equal Nothing
        , test "the blocking players are selected first" <|
            \_ ->
                openDialog blockedModel
                    |> discardOrders
                    |> Expect.equal (Just [ 0 ])
        , test "players can be selected and unselected" <|
            \_ ->
                openDialog blockedModel
                    |> send (AdminMsg (Update.Admin.ToggleDiscardOrders 0))
                    |> send (AdminMsg (Update.Admin.ToggleDiscardOrders 1))
                    |> discardOrders
                    |> Expect.equal (Just [ 1 ])
        , test "the dialog closes when the turn is unblocked" <|
            \_ ->
                let
                    model =
                        openDialog blockedModel
                            |> send (AdminMsg Update.Admin.SubmitUnblockTurn)
                            |> send (AdminMsg (Update.Admin.UnblockTurnResult serverUrl (Ok ())))
                in
                ( model.dialog, failureOf serverUrl model )
                    |> Expect.equal ( Nothing, Nothing )
        , test "the dialog stays open with the error of the server" <|
            \_ ->
                openDialog blockedModel
                    |> send (AdminMsg (Update.Admin.UnblockTurnResult serverUrl (Err "this turn is not blocked")))
                    |> discardOrders
                    |> Expect.equal (Just [ 0 ])
        , test "the report of the backend is decoded" <|
            \_ ->
                """{"year":2400,"summary":"s","attempts":[{"orders":"no_orders","nickname":"","blocking":false,"engineMessage":"","error":"","screenshot":""},{"orders":"one_player","playerOrder":0,"nickname":"merry","blocking":true,"engineMessage":"corrupt","error":"","screenshot":"UE5H"}]}"""
                    |> Json.Decode.decodeString Api.Decode.turnFailure
                    |> Result.map (\f -> ( Api.TurnFailure.blockingPlayers f, List.map .playerOrder f.attempts ))
                    |> Expect.equal (Ok ( [ 0 ], [ Nothing, Just 0 ] ))
        ]


{-| Tests for managers downloading the files of all players.
-}
fileAccessTests : Test
fileAccessTests =
    let
        serverUrl =
            "http://serverA"

        send msg model =
            Tuple.first (update (SessionsMsg msg) model)

        access =
            { nickname = "merry", year = 2400, allYears = False, date = "2026-12-24 10:00" }

        start =
            { modelWithTwoServers | selectedServerUrl = Just serverUrl }

        accessesOf url model =
            Dict.get "session1" (getServerData url model.serverData).sessionFileAccesses
    in
    describe "Files of all players"
        [ test "the manager is warned first" <|
            \_ ->
                start
                    |> send (Update.Sessions.OpenSessionBackupDialog "session1")
                    |> .dialog
                    |> Expect.equal (Just (SessionBackupDialog "session1"))
        , test "the warning closes when the download starts" <|
            \_ ->
                start
                    |> send (Update.Sessions.OpenSessionBackupDialog "session1")
                    |> send (Update.Sessions.DownloadSessionBackup "session1")
                    |> .dialog
                    |> Expect.equal Nothing
        , test "accesses are stored for their server only" <|
            \_ ->
                let
                    model =
                        send (Update.Sessions.GotFileAccesses serverUrl "session1" (Ok [ access ])) start
                in
                ( accessesOf serverUrl model, accessesOf "http://serverB" model )
                    |> Expect.equal ( Just [ access ], Nothing )
        , test "an older server is not an error" <|
            \_ ->
                send (Update.Sessions.GotFileAccesses serverUrl "session1" (Err "not found")) start
                    |> .error
                    |> Expect.equal start.error
        , test "the answer of the backend is decoded and described" <|
            \_ ->
                """[{"nickname":"merry","year":2400,"allYears":false,"date":"2026-12-24 10:00"},{"nickname":"admin","year":2401,"allYears":true,"date":"d"}]"""
                    |> Json.Decode.decodeString Api.Decode.fileAccessList
                    |> Result.map (List.map Api.FileAccess.describe)
                    |> Expect.equal
                        (Ok
                            [ "merry downloaded the files of all players for year 2400 (2026-12-24 10:00)"
                            , "admin downloaded the files of all players, up to year 2401 (d)"
                            ]
                        )
        ]
