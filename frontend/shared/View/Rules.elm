module View.Rules exposing (Config, view)

{-| The rules of a game: to choose them, or to show what was chosen.

The game client shows them with this module too, so it knows nothing of the rest of astrum. The words are those of the
original game. Like there, the rules that can only be read have the same controls, disabled.

-}

import Api.Density as Density
import Api.Rules exposing (Rules)
import Api.StartingDistance as StartingDistance
import Api.UniverseSize as UniverseSize
import Html exposing (Html, div, h3, input, label, option, p, select, span, text)
import Html.Attributes exposing (checked, class, disabled, selected, type_, value)
import Html.Events exposing (onCheck, onInput)


{-| `change` is given what to do to the rules when the user changes one of them.
-}
type alias Config msg =
    { editable : Bool
    , change : (Rules -> Rules) -> msg
    }


view : Config msg -> Rules -> Html msg
view config rules =
    let
        checkbox =
            viewCheckbox config

        condition =
            viewCondition config
    in
    div [ class "rules" ]
        [ viewSection "Universe Settings"
            [ viewSelect config "Universe Size" UniverseSize.all UniverseSize.toString rules.universeSize (\new r -> { r | universeSize = new })
            , viewSelect config "Density" Density.all Density.toString rules.density (\new r -> { r | density = new })
            , viewSelect config "Player Positions" StartingDistance.all StartingDistance.toString rules.startingDistance (\new r -> { r | startingDistance = new })
            ]
        , viewSection "Game Options"
            [ checkbox "Beginner: Maximum Minerals" "Start with maximum mineral concentrations" rules.maximumMinerals (\new r -> { r | maximumMinerals = new })
            , checkbox "Slower Tech Advances" "Technology costs 2x more to research" rules.slowerTechAdvances (\new r -> { r | slowerTechAdvances = new })
            , checkbox "Accelerated BBS Play" "Faster game progression for play-by-post" rules.acceleratedBbsPlay (\new r -> { r | acceleratedBbsPlay = new })
            , checkbox "No Random Events" "Disable mystery traders, comets, etc." rules.noRandomEvents (\new r -> { r | noRandomEvents = new })
            , checkbox "Computer Players Form Alliances" "AI players can ally with each other" rules.computerPlayersFormAlliances (\new r -> { r | computerPlayersFormAlliances = new })
            , checkbox "Public Player Scores" "All players can see everyone's scores" rules.publicPlayerScores (\new r -> { r | publicPlayerScores = new })
            , checkbox "Galaxy Clumping" "Stars cluster together in the galaxy" rules.galaxyClumping (\new r -> { r | galaxyClumping = new })
            ]
        , viewSection "Victory is declared when a player:"
            [ condition rules.vcOwnsPercentOfPlanets
                (\new r -> { r | vcOwnsPercentOfPlanets = new })
                [ Words "Owns"
                , Number rules.vcOwnsPercentOfPlanetsValue (\new r -> { r | vcOwnsPercentOfPlanetsValue = new })
                , Words "% of all planets."
                ]
            , condition rules.vcAttainTechInFields
                (\new r -> { r | vcAttainTechInFields = new })
                [ Words "Attains Tech"
                , Number rules.vcAttainTechInFieldsTechValue (\new r -> { r | vcAttainTechInFieldsTechValue = new })
                , Words "in"
                , Number rules.vcAttainTechInFieldsFieldsValue (\new r -> { r | vcAttainTechInFieldsFieldsValue = new })
                , Words "fields."
                ]
            , condition rules.vcExceedScoreOf
                (\new r -> { r | vcExceedScoreOf = new })
                [ Words "Exceeds a score of"
                , Number rules.vcExceedScoreOfValue (\new r -> { r | vcExceedScoreOfValue = new })
                , Words "."
                ]
            , condition rules.vcExceedNextPlayerScoreBy
                (\new r -> { r | vcExceedNextPlayerScoreBy = new })
                [ Words "Exceeds second place score by"
                , Number rules.vcExceedNextPlayerScoreByValue (\new r -> { r | vcExceedNextPlayerScoreByValue = new })
                , Words "%."
                ]
            , condition rules.vcHasProductionCapacityOf
                (\new r -> { r | vcHasProductionCapacityOf = new })
                [ Words "Has a production capacity of"
                , Number rules.vcHasProductionCapacityOfValue (\new r -> { r | vcHasProductionCapacityOfValue = new })
                , Words "thousand."
                ]
            , condition rules.vcOwnsCapitalShips
                (\new r -> { r | vcOwnsCapitalShips = new })
                [ Words "Owns"
                , Number rules.vcOwnsCapitalShipsValue (\new r -> { r | vcOwnsCapitalShipsValue = new })
                , Words "capital ships."
                ]
            , condition rules.vcHaveHighestScoreAfterYears
                (\new r -> { r | vcHaveHighestScoreAfterYears = new })
                [ Words "Has the highest score after"
                , Number rules.vcHaveHighestScoreAfterYearsValue (\new r -> { r | vcHaveHighestScoreAfterYearsValue = new })
                , Words "years."
                ]
            , div [ class "rules__sentence" ]
                (List.map (viewPart config.editable config)
                    [ Words "Winner must meet"
                    , Number rules.vcWinnerMustMeet (\new r -> { r | vcWinnerMustMeet = new })
                    , Words "of the above selected criteria."
                    ]
                )
            , div [ class "rules__sentence" ]
                (List.map (viewPart config.editable config)
                    [ Words "At least"
                    , Number rules.vcMinYearsBeforeWinner (\new r -> { r | vcMinYearsBeforeWinner = new })
                    , Words "years must pass before a winner is declared."
                    ]
                )
            ]
        ]


