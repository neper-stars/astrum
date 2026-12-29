module Api.Rules exposing (Rules, decoder, defaultRules)

{-| Game rules/ruleset type for Stars! sessions.

This defines the universe configuration, game options, and victory conditions.

-}

import Api.Density as Density exposing (Density)
import Api.StartingDistance as StartingDistance exposing (StartingDistance)
import Api.UniverseSize as UniverseSize exposing (UniverseSize)
import Json.Decode as D exposing (Decoder)
import Json.Decode.Pipeline exposing (optional)


{-| Game rules configuration.
-}
type alias Rules =
    { -- Universe Configuration
      universeSize : UniverseSize
    , density : Density
    , startingDistance : StartingDistance
    , randomSeed : Maybe Int

    -- Game Options
    , maximumMinerals : Bool
    , slowerTechAdvances : Bool
    , acceleratedBbsPlay : Bool
    , noRandomEvents : Bool
    , computerPlayersFormAlliances : Bool
    , publicPlayerScores : Bool
    , galaxyClumping : Bool

    -- Victory Conditions
    , vcOwnsPercentOfPlanets : Bool
    , vcOwnsPercentOfPlanetsValue : Int -- 20-100
    , vcAttainTechInFields : Bool
    , vcAttainTechInFieldsTechValue : Int -- 8-26
    , vcAttainTechInFieldsFieldsValue : Int -- 2-6
    , vcExceedScoreOf : Bool
    , vcExceedScoreOfValue : Int -- 1000-20000
    , vcExceedNextPlayerScoreBy : Bool
    , vcExceedNextPlayerScoreByValue : Int -- 20-300
    , vcHasProductionCapacityOf : Bool
    , vcHasProductionCapacityOfValue : Int -- 10-500
    , vcOwnsCapitalShips : Bool
    , vcOwnsCapitalShipsValue : Int -- 10-300
    , vcHaveHighestScoreAfterYears : Bool
    , vcHaveHighestScoreAfterYearsValue : Int -- 30-900

    -- Victory Condition Meta
    , vcWinnerMustMeet : Int -- 0-7
    , vcMinYearsBeforeWinner : Int -- 30-500
    }


{-| Default rules matching Stars! defaults.
-}
defaultRules : Rules
defaultRules =
    { -- Universe Configuration
      universeSize = UniverseSize.Small
    , density = Density.Normal
    , startingDistance = StartingDistance.Moderate
    , randomSeed = Nothing

    -- Game Options
    , maximumMinerals = False
    , slowerTechAdvances = False
    , acceleratedBbsPlay = False
    , noRandomEvents = False
    , computerPlayersFormAlliances = False
    , publicPlayerScores = False
    , galaxyClumping = False

    -- Victory Conditions (Stars! defaults)
    , vcOwnsPercentOfPlanets = True
    , vcOwnsPercentOfPlanetsValue = 60
    , vcAttainTechInFields = True
    , vcAttainTechInFieldsTechValue = 22
    , vcAttainTechInFieldsFieldsValue = 4
    , vcExceedScoreOf = False
    , vcExceedScoreOfValue = 11000
    , vcExceedNextPlayerScoreBy = True
    , vcExceedNextPlayerScoreByValue = 100
    , vcHasProductionCapacityOf = False
    , vcHasProductionCapacityOfValue = 100
    , vcOwnsCapitalShips = False
    , vcOwnsCapitalShipsValue = 100
    , vcHaveHighestScoreAfterYears = False
    , vcHaveHighestScoreAfterYearsValue = 100

    -- Victory Condition Meta
    , vcWinnerMustMeet = 1
    , vcMinYearsBeforeWinner = 50
    }


{-| The rules as the API of neper writes them.
-}
decoder : Decoder Rules
decoder =
    D.succeed Rules
        -- Universe Configuration
        |> optional "universeSize" universeSizeDecoder UniverseSize.Small
        |> optional "density" densityDecoder Density.Normal
        |> optional "startingDistance" startingDistanceDecoder StartingDistance.Moderate
        |> optional "randomSeed" (D.maybe D.int) Nothing
        -- Game Options
        |> optional "maximumMinerals" D.bool False
        |> optional "slowerTechAdvances" D.bool False
        |> optional "acceleratedBbsPlay" D.bool False
        |> optional "noRandomEvents" D.bool False
        |> optional "computerPlayersFormAlliances" D.bool False
        |> optional "publicPlayerScores" D.bool False
        |> optional "galaxyClumping" D.bool False
        -- Victory Conditions
        |> optional "vcOwnsPercentOfPlanets" D.bool True
        |> optional "vcOwnsPercentOfPlanetsValue" D.int 60
        |> optional "vcAttainTechInFields" D.bool True
        |> optional "vcAttainTechInFieldsTechValue" D.int 22
        |> optional "vcAttainTechInFieldsFieldsValue" D.int 4
        |> optional "vcExceedScoreOf" D.bool False
        |> optional "vcExceedScoreOfValue" D.int 11000
        |> optional "vcExceedNextPlayerScoreBy" D.bool True
        |> optional "vcExceedNextPlayerScoreByValue" D.int 100
        |> optional "vcHasProductionCapacityOf" D.bool False
        |> optional "vcHasProductionCapacityOfValue" D.int 100
        |> optional "vcOwnsCapitalShips" D.bool False
        |> optional "vcOwnsCapitalShipsValue" D.int 100
        |> optional "vcHaveHighestScoreAfterYears" D.bool False
        |> optional "vcHaveHighestScoreAfterYearsValue" D.int 100
        -- Victory Condition Meta
        |> optional "vcWinnerMustMeet" D.int 1
        |> optional "vcMinYearsBeforeWinner" D.int 50


universeSizeDecoder : Decoder UniverseSize
universeSizeDecoder =
    D.int
        |> D.andThen
            (\n ->
                case UniverseSize.fromInt n of
                    Just size ->
                        D.succeed size

                    Nothing ->
                        D.fail ("Invalid universe size: " ++ String.fromInt n)
            )


densityDecoder : Decoder Density
densityDecoder =
    D.int
        |> D.andThen
            (\n ->
                case Density.fromInt n of
                    Just d ->
                        D.succeed d

                    Nothing ->
                        D.fail ("Invalid density: " ++ String.fromInt n)
            )


startingDistanceDecoder : Decoder StartingDistance
startingDistanceDecoder =
    D.int
        |> D.andThen
            (\n ->
                case StartingDistance.fromInt n of
                    Just d ->
                        D.succeed d

                    Nothing ->
                        D.fail ("Invalid starting distance: " ++ String.fromInt n)
            )