viewSection : String -> List (Html msg) -> Html msg
viewSection title content =
    div [ class "rules__section" ]
        [ h3 [ class "rules__section-title" ] [ text title ]
        , div [ class "rules__section-content" ] content
        ]


viewSelect : Config msg -> String -> List a -> (a -> String) -> a -> (a -> Rules -> Rules) -> Html msg
viewSelect config name choices toString current set =
    let
        chosen written =
            choices
                |> List.filter (\choice -> toString choice == written)
                |> List.head
                |> Maybe.withDefault current
    in
    label [ class "rules__field" ]
        [ span [ class "rules__label" ] [ text name ]
        , select
            [ class "rules__select"
            , disabled (not config.editable)
            , onInput (chosen >> set >> config.change)
            ]
            (List.map
                (\choice ->
                    option [ value (toString choice), selected (choice == current) ] [ text (toString choice) ]
                )
                choices
            )
        ]


viewCheckbox : Config msg -> String -> String -> Bool -> (Bool -> Rules -> Rules) -> Html msg
viewCheckbox config name description current set =
    div []
        [ label [ class "rules__sentence" ] [ viewCheck config current set, text name ]
        , p [ class "rules__description" ] [ text description ]
        ]


viewCheck : Config msg -> Bool -> (Bool -> Rules -> Rules) -> Html msg
viewCheck config current set =
    input
        [ type_ "checkbox"
        , class "rules__check"
        , checked current
        , disabled (not config.editable)
        , onCheck (set >> config.change)
        ]
        []


{-| A sentence with numbers to choose in it.
-}
type Part
    = Words String
    | Number Int (Int -> Rules -> Rules)


viewCondition : Config msg -> Bool -> (Bool -> Rules -> Rules) -> List Part -> Html msg
viewCondition config chosen set parts =
    label [ class "rules__sentence" ]
        (viewCheck config chosen set :: List.map (viewPart (config.editable && chosen) config) parts)


viewPart : Bool -> Config msg -> Part -> Html msg
viewPart enabled config part =
    case part of
        Words words ->
            span [] [ text words ]

        Number current set ->
            input
                [ type_ "number"
                , class "rules__number"
                , value (String.fromInt current)
                , disabled (not enabled)
                , onInput (String.toInt >> Maybe.withDefault current >> set >> config.change)
                ]
                []
