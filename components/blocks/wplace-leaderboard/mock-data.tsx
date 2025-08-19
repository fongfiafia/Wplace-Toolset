// Mock data for different leaderboard types and periods

export interface GenericLeaderboardEntry {
  id: number;
  name?: string;
  pixelsPainted?: number;
  allianceId?: number;
  allianceName?: string
  equippedFlag? : number
  discord?: string
  picture? :string
  score?: number
}

// Country mock data
export const CountryToday: GenericLeaderboardEntry[] = [
    {
        "id": 235,
        "pixelsPainted": 294796373
    },
    {
        "id": 140,
        "pixelsPainted": 243068837
    },
    {
        "id": 181,
        "pixelsPainted": 198768279
    },
    {
        "id": 209,
        "pixelsPainted": 144012763
    },
    {
        "id": 31,
        "pixelsPainted": 126956461
    },
    {
        "id": 75,
        "pixelsPainted": 103696734
    },
    {
        "id": 48,
        "pixelsPainted": 86534214
    },
    {
        "id": 242,
        "pixelsPainted": 84494153
    },
    {
        "id": 234,
        "pixelsPainted": 79124787
    },
    {
        "id": 10,
        "pixelsPainted": 68494633
    },
    {
        "id": 232,
        "pixelsPainted": 64973771
    },
    {
        "id": 44,
        "pixelsPainted": 63274334
    },
    {
        "id": 175,
        "pixelsPainted": 57587111
    },
    {
        "id": 82,
        "pixelsPainted": 56291266
    },
    {
        "id": 110,
        "pixelsPainted": 54621638
    },
    {
        "id": 40,
        "pixelsPainted": 50789955
    },
    {
        "id": 102,
        "pixelsPainted": 42144699
    },
    {
        "id": 172,
        "pixelsPainted": 38597106
    },
    {
        "id": 241,
        "pixelsPainted": 38276718
    },
    {
        "id": 194,
        "pixelsPainted": 33553326
    },
    {
        "id": 230,
        "pixelsPainted": 33161858
    },
    {
        "id": 104,
        "pixelsPainted": 30998879
    },
    {
        "id": 13,
        "pixelsPainted": 27395571
    },
    {
        "id": 108,
        "pixelsPainted": 24190554
    },
    {
        "id": 63,
        "pixelsPainted": 23005114
    },
    {
        "id": 173,
        "pixelsPainted": 20840523
    },
    {
        "id": 113,
        "pixelsPainted": 20796746
    },
    {
        "id": 20,
        "pixelsPainted": 19668048
    },
    {
        "id": 176,
        "pixelsPainted": 17306814
    },
    {
        "id": 3,
        "pixelsPainted": 14974243
    },
    {
        "id": 215,
        "pixelsPainted": 14912913
    },
    {
        "id": 21,
        "pixelsPainted": 14601387
    },
    {
        "id": 26,
        "pixelsPainted": 14142379
    },
    {
        "id": 90,
        "pixelsPainted": 13643160
    },
    {
        "id": 180,
        "pixelsPainted": 13194921
    },
    {
        "id": 153,
        "pixelsPainted": 13062558
    },
    {
        "id": 207,
        "pixelsPainted": 12972649
    },
    {
        "id": 147,
        "pixelsPainted": 12363479
    },
    {
        "id": 45,
        "pixelsPainted": 12361996
    },
    {
        "id": 52,
        "pixelsPainted": 10290352
    },
    {
        "id": 237,
        "pixelsPainted": 10160765
    },
    {
        "id": 164,
        "pixelsPainted": 9952820
    },
    {
        "id": 214,
        "pixelsPainted": 9305896
    },
    {
        "id": 74,
        "pixelsPainted": 9163914
    },
    {
        "id": 5,
        "pixelsPainted": 9143270
    },
    {
        "id": 65,
        "pixelsPainted": 9141159
    },
    {
        "id": 155,
        "pixelsPainted": 8455965
    },
    {
        "id": 156,
        "pixelsPainted": 8371771
    },
    {
        "id": 105,
        "pixelsPainted": 8280807
    },
    {
        "id": 220,
        "pixelsPainted": 8118399
    }
]

export const CountryWeek: GenericLeaderboardEntry[] = 
    [
        {
            "id": 235,
            "pixelsPainted": 294638939
        },
        {
            "id": 140,
            "pixelsPainted": 242870493
        },
        {
            "id": 181,
            "pixelsPainted": 198722229
        },
        {
            "id": 209,
            "pixelsPainted": 143996735
        },
        {
            "id": 31,
            "pixelsPainted": 126927389
        },
        {
            "id": 75,
            "pixelsPainted": 103684560
        },
        {
            "id": 48,
            "pixelsPainted": 86479039
        },
        {
            "id": 242,
            "pixelsPainted": 84438421
        },
        {
            "id": 234,
            "pixelsPainted": 79113296
        },
        {
            "id": 10,
            "pixelsPainted": 68457406
        },
        {
            "id": 232,
            "pixelsPainted": 64965280
        },
        {
            "id": 44,
            "pixelsPainted": 63230971
        },
        {
            "id": 175,
            "pixelsPainted": 57582268
        },
        {
            "id": 82,
            "pixelsPainted": 56281482
        },
        {
            "id": 110,
            "pixelsPainted": 54585590
        },
        {
            "id": 40,
            "pixelsPainted": 50765060
        },
        {
            "id": 102,
            "pixelsPainted": 42121434
        },
        {
            "id": 172,
            "pixelsPainted": 38563601
        },
        {
            "id": 241,
            "pixelsPainted": 38254288
        },
        {
            "id": 194,
            "pixelsPainted": 33542583
        },
        {
            "id": 230,
            "pixelsPainted": 33157499
        },
        {
            "id": 104,
            "pixelsPainted": 30992040
        },
        {
            "id": 13,
            "pixelsPainted": 27380622
        },
        {
            "id": 108,
            "pixelsPainted": 24187338
        },
        {
            "id": 63,
            "pixelsPainted": 22988198
        },
        {
            "id": 173,
            "pixelsPainted": 20824857
        },
        {
            "id": 113,
            "pixelsPainted": 20791808
        },
        {
            "id": 20,
            "pixelsPainted": 19665256
        },
        {
            "id": 176,
            "pixelsPainted": 17304822
        },
        {
            "id": 3,
            "pixelsPainted": 14971459
        },
        {
            "id": 215,
            "pixelsPainted": 14910876
        },
        {
            "id": 21,
            "pixelsPainted": 14599847
        },
        {
            "id": 26,
            "pixelsPainted": 14132971
        },
        {
            "id": 90,
            "pixelsPainted": 13630593
        },
        {
            "id": 180,
            "pixelsPainted": 13193251
        },
        {
            "id": 153,
            "pixelsPainted": 13060773
        },
        {
            "id": 207,
            "pixelsPainted": 12964313
        },
        {
            "id": 147,
            "pixelsPainted": 12361857
        },
        {
            "id": 45,
            "pixelsPainted": 12355457
        },
        {
            "id": 52,
            "pixelsPainted": 10280169
        },
        {
            "id": 237,
            "pixelsPainted": 10156315
        },
        {
            "id": 164,
            "pixelsPainted": 9951053
        },
        {
            "id": 214,
            "pixelsPainted": 9304215
        },
        {
            "id": 74,
            "pixelsPainted": 9161176
        },
        {
            "id": 5,
            "pixelsPainted": 9139970
        },
        {
            "id": 65,
            "pixelsPainted": 9134829
        },
        {
            "id": 155,
            "pixelsPainted": 8450814
        },
        {
            "id": 156,
            "pixelsPainted": 8366056
        },
        {
            "id": 105,
            "pixelsPainted": 8279943
        },
        {
            "id": 220,
            "pixelsPainted": 8113663
        }
    ];

// Player mock data
export const PlayerToday: GenericLeaderboardEntry[] = [
    {
        "id": 6063200,
        "name": "StrongNotepad",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 140,
        "pixelsPainted": 64079,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAPklEQVR42mJioBCgG/CfgPr/DNQGTIPSgP/U8P9/YjUz4pJ4K6MC1yT85A4jWf5DNoRmgGnUgEFgACAAAP//dlYMPl+z7gEAAAAASUVORK5CYII="
    },
    {
        "id": 1054280,
        "name": "CrazyBag#6969",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 59192
    },
    {
        "id": 4258808,
        "name": "OpenHat",
        "allianceId": 235909,
        "allianceName": "ACK!!",
        "equippedFlag": 0,
        "pixelsPainted": 55203,
        "discord": "Tzarbombah2"
    },
    {
        "id": 3055268,
        "name": "Futon4ik 2",
        "allianceId": 139379,
        "allianceName": "додикс",
        "equippedFlag": 0,
        "pixelsPainted": 51333
    },
    {
        "id": 904093,
        "name": "Nyastra [NotMod]",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 39214,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABQklEQVR42mJhQAMVPDP/MxAAHV/SGWFsRmwa42TTGSR91RkEVPUYGFJWMVxNWs7w8Osrhg+rLjFc5jFHMYQRXXP9HHmGOFUXhi2WvBg2+xz/zLDo9h6GxpSHqC4BGRB69s//7yt2/AcBTjZOMG7nbEKhQRgEQOpA6sEWg4j3Zer/r2kywBXBNCEbgGwICIPUg/QxgVwA8qvxXU6wa+qYK/EGIEwepB6kD2wAKKCwaW76245CoxsC0gc2ABTK6ABdEzofpg9sACiKsCkE2QTD2ORB+hhBgaj75SRDCtty7M7E44o5vyIhLthwdhZBzdjEQfrASRmUODh+fmPgYufCaSO65m8/vzH8WLkT4gVCKRBfikRJyqA8AEsP+ADI76A8AUrKTMhpGpSBiAECYXpwNhNyFgXnPiKAPLcY3FJAAAAA//+nb7di8Gd4WQAAAABJRU5ErkJggg==",
        "discord": "nyastranaut"
    },
    {
        "id": 5951153,
        "name": "Kiska",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 235,
        "pixelsPainted": 35758,
        "discord": "KiskaDoggo"
    },
    {
        "id": 4748936,
        "name": "Penguin",
        "allianceId": 301618,
        "allianceName": "VOID BRINGER",
        "equippedFlag": 235,
        "pixelsPainted": 35126,
        "discord": "fbi.is.typing"
    },
    {
        "id": 695266,
        "name": "NoVoid",
        "allianceId": 53806,
        "allianceName": "ANDORRADARKNESS",
        "equippedFlag": 0,
        "pixelsPainted": 32615
    },
    {
        "id": 3568,
        "name": "[MOD] Lobo",
        "allianceId": 952,
        "allianceName": "Catapimbas",
        "equippedFlag": 31,
        "pixelsPainted": 29299,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACHUlEQVR42nSST2jTbhzGn4zm1+63rV3SNYUxqB50KQUL/qsi3aGT4UDqoQO113oQxEvxYLpDmX9GRfAgiiAIgk6ooIe4U3GCbQU97hCcTBEqCHEkqUvXhr6OSH3HuzHxPb0Jn+f7PHzfx+O6LgBFUfDnaJqmqir+fTzslstmAORntXQ6zTR/D+Jc11UUJZfN6Pra4lKV6TVNsywLQKlYCIdD+dlrVNDHCErnspnTkxMAYrGYIAg7wySTyd2ROl3S6ZJwOJSdSQNYn5y4dffB1bn5UrFA3XqRotGo1+ttNBoA1PJTpvcLw/3/8QAePXvB4tVqtZ4DpQFMnZmJRCIAdF0H4DiOKIoAAoEAi+cxTZPnedu26bdpmgB4nt/a0sVz8URqYMBXViv1er0nuFO6Ke/f5x/6X9fXqAlL5fP54olUVJY/rqzQP4ePHu9FcjptDi7HcfL4+PL7t1TZMr59+bzq4YhpGZQWBGHTsDyRsdELl/OO47Tb7ZcLjyVpxC8Mb3adloGp9NlWy9790lFZpjQhRJJGKKE3Vn+RrvHje1AaFYUgRemi+sSxvVdyGULIq+cLFbW8seEMDg7duPek2fzJptLNbncpnkhdz+PQV3Kg/8j03DyA86eO7ZEPBqWQKARv33/I6C3BiZPTAD69q156XWflAVBRy/FEavsp/X6ruc7RetOqlIoFel/+8IY6Ly5Vd463bft3AAAA//9SIO77eTcgeQAAAABJRU5ErkJggg==",
        "discord": "o_lobo"
    },
    {
        "id": 6061625,
        "name": "CERT",
        "allianceId": 280283,
        "allianceName": "【 M + E 】",
        "equippedFlag": 0,
        "pixelsPainted": 24963
    },
    {
        "id": 2183931,
        "name": "w faps?",
        "allianceId": 188689,
        "allianceName": "w faps?",
        "equippedFlag": 235,
        "pixelsPainted": 23959,
        "discord": "w.faps_75009"
    },
    {
        "id": 1470828,
        "name": "SimpleCard",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 234,
        "pixelsPainted": 23850
    },
    {
        "id": 6233441,
        "name": "CleanDryer",
        "allianceId": 18901,
        "allianceName": "Athletico",
        "equippedFlag": 31,
        "pixelsPainted": 21534
    },
    {
        "id": 5181995,
        "name": "SharpPillow",
        "allianceId": 238617,
        "allianceName": "RDJAVICOMMUNITY",
        "equippedFlag": 0,
        "pixelsPainted": 21520
    },
    {
        "id": 5922620,
        "name": "LimsodGames",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 21046,
        "discord": "4k9GKcasHr"
    },
    {
        "id": 6166226,
        "name": "Futon4ik 3",
        "allianceId": 139379,
        "allianceName": "додикс",
        "equippedFlag": 0,
        "pixelsPainted": 20676
    },
    {
        "id": 3707080,
        "name": "SpinningSpy",
        "allianceId": 168501,
        "allianceName": "Screenies",
        "equippedFlag": 235,
        "pixelsPainted": 19931
    },
    {
        "id": 1141504,
        "name": "Hapigast0512",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 217,
        "pixelsPainted": 19633
    },
    {
        "id": 2447103,
        "name": "Tokzick",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 19007,
        "discord": "Tokzick"
    },
    {
        "id": 4316125,
        "name": "Youtube stats",
        "allianceId": 217676,
        "allianceName": "YSF",
        "equippedFlag": 0,
        "pixelsPainted": 18524,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABC0lEQVR42pSRMU7DQBBFPys3FrCp6WjSULjHUCcdJ0DCpQNlIhpTJg0ydIhtkMwV6Jya5ABT0NBwBRbQlkZopGG1yUbwG3vk/+bPjJPCWQBNqgHclQdY0YV5YQ8r4UfhLDOD40MA/dMHcfhuAFt+zQyArut689Hz3vltfz8IVH5BRNPFmN2IiRMKZwtniQiAbstVg7wrf5gsy+TbdDFmXqxMKunBzIb24dJNqono6eMRwNXRTcA0qf5NCFTltW5L3ZYykrjXAFVez5YTOzSxIyVBLQe1Q5PBbAJ+Ql/f5EQATnbP+Mf5q6u1uVVex0YKgcud7ffBfW8+uv78+hMAYLacIC6Ff+o7AAD//127c1cqInbjAAAAAElFTkSuQmCC"
    },
    {
        "id": 1863586,
        "name": "TotallyDanny",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 18217,
        "discord": "Totally Danny"
    },
    {
        "id": 6047733,
        "name": "ASAB MF=SLP",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 18067
    },
    {
        "id": 6187433,
        "name": "HarshSwatch",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 17588
    },
    {
        "id": 3377211,
        "name": "SharpShirt",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 17246
    },
    {
        "id": 3015529,
        "name": "MoodyPaint",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 16918
    },
    {
        "id": 4063419,
        "name": "YoungNapkin",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 16126
    },
    {
        "id": 4144857,
        "name": "Beatrice",
        "allianceId": 290551,
        "allianceName": "Golden Road",
        "equippedFlag": 0,
        "pixelsPainted": 16067,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACcElEQVR42qSTz4pjRRTGf6eq7r1JJp1kkpGWUekBER1XIgMi9MbNvIs78QnmXWYj8wQDLnwKF5oOOt3B7vYP3Yk3Nzf3VtWRqog7cWFBQf6c+s53fvWVOz8/V/7Hcm+uL31hCqx1WGewzmLE0PtAiJGu63i4mDNdPIQIo+kJpTWEdo+IwTmcs8ZirUGMEEKk3u2IPiLGoBq4u/2V0La8/eSMytp0gmpQopKaiWCMHLuLsN81hL4HAZGIasy/t3WNb1vEWjabe7reU1ZVElAQzYXBR7pDh6JZdDQs+PzZhzhjQJX18oImuesCzhrGlaRxLRpBg9I0LdmRWETg66++ZD4/5YP332VUlRSlo9CIaMdsOkZCTxqctEUsve+zEyPCbDxiOBzy6WfP+OL5c5p9i+8Df9zcUlYDtvWeLkRMuoqoSu99GjuTTevPumF58T2DYcXLl9/gyhJjDNv7LUGhqXd0qpi+T131n52KksSgKnn16jVFVAqXMVGlqzaGd04fE8Xy8+oSO5vOXuTWCklMVCit5ZOnZzwYOebTCR8//YjV6iea3Z4+BNZXa05mJyzeepQYKDEEuu6QHRTWZiw/XFyxXK55MOz49vV3bLYNrnA5K1VV5lEXp4+xk+nkRSKeOGiMFNZRFAmoMhk4rte/MRiU/PL7BpPq+pBdqPdgBXec3RzpIzkDh+7I5eCVcRRu3twSgnIg4nLAhBiVqx9X6bvJxfz9pGKMGUlq55zj7u4+i4YQ8kFbFnReqXcNGkNygE8fUuZTfkMWUCQKPrE1FfV+C8ZkFz7VIuzbNifUPTl7z/3Xk51MH/3rf38FAAD//w8GPesKEz9uAAAAAElFTkSuQmCC"
    },
    {
        "id": 1635642,
        "name": "Wplace#1",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 31,
        "pixelsPainted": 15877,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABXUlEQVR42lxSQY7aQBCsGvlEngD8A465JL/Ayh24wzkyDyC5I34RLo7ErhZpvb9Y+MFypFbdPeNFGCO3p7urqsudANrP7wjjtb9yfH8UB373z/J/OAIrAvJ2URYBzW2mDKgV95bvsXJpYdmoBiT1/LyedgJ+T5MB5lYSspbmVnso0uoKiOWeu0u7GDkHK8rLva8w+oGh6dhdIiZMsWBwltrcZqHx47RjKBaObxdXkrW0iyGIJM8dts31ZQfw2+TXYFIHPC3nVuQ5SaHKI7t1WbowmNbmWtfEmEWiaU3hh4Dj61keDCZ1VPycr4okw4bJR5J9ZPxfjOFuPHXnbCpjVLcCapdjs5BIVGhVUFM4/GncETrJ+sd8TbE0InkNnGQUX0TSv78bZjF2tcthvxxVfHf5o12OIX3fvgcjpVXa5yUJkseVzJDsVzEGvn/LhvJrN+8QmMtZBBH4DAAA//9Sp6X0LuWenAAAAABJRU5ErkJggg=="
    },
    {
        "id": 5138441,
        "name": "YUMFECTION",
        "allianceId": 265400,
        "allianceName": "LIGHTS OUT",
        "equippedFlag": 0,
        "pixelsPainted": 15831
    },
    {
        "id": 1886764,
        "name": "Crumbs",
        "allianceId": 124582,
        "allianceName": "Fixing Homestuck",
        "equippedFlag": 0,
        "pixelsPainted": 15334,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABAElEQVR42pSSMW7DMAxFmcKAph6hgLtp0uDZ52ABbrmAly7aeoLs3bwZCC/QoXfQwKXsVN8hk7ciYKAqamLAGgzC0Pvio9TM4wJb1gNsXH9Au3fbgNPhWDE3I65aEpH377e8W0T+M02uHl9fYoxE1AZn8PPn19oJtltVmVlEpmm66dCUDVjtvVdVIvpZlw4hWKGq3nurmbnSaKoA730IQURUFQBSSnelmbkiy/nmB3EB5nFp0Z0Ox4+nXZZRVUS0oBYvzK58S7ndvu+HYTB7+wIAIs7jUjtYXu7HTkBEETkPAF0NpJS6rrPIksl/roCzyd7FGAGAiPKFlgP4DQAA///TAHqOymRnCQAAAABJRU5ErkJggg=="
    },
    {
        "id": 5927409,
        "name": "WittyBolts",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 15137
    },
    {
        "id": 4987,
        "name": "Marcus",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 0,
        "pixelsPainted": 14998,
        "discord": "Marcus_0202"
    },
    {
        "id": 5706199,
        "name": "SmartMug",
        "allianceId": 303698,
        "allianceName": "KTown",
        "equippedFlag": 0,
        "pixelsPainted": 14801
    },
    {
        "id": 973461,
        "name": "Kaiyo",
        "allianceId": 118890,
        "allianceName": "DoDR",
        "equippedFlag": 0,
        "pixelsPainted": 14683,
        "discord": "kaiyo"
    },
    {
        "id": 6155620,
        "name": "RepulseAlpha",
        "allianceId": 296400,
        "allianceName": "Dale Zelda Dale",
        "equippedFlag": 0,
        "pixelsPainted": 14511,
        "discord": "Battleship_Repulse"
    },
    {
        "id": 72463,
        "name": "[MOD] ! BrN",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 31,
        "pixelsPainted": 14097,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACK0lEQVR42qSTy0tUYRjGf3POOPdL49hB44yaWYOKaToR48ZAg6BwI0IubdGindC2fbvWQrta9AcUWC3KFgkq1FAUItrFaHRQrDnOmes5X5yZpk4ymNC3fN/3eb7n910k/nM5D+kpQH0DE8gc1aAd8Pm7QguOmgkCMrmN7CigA1/sw44D4nioJ/JQcsmDibmLuCLuarG0W2Fxcg1hGm/07dQ1YLUukG3i/khCudd3O3G++2Y/Tp+T4tczGD9aMLWT+AN38LUNt2qZtWFjf3OpjmRHmO2YPp0M90VxSLVge09mEJUmhIBSGUSgh2DfjeTu1qtZ4Dq2Q0oqY2rcFwtUoQrrA+jvkwiz1s4XIZsDvQDOQAxv59W4pbEbTHrV8RFKU5h6BEMPY2iR6hFZu+fyf2I2NffiUcdGLM1fCNn1AQKhK6C1Ifu/V2vBxHw1xc6zy0d7B1ZUeXUIWYLghccEzi5QKRgo+yUyixMNDeoID/KfHr3YT6fQcjXeptgSRrGEMMqE48u/BaWdFNaspbFf41Yl+3HUExs/JwW7MQzIb6uETq3gkAQO2cDbtoGn5Rt7rwtoqbvPgbmD7+BdRdsYdB8f6pC9CmUtSm6zh2O9izgkE1d4h/LuBz7fn39p6tu3rFtuhKQ6Q13LznC3ODH9VqgzaXFpZUqMPp0Q/s6g8LUHLRb1Xx+sGWiVvEpa9irCFfUId9STtmq/ehz2F+zLbesLoNho6GcAAAD//yqBwU9De0u6AAAAAElFTkSuQmCC",
        "discord": "brn.ntj"
    },
    {
        "id": 3044730,
        "name": "AssassinGamer5_",
        "allianceId": 154174,
        "allianceName": "JustKrish",
        "equippedFlag": 13,
        "pixelsPainted": 14095,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB+ElEQVR42nyTz2sTbxDGP/NumhT6pdnQ5BubJm1MQRtIG5GqiFHpVVBR68XeixGpnvwX9OLBW68FDx6Uloq14KFg1KaJRiroQfHHQUV7ECPGX1hHdi1Rs1sHBpbnndnnfZ95xvB3SBZTTIn1cgOiUUQjoHHQbuTtJjgJWPhFBsJ9GG1HFPDNEGgvaAKinuYBMes2tmYCtAe6mj/ow6rzD2a/TP6qt6wMFN/B4a8u7h8nihPk81up3b/bxH7gvmOFDObieuyzM9e0eqeqT58819mZqy3n4oj7xnxDx/CwC7dLSwwN5bh8ZZpGo0Eg0DowxSBxesXLfnR0TAc253Qwt2UNM3p64oyPmKKkfK4/Pn7K50neuriD9fgcGBP0afCO2ek17eiFVtVH9o5g27+9IiJUKw890zHwmjQcj6/pYIyltdojLd2sqGUFNBjscHHne0/hgM7NV5rsXYhjpqJ5AZNtqnOO8rdKFaamLvH500eGh3ewuvrFZUomN7KrsI2FG9OEOyMI0AG8gkl3NkE4lgUKu7fz4f0KYTtMPr+TUOg/InaMc2fPs7z8gH37R+m0bfoRAqjt3ET+3IfvsFhHssFojNxgnvLiPQ4eOkJ/OsVSuUx5YZ4IShtqP4O6r23TUEzA9W5E/weNuY4TZ4EeO7Zvrf8ZAAD//6Kq5Y/DJEC3AAAAAElFTkSuQmCC",
        "discord": "AssassinGamer5_"
    },
    {
        "id": 6304961,
        "name": "ГОНТА",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 13843
    },
    {
        "id": 6190349,
        "name": "PVT.BATUFAKINKAM",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 13680,
        "discord": "loadzzprovider"
    },
    {
        "id": 6056044,
        "name": "mayuyu",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 89,
        "pixelsPainted": 13658
    },
    {
        "id": 4379120,
        "name": "WearyBlanket",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 13388
    },
    {
        "id": 3936685,
        "name": "ShySkirt",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 13256
    },
    {
        "id": 3612720,
        "name": "Zorryn",
        "allianceId": 162475,
        "allianceName": "starzartshowroom",
        "equippedFlag": 0,
        "pixelsPainted": 13170,
        "discord": "ZorrynZada"
    },
    {
        "id": 1528605,
        "name": "YoungStick",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 13107
    },
    {
        "id": 3547225,
        "name": "CarolCB8",
        "allianceId": 187463,
        "allianceName": "BTKlan",
        "equippedFlag": 0,
        "pixelsPainted": 13003
    },
    {
        "id": 4963942,
        "name": "Ser_Buho",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 12938,
        "discord": "golb_ds"
    },
    {
        "id": 1286430,
        "name": "LolaSilcox",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 12796
    },
    {
        "id": 4879423,
        "name": "AtomSlayer",
        "allianceId": 226268,
        "allianceName": "La Taverne Dis",
        "equippedFlag": 0,
        "pixelsPainted": 12759
    },
    {
        "id": 4932117,
        "name": "ig mattiss_b2",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 12745,
        "discord": "kozo0674"
    },
    {
        "id": 2699757,
        "name": "Aviere",
        "allianceId": 94933,
        "allianceName": "Lamia",
        "equippedFlag": 0,
        "pixelsPainted": 12533,
        "discord": "cqg02"
    }
]

export const PlayerWeek: GenericLeaderboardEntry[] =[
    {
        "id": 2113804,
        "name": "AK VLADIMIR",
        "allianceId": 133032,
        "allianceName": "DE MONARHIJA UA",
        "equippedFlag": 232,
        "pixelsPainted": 258902,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACm0lEQVR42hTLy24bVRgA4P//z2XOZC6+xBM3tUtacIMUkIi6YAELFrDgAXhAnqBbVqxKRasWYaGWSqGlVR0rdjKO48zYczk3xAN8nN078SIiJh52MElUEiX72UG3G6MnIm6RlWWpVfz4xdK1DZiGnAhBBImwgRQMuZSBNTq/zI024JyuaxUEu5u1C1OMuhAmRDzwQg56HdM2dd1yzsr15dcnB6efINycFfncNLVAfRh7CGJUMQcRIMpVnh+PO83N6qfTsWTDyZddb9rZ68W/s+W7v/3xox8OpF36yBIxf+dTRa4H1dmfL4t8tZrPfnnyevrHNOviz49fLlcVQ3r69BklgyIdAREHQKar69lbozXFe0eTu4OykgiTz08HvRe9TtJQ8OrtxebNb1GYldGYw/+C8SCAsghD8eO3j2YX87otF3kecBof7P/+5hIRm3oH2wICyzA7UgRSb+vdlqM/TOjdshz2Oq+mZy3xCtnz6QfHRBhH0D+yIiI02lkbSDU4HGlH/8zXs/cfryuX3Rucz6+eP/vLMSZVEMg9hszrlsn+3cZZRbCnZLHbkjfffHX/fHH765Mp30vDMN4a1s8yFnZQJtLvGICn27xZL+M0lSpi3iYBr6o2v1qjVLdb3TqKkh56m0ItigtGTru2srotN5sHk892tU0Efv/dw5MvRovl5dUWpEoXs4+9/WE2zDgXyJRyzoI23nvOxfjBfdfeoq2dschAJsPZhzkToj8cDbPh7Pw940oREhARkvNus1oZbSfHo21bdPr95WLTGn9nNEZkVVWEeyGqNAUAAkRCQNRVA+CTSAwP4+u1sSCJiTTt7LaFs8YYzb33xBjjzDvPOXfeewDPguuV3TVWSGi18S7XWjvnqqb+LwAA///oHVfZEvnauQAAAABJRU5ErkJggg==",
        "discord": "xoviex"
    },
    {
        "id": 1727899,
        "name": "Czikubi",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 235,
        "pixelsPainted": 239536,
        "discord": "czikubi"
    },
    {
        "id": 7821,
        "name": "FLA Luston",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 31,
        "pixelsPainted": 224642,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAI0lEQVR42mJ5K6PCQApgYiARDEINDMPAD7TXMCKTBiAAAP//8e8CfVq/x5YAAAAASUVORK5CYII=",
        "discord": "oLuston"
    },
    {
        "id": 919966,
        "name": "gaspar",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 0,
        "pixelsPainted": 164107
    },
    {
        "id": 5950957,
        "name": "paytowingame",
        "allianceId": 230254,
        "allianceName": "04carrydz",
        "equippedFlag": 3,
        "pixelsPainted": 164015,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAChklEQVR42nRSXUgUURQ+9851NN1WjQo2s0htLcPyb2OLnvqD8EFK0MbaMBDMiCLEBH3wIZAK/1YkQUTR1aZVqAepdMNaoR972KQ2dzXSB8UGoda/XXWn8d6YHbOgui+Xc853zv3u9x0M/zm5x8zb1JsAAEIIMCovuwWh4N89CKD9uqB4n6x6+qeetpnNZi2PbV13uL/QFouFAWcYGAQURXCEIWHX8PA7AJCe2ZBdrAFZwe4RJTXV7Z6orukAoFtiY3xz88qYk4G8GG5IMZrcPWX8ibIYvR4ro17gd1fYX4fBJmNGYng4DDj6/AsLoZcYJXx08PvUhz7TpdoYvV7N2cW61cD8+fzcpblvkjMnKSFxg1hHZXFRoaWtoRoA4uLiACAjIw3Zumt5QtYYe+l8FbsiVV7ZEX2kV2vgEDbuS/Z6vVoYb9juX5a5vPxs5UeQw6iiqvHtyPTkStLRk2nvh0cBwGqti4yIzDJluVwuAFj0By4UFIBot3Y9tHKYEKKqZbkqbFDyPboNAMroUJgmKP5lQDKA2NsAAM0tVYXX8jCGQ+lpAPiekEnHh2TPc3nM8dufMILbbXcvCuViT21IGNxy//GsJHk+jwc9/RzhgWKKZD75tGY57uyuPxv/QrTXawOE/Bt79yQ2NTWGOPCIMtnnyzx1WasyxpDYU48QomvAEUQpFfJubtZFLPlXVZUIH/ykkuFTjlNK11eDMeYZm5ienqGUSl9nAWA5IGu1NUWenPiy83A2Y6y0tFRLkhnJ5xwcLCkpZpTpo3UqjqnDcs6dMcRvNWYXaTiHY2D9010PGjjCgGGEEGMs4FdaWzsPmvbrdFHpB1LeuD4213X8uZc/AwAA//9bcQDclLSQiwAAAABJRU5ErkJggg==",
        "discord": "3jbo"
    },
    {
        "id": 3707080,
        "name": "SpinningSpy",
        "allianceId": 168501,
        "allianceName": "Screenies",
        "equippedFlag": 235,
        "pixelsPainted": 140578
    },
    {
        "id": 3384418,
        "name": "Alberttt",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 209,
        "pixelsPainted": 138594,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAGklEQVR42mJioBCMGjBqwKgBw8YAQAAAAP//SSAAIdIqqCUAAAAASUVORK5CYII=",
        "discord": "alb3rtdsbtc"
    },
    {
        "id": 3739279,
        "name": "NemoTLS",
        "allianceId": 171893,
        "allianceName": "Neucom",
        "equippedFlag": 56,
        "pixelsPainted": 137651,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACdElEQVR42mSRb0hUaRjFz/O813HXnR1HcUVl11V3F1bdP66sq+6u7rgLq4ssyzJGjUUQCDlRUPQtiCL6FhERYYRGEUGQGH0IDCKDrPxHkNZoRlMjZVPq6JjE6L33feLOGBj+Pp7Luee8zzGiAz2ALqppSUydjU67ARARgIqm4LJpha6fxntSuiEsbftOJZ5fcISkJCKWnXg5dnygP6YJaxAA/G1DW+TJIt7OQ5Ml2h88oQmfFy6D5MuSPKzDWOiIlx/An4FeJbqVxWD3zItXKMgGawWykn9dCwPwer2aYKrVlht3nQQLJkJaW+sTGMgIR0b7hq+ISN/Q1aMd+3MLSsA8aX6jiZ1nKf7A4G7PnF2MuQxDkpSW/2iIRpr5qceT/O5kpjychKaHLte17Cz87DthpW2amQuP3z30OkIWg6GENJhEhKBAmgQ0PdjNgrwvlgAXhECoa+y81Ln9xnAoGp4LBHwgRZyKF6Wx2s/3X7dzj3Sq//+8DVtY+Wq+D2xucCqRFpHUcFoRs6Cwbqsi8hS3NzSdY8FA6GazPwhhCFsapmk6Bp1K0M4dqiv+iMVnEzox8qCfoD5Oy8zI+QGk5yir6Bf/V7Wbeu9PCQwiYmFDhAzi0cmh33/+eymxYJNdVV5LhlpWHl1SPzxv5d0+HK3ZPRIZr9SP2U4wkYjm2p/+EqaJcIhsEibTRvOGPSxY6WjNjz8iheKvS7cEO//ZdoxX3sSdfRXDggsuLc66Cgg9fegiuHdcHGvssgQk+sjBfz2feA3/3jMZaVkG8dTMMzZct+5d+yjdU1n2252erl/zswejsbKc3OoqH2y4ACH1LgAA//9GrBOzSDkh+QAAAABJRU5ErkJggg==",
        "discord": "foxgirl."
    },
    {
        "id": 2188666,
        "name": "nguoi choi he nc",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 132826,
        "discord": "dongfengxui66"
    },
    {
        "id": 1383121,
        "name": "Hierozaki",
        "allianceId": 45896,
        "allianceName": "ManePxls",
        "equippedFlag": 68,
        "pixelsPainted": 129044,
        "discord": "Hierozaki"
    },
    {
        "id": 3044730,
        "name": "AssassinGamer5_",
        "allianceId": 154174,
        "allianceName": "JustKrish",
        "equippedFlag": 13,
        "pixelsPainted": 125145,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB+ElEQVR42nyTz2sTbxDGP/NumhT6pdnQ5BubJm1MQRtIG5GqiFHpVVBR68XeixGpnvwX9OLBW68FDx6Uloq14KFg1KaJRiroQfHHQUV7ECPGX1hHdi1Rs1sHBpbnndnnfZ95xvB3SBZTTIn1cgOiUUQjoHHQbuTtJjgJWPhFBsJ9GG1HFPDNEGgvaAKinuYBMes2tmYCtAe6mj/ow6rzD2a/TP6qt6wMFN/B4a8u7h8nihPk81up3b/bxH7gvmOFDObieuyzM9e0eqeqT58819mZqy3n4oj7xnxDx/CwC7dLSwwN5bh8ZZpGo0Eg0DowxSBxesXLfnR0TAc253Qwt2UNM3p64oyPmKKkfK4/Pn7K50neuriD9fgcGBP0afCO2ek17eiFVtVH9o5g27+9IiJUKw890zHwmjQcj6/pYIyltdojLd2sqGUFNBjscHHne0/hgM7NV5rsXYhjpqJ5AZNtqnOO8rdKFaamLvH500eGh3ewuvrFZUomN7KrsI2FG9OEOyMI0AG8gkl3NkE4lgUKu7fz4f0KYTtMPr+TUOg/InaMc2fPs7z8gH37R+m0bfoRAqjt3ET+3IfvsFhHssFojNxgnvLiPQ4eOkJ/OsVSuUx5YZ4IShtqP4O6r23TUEzA9W5E/weNuY4TZ4EeO7Zvrf8ZAAD//6Kq5Y/DJEC3AAAAAElFTkSuQmCC",
        "discord": "AssassinGamer5_"
    },
    {
        "id": 3627666,
        "name": "HeroFR",
        "allianceId": 62822,
        "allianceName": "Ado France",
        "equippedFlag": 75,
        "pixelsPainted": 124768,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAArUlEQVR42mLRCJjHgASur09kQAXvZFWRuUwMJAJGuA21+xrgolEfHzIwMCzjl4eLePCxoWhAVo0LQPQwEamagYFhx6dfIBuW8skxMDBEf3rEwMCAzIZz0WSh1FI+OTgDP5cF2QxiAAuy7XBtyG5YyieHzAWFEpGehgQUKJSanRqIVI2IaYJ64BGHSBp49MBVo6clrHqQVWNJfJBUhIuLPbXCFWGqZmBgAAQAAP//l+VCY33n8nIAAAAASUVORK5CYII=",
        "discord": "hero.fr"
    },
    {
        "id": 2715602,
        "name": "kirikodonut",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 119264
    },
    {
        "id": 572065,
        "name": "MattMatt",
        "allianceId": 23403,
        "allianceName": "Blue Wall",
        "equippedFlag": 75,
        "pixelsPainted": 114008,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAkUlEQVR42pxTwRHDMAgzOg/TcTpDB+sMHafbOHe54LN1wjjhBQEkxUAts7WSm3Gw0xQCTQpe76+s/P8+Pe/+RWw1a85y4IKB4fTHWFiDkrpi5xgr+EjZ+B07z+3NSiEejrCrQIR8awpRIf+3AoJalmwyaq/bjlwFbOqIViCkyCy6xGgHWL1l5+xAzOzOEQAA///g4z1Mfq7u6QAAAABJRU5ErkJggg=="
    },
    {
        "id": 2513759,
        "name": "Sillekram",
        "allianceId": 241098,
        "allianceName": "Go Seahawks!",
        "equippedFlag": 235,
        "pixelsPainted": 113142,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAiElEQVR42mLRCJjHQApg/P//P1YJzcD52DVgteH6+kRc2hjxOwlTJ0gDHvMwtSH8AFcdv/4AAwPDwkAHrJqZCAYLRD+WUEJzD1wd3CqIw9CDFas3rq9P1AycDyFRPI0fQMxiJCmmr69PZMEafHgAC5HqsKclXBGHbgOyUoK2sWCqxm8PIAAA//9W10aWStS9ZAAAAABJRU5ErkJggg==",
        "discord": "Sillekram"
    },
    {
        "id": 4693642,
        "name": "Skoll",
        "allianceId": 231602,
        "allianceName": "#The Force",
        "equippedFlag": 0,
        "pixelsPainted": 112739
    },
    {
        "id": 2715765,
        "name": "QuickMess",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 111882
    },
    {
        "id": 904093,
        "name": "Nyastra [NotMod]",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 111748,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABQklEQVR42mJhQAMVPDP/MxAAHV/SGWFsRmwa42TTGSR91RkEVPUYGFJWMVxNWs7w8Osrhg+rLjFc5jFHMYQRXXP9HHmGOFUXhi2WvBg2+xz/zLDo9h6GxpSHqC4BGRB69s//7yt2/AcBTjZOMG7nbEKhQRgEQOpA6sEWg4j3Zer/r2kywBXBNCEbgGwICIPUg/QxgVwA8qvxXU6wa+qYK/EGIEwepB6kD2wAKKCwaW76245CoxsC0gc2ABTK6ABdEzofpg9sACiKsCkE2QTD2ORB+hhBgaj75SRDCtty7M7E44o5vyIhLthwdhZBzdjEQfrASRmUODh+fmPgYufCaSO65m8/vzH8WLkT4gVCKRBfikRJyqA8AEsP+ADI76A8AUrKTMhpGpSBiAECYXpwNhNyFgXnPiKAPLcY3FJAAAAA//+nb7di8Gd4WQAAAABJRU5ErkJggg==",
        "discord": "nyastranaut"
    },
    {
        "id": 832052,
        "name": "Shysley",
        "allianceId": 31559,
        "allianceName": "CIG + Associates",
        "equippedFlag": 234,
        "pixelsPainted": 108619,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABA0lEQVR42oRSPU7DUAx2qrDRsRMXeAtDPaFegokgvWsgoViVGJCiSEhcoxLZcomOXweW3KEjYxBB5TWu89JQD5H/Ptvf95LmeU69Xd2XNLK2FltNqqrSGoAI09bCzLaahsA5d8zWsl4sg1/sd8x8KgHP2yod31Dsd+prNxExcwEcAU3TOOcA6AE2bzMpAN0YdStmANCL50+PQYAsy6wSYVZw1otl0nUdEYnI2fGhuyxP0s0On+1m3K1TI/sjvfIQiQpTC5Ov949IU++95QpAefYn/WsH+c3LDADXd9/2yR5u2jMc3laZBq8/m8kl/W822PAy8zb8nN+OtbrMIbLfAAAA//9YEWg65N1zuQAAAABJRU5ErkJggg=="
    },
    {
        "id": 1997928,
        "name": "Alone ",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 98,
        "pixelsPainted": 107957,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA+ElEQVR42mJiQAP/ocBh8pP/GgHzwGwQDWOjq2dE1+w45SnDi727GCSc3VAUgsRg4MaGJLg+RpAmRkZGRphmQgDdICZkm7EpRtYAAiCXIbsOxWZkp2PzBjaXMDGQAbaJq8INJ8oAZG+ANCMDJnT/wfy90uAWmN6fI41hiNfL23CDmNBtAml8rsnIoFffDhe/vj4RLAaSR9YMNwBmCwhomumgaEQGIMORXUFyIMJcBdOM04APbQkExUDeASUkRvSEBJK4lMaGYcD1U1cYwi+owQMalpwZkfOBZuB8uAZQoIFpwywGt0nGDG9EkrDmBYoBE6UGAAIAAP//HhiiI4AXzBcAAAAASUVORK5CYII=",
        "discord": "Alone"
    },
    {
        "id": 3721617,
        "name": "Josepollo.ofm",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 105547
    },
    {
        "id": 3513463,
        "name": "SmallDress",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 104375
    },
    {
        "id": 1236161,
        "name": "_0x1a_",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 95749,
        "discord": "_0x1a_"
    },
    {
        "id": 288258,
        "name": "pedro SFC",
        "allianceId": 27269,
        "allianceName": "SantosZone",
        "equippedFlag": 31,
        "pixelsPainted": 94439,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACeklEQVR42pRTX0gUXxg9O3uH2cXBPyv8xOUnC02KIbGzIvSwIvvSKLiGiE8iRBDSi08SQQQbPWkkoS+h7CKiZGiKCAYDK8Oi5Es++JSxujuBaSiOShaLOtz4Bgrdiq0DF4aPc8733fPdEZCH9BtI09Nw59f5NNzZMXjy6/kG/oNvNwYa/ZFQPtGsbGz4LDc8B1B5sc4ufF+JRCJPP3y90xFQtANNu/3/0tISbNuGpmn4UvLs+qvXiXvAu/8A3AeQ+WmgKMrV+vr6gWAw2CEIAnZ3d59E29pQV1eH09NTrK2t4ejoCJOTk0TvkGUZFRUVD7a2tjadu/p8Pl9fX99NVVWvKYqCsrIyNDU1obm5Gbquw7IscM7R1dWFs7MzmKb5Xpbl5OHhoeVkQE7r6+sp6iRJEhYXF9Hd3Y1cLoeRkRGoqoqqqirHJBwO4+TkJEWaSxmQu8fjgSiKmJmZQW9vL7xeL87PzzE1NYVkMomWlhaUl5f/ugXO+a3q6ur+RCKB2tpaGIaBmpoaBAIBFBUVYWFhgaZ0JiAMDg72k8aZgHPOVldXSy3L8nZ2diKTyWBiYsIhHh8fw+Vyobi4+FJXxpjXtu1S0rLl5eVwKpUa39/fx9DQkCP4G2xsbIzv7e19ZJQ2IRqNIp1OOyG63e6CBrFYDLOzs2AUlmmaTvKUMK2QTAqhtbUVfr8fwvDw8GYwGBzDP2B+fp4e0hhpmcvl+gTgkSiKNmPsbiExXW9lZSVuGEYMwM6Pn2lHkqSHnPMQnbm5uZejo6M5ekh04vE413X9rSAIIVEUQ8QlzR+7cM69PT09Jdls9vH29vaL9vZ2Wpn8O+73AAAA//86aQKAxfhPCQAAAABJRU5ErkJggg=="
    },
    {
        "id": 4387226,
        "name": "Alb3rtdsKING",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 93481,
        "discord": "alb3rtdsbtc"
    },
    {
        "id": 1635642,
        "name": "Wplace#1",
        "allianceId": 39823,
        "allianceName": "MOD",
        "equippedFlag": 31,
        "pixelsPainted": 92680,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABXUlEQVR42lxSQY7aQBCsGvlEngD8A465JL/Ayh24wzkyDyC5I34RLo7ErhZpvb9Y+MFypFbdPeNFGCO3p7urqsudANrP7wjjtb9yfH8UB373z/J/OAIrAvJ2URYBzW2mDKgV95bvsXJpYdmoBiT1/LyedgJ+T5MB5lYSspbmVnso0uoKiOWeu0u7GDkHK8rLva8w+oGh6dhdIiZMsWBwltrcZqHx47RjKBaObxdXkrW0iyGIJM8dts31ZQfw2+TXYFIHPC3nVuQ5SaHKI7t1WbowmNbmWtfEmEWiaU3hh4Dj61keDCZ1VPycr4okw4bJR5J9ZPxfjOFuPHXnbCpjVLcCapdjs5BIVGhVUFM4/GncETrJ+sd8TbE0InkNnGQUX0TSv78bZjF2tcthvxxVfHf5o12OIX3fvgcjpVXa5yUJkseVzJDsVzEGvn/LhvJrN+8QmMtZBBH4DAAA//9Sp6X0LuWenAAAAABJRU5ErkJggg=="
    },
    {
        "id": 2549199,
        "name": "Sirius",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 75,
        "pixelsPainted": 92492,
        "discord": "sirius05"
    },
    {
        "id": 2578111,
        "name": "pskt",
        "allianceId": 124901,
        "allianceName": "pienchiki",
        "equippedFlag": 181,
        "pixelsPainted": 91814,
        "discord": "pskateboard"
    },
    {
        "id": 2105603,
        "name": "ComradePas",
        "allianceId": 89750,
        "allianceName": "HoloAPAC",
        "equippedFlag": 13,
        "pixelsPainted": 91231,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABu0lEQVR42mL59fUgAwMD06dbn/Y+5XOWZgCDf3xqEMaX9fv5nKUhUhBBJqZPt5g+3WJABWiCED0QcZZPe59mTl4PkVhhkYysjfnrRTD5nYGBQdBC6D3YNhaQuqmhDAwM72/8iYieu2Ipih6QWZOh7Om5gQwMDIzvljQIarBANEAYyABZMCJ79YqlyYz/z7REZK+GOglsFZpquB4Qw0KIMdxcn4GBITI9r/2fhMLsKrjzIErh3oM4SVCDhQmigiU8qTbS67ai9fsbfxgYGLZcfQtRHZme9yC17UFqG9Q/DAxMcN80L9/GwMDwWclq8dqXEEZXfzfEoN97tsIdjOJLVhdvBgYGe19fZEGIQXDvgTz9/saf36KqDAwMP3hFGTBA2LXfDAwMJwzOMzAw7NhwG+QzXhGmZ9iUQsAqLVaIUgYGBhcbZSZeEZA3ygpLkRXJbd4qt3krnFtWWOoRoOoRoAr1NAMDw5LG4LLC0oObN6MZf3Dz5rLCUuT4Yfy9owlZRUz9WgYGBm8nOwg3NlgcLvXnzT+QBidJhp3zm85dfd+3ah9EAq6agYFhwQJQSipNjnexUYaIAAIAAP//OM6/isd06EEAAAAASUVORK5CYII=",
        "discord": "comradepas"
    },
    {
        "id": 3317000,
        "name": "TAS_Program",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 38,
        "pixelsPainted": 86656
    },
    {
        "id": 766573,
        "name": "Alexandre",
        "allianceId": 23403,
        "allianceName": "Blue Wall",
        "equippedFlag": 75,
        "pixelsPainted": 85548
    },
    {
        "id": 1971709,
        "name": "Floaf",
        "allianceId": 94933,
        "allianceName": "Lamia",
        "equippedFlag": 0,
        "pixelsPainted": 85109
    },
    {
        "id": 2761609,
        "name": "JJ",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 241,
        "pixelsPainted": 84486,
        "discord": "jjhori"
    },
    {
        "id": 4141918,
        "name": "BAKA",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 194,
        "pixelsPainted": 84082,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAiklEQVR42mJioBDgNYBvZ8Z/EManhhGbJnwaPrnPYMRrIyEXoPMZkSVgpuNyBbI8Tpcga0Z3ATaDmdA1Y3MFjA2SwxlG2DQguwCXS5iIDWlcfmZCV/DzrvV/EEZXiCyOMwCRNRLDJghwuYbopEwWgNmIzdnYXMOEyxB25aPwgAKxSfI7KQAQAAD//+0heXUFF7trAAAAAElFTkSuQmCC"
    },
    {
        "id": 1886764,
        "name": "Crumbs",
        "allianceId": 124582,
        "allianceName": "Fixing Homestuck",
        "equippedFlag": 0,
        "pixelsPainted": 84036,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAABAElEQVR42pSSMW7DMAxFmcKAph6hgLtp0uDZ52ABbrmAly7aeoLs3bwZCC/QoXfQwKXsVN8hk7ciYKAqamLAGgzC0Pvio9TM4wJb1gNsXH9Au3fbgNPhWDE3I65aEpH377e8W0T+M02uHl9fYoxE1AZn8PPn19oJtltVmVlEpmm66dCUDVjtvVdVIvpZlw4hWKGq3nurmbnSaKoA730IQURUFQBSSnelmbkiy/nmB3EB5nFp0Z0Ox4+nXZZRVUS0oBYvzK58S7ndvu+HYTB7+wIAIs7jUjtYXu7HTkBEETkPAF0NpJS6rrPIksl/roCzyd7FGAGAiPKFlgP4DQAA///TAHqOymRnCQAAAABJRU5ErkJggg=="
    },
    {
        "id": 3443032,
        "name": "Bandit Bigears",
        "allianceId": 189806,
        "allianceName": "Big Bandit",
        "equippedFlag": 0,
        "pixelsPainted": 80107,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAADT0lEQVR42mxSXWxTZRh+enpOe47926ytadNFYvdTkkUHs4u6bG4zs8Xq3DQmJHVeAF6wQIFolBvFiIkSEy4wYmLIbsgYUTcipRlswckYsJVRF9lGGIww1sooUM46dnq28/OZU6xB4Em+9/t53+fJ8355KQCMb0uwAU9Aw5HtRdp6QsoR2vFBnXaggtvX19aEXx9o6onserQqMzbjs3js4wC8hbfSreuMTd2RRH34rYMAbHRL27vuG15CD0xVfvnRfF2GnLy+zfZmqTclpKAIEsg9GW2j38aGIz+9vW3nwZ1f62o2VK/ejzuqeEdzQh05/EtQJgr8SwoS3x3aRxrs3hSfBCQCStWDdhgh8tmKyq/ik7nyVzdoLswUCxdtyzuiXqiuaicALIyAS/W9mJ26gTXPVueTOjMFGCisop2I1nLMQBpYCBGkryfxNGV+IDA3cfWAU2/FaJZHMQMEHD4syUsQZ+7mC6QFCa7ZYtzXP4WAE7AcBTiZhslu0Vq4Sofbwz3TkrDJ6xXwW7OMrcO1INMxmDzPYDGZw+ndI+jjjfix8yRMVS/CX2LCmnAVrnSNPHCphf6/Lxzrj58NdXFtmP+wDoYdnajxDeFaL49DG1vx3KIJJ06cwRaLB4nWMvTOnRF3vbeZy7eghTfc1evLl6171hbpYNr7O6Q/fkZ8phkOXwNuPl+PdeIqRCqasbq1BHq7EefPje55bDKi0Wh3UsqQTv4U2TiyQoZ7TpGkQMimC4Tsm71Lrq2kyUVxjoyPJW4e7z7a/phAKBSqVBRlhRBCVFUli+kMeRQKv0yaXnlt4WGe7uHL4ODgbrvd/hLLskEzawZnMOIWfxvpuXn8FR9H31A/ciuiennq8jupW6lj//1BAY2NjZ/7/f7vr1jLUPqnC44Yi5bzbty+z+HsRByZ7D0QRaWKbEWuAud/Ah63JxIIBGKUrEKZSUDHiOBpCa4SF1RRhpUzI5cVJianJ7sKHP2/e7E2ocFAoI9hGHqs/zjmX25HbtkAiFlIv36DZVUEy7Gwchbbgb37u91O9+mh0eEf8g46OjoOT16cOEcpOgN0OtAQsDb2BbzRT1Eb+wSLuQyIpEIVVXy2+WNjeUnZJUWRne8HWyr+CQAA//9HDmyEemfzqAAAAABJRU5ErkJggg==",
        "discord": "H3c4t3"
    },
    {
        "id": 161,
        "name": ".phil",
        "allianceId": 4,
        "allianceName": "FIES",
        "equippedFlag": 110,
        "pixelsPainted": 80007,
        "discord": ".phil"
    },
    {
        "id": 1121204,
        "name": "SleepyRabbit",
        "allianceId": 45896,
        "allianceName": "ManePxls",
        "equippedFlag": 205,
        "pixelsPainted": 79597,
        "discord": "Alicitzen"
    },
    {
        "id": 4404732,
        "name": "CrazyComb",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 79371,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACIElEQVR42myRS2sTXRjHn3NmOpNMJk2Td9I0F9q+1RZrUhC6iAsv3QiKFl0IUfQLuHUhLv0W3bhRRKSgC0GkBbW4cKHYxi6UEmsyadJm0sk9M0lmzswRb82FPNvz/53/+Z2HXVqh0D8MpuFR8OJGA4n7FZsAS+zuKduXxcAYhz6onuOyU5K/bjnflzSZj9aMEfrvWmb6yoOjvOC04q6Mmdp4s7aeyeRO/D8eEQ0PLe4akSMA9xYYJlGb7YqqgE0/fXj9/NnD45GdoKC5OUBoGGATPpWu5nLKfl65e1+UAntKKVv2Ld46ZTF4mENn73PMhTthWnaO+sNx4cvLdH2mWtfaGk9tZhBACLydmvSfoY2NJRIJyzl77WrllXLeVosfaxPWb4eNO6j7JIwAJGnz7SPZe1EMRQVSe7JqfksVi6WWbv6NLa3QboNlQ9OzAJeftijIcnIyIJBjt8tcvAQAtPfn+wa5kT4v5B0jfHDcF5ubZJmBrfY4MBhC1XfTXlhenOVYj0twTPkNtNsAxt2/2z8chntn9BBNXzg9X1SrzIi4ldxmrDZLOwMNvwCWgRsxsvZi9eylm3mNV4k7XeICgdAo+h4UhgEA1DL15esJYpmKWjGxg+dJVi0nvxYc0ESUDAKWjTYPxfUfXCMno3b5QEduh6m1qKbbUY/qYo1BaUphR8UIwTaawxi3tx6fxLFCoTYzIWUOZIIXeoGfAQAA//9n4umnxXgwIwAAAABJRU5ErkJggg=="
    },
    {
        "id": 960236,
        "name": "Bubule",
        "allianceId": 44094,
        "allianceName": "Queers of Riga",
        "equippedFlag": 120,
        "pixelsPainted": 79336,
        "discord": "bubule666"
    },
    {
        "id": 5718843,
        "name": "DustyBulb",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 78113,
        "discord": "NEGRO LAND je vous baise"
    },
    {
        "id": 4147457,
        "name": "Mr Culichi JR",
        "allianceId": 184718,
        "allianceName": "DgoO00",
        "equippedFlag": 0,
        "pixelsPainted": 78054
    },
    {
        "id": 3038112,
        "name": "Viknut31",
        "allianceId": 118113,
        "allianceName": "CafeDesIllusions",
        "equippedFlag": 0,
        "pixelsPainted": 77938,
        "discord": "Viknut31"
    },
    {
        "id": 1344259,
        "name": "ImBadArt",
        "allianceId": 207642,
        "allianceName": "The Devourer",
        "equippedFlag": 107,
        "pixelsPainted": 77863,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABBUlEQVR42mJhgIKE75/+MxABFnDyMcLUgthMpGjGppYFm6J1h8qwag6y68IQY0Q3EZdmXIbAXTBtszhDlu9LMPva4k1YNWvF+mGoZUJXhEszLjmUMACZ/I5BkEHI7z2DBH88w4uPC8HiMPa7TYJgNciAiRjb8LkKJRDRTccFQC6pmX0D0wuwgIEZBFIIAiAvwbwCdhHDJlQXtKRqYNgC0wQDcM1I3gG5ggmmGV0DyHaQJhjGZTAjiPi2ivM/skaYQhgbFv+wWIGpk1nyjBFswJMYqf/IGmAGgGxGjwFkF3CFfYcYAHMFugHoLoABkEtAmuFegAGQS9BdgA4+uc9A0QMIAAD//xqNg/fLM7qkAAAAAElFTkSuQmCC",
        "discord": "imbadart"
    },
    {
        "id": 6102847,
        "name": "NGK IS BACKKKKKK",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 77092,
        "discord": "NGK_W          ds844d4df"
    },
    {
        "id": 3444807,
        "name": "Violezine",
        "allianceId": 17179,
        "allianceName": "Hatsune Discord",
        "equippedFlag": 0,
        "pixelsPainted": 76656,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAACuElEQVR42iSSTYgcRRTHq15VdU/XTO+m3Z6dmV3X7CEKCSYqingWNIqCH4jgxUPiwVtEEEJE3EUxYPDiZU+BHMRDwIuglyTgB4gHIUIurpd8iMyanZ6eTM92dVW9qpJOfrzTn/fe4cef53k+WutnWbacpr1USimjiHPOCSGIaAwqpar5wb2qKqf3xuP/+Git35JnWZb1elLKThzHDw6cc7rFzudzWXTakHrIsqyfZ+vDwbcXLx3eWNtYH3728QX69zW2e+X8ufNHRg+ld36xt/8cDvN85VCWZezE8WPDUf/a5Uuzilb//HU0uvXKc6u9yEURnnxmkD7+gr7561eXb7z06ovWWquRp0vdNE1v3gVC8J3nBwJAcBDBrb5+lhqcjb/ZfPPMNuxEaXdpqVfNFSRJ0ulEnoQL758QAEnMEgGxjBdXvoaYxiu3SYAjJ9/75IOtbrebyBjiWEgpPz/9BAfW/mZEcMpZ4OC78pAuT507cxaizqenjydJEseiNcgYY94xzoAGxrhghFFCCJn+sB102H7r0fLqDgMCgnHOgRACAI54cp8QAuXsja3fKAN0AMDf/fL3iKUk0HYIAUR01hJKg6cOgxyARfz+i5ed9c5Z7/3Fj57VuJB5QGcREbS2ddMoFFs7f/y0q4xDtuLnB7MavUamrW+0UxZrTWxjjEFQSi0Wde+p1z489eT+eE/pMB2rurHa+tq4usEGfWP8dz/eOlhopRTbPPyIiATnUBWTo+udqz/fWc+X0RPrgja+MaTGjnz67dXNxyZFMdkv2XA04IwTGpYePqb+vbExXLaeGnSNdcqGA4O1xd3r1123P9mfFWXJy7LknFMIADxUrraacxC0FWJDQPTaBB/8dDqbTKft8t548qCYrYHKxJoJwRgNbRgoolcG5w2zeLcoir3x5P8AAAD//zdeb3yHGRf+AAAAAElFTkSuQmCC",
        "discord": "Violezine"
    },
    {
        "id": 3779390,
        "name": "Saint vergerons",
        "allianceId": 150921,
        "allianceName": "nano propagada",
        "equippedFlag": 0,
        "pixelsPainted": 76417
    },
    {
        "id": 4211638,
        "name": "SternClock",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 75828
    },
    {
        "id": 4798191,
        "name": "ExactMask",
        "allianceId": 0,
        "allianceName": "",
        "equippedFlag": 0,
        "pixelsPainted": 75639
    },
    {
        "id": 3424757,
        "name": "z7_unikante56",
        "allianceId": 172443,
        "allianceName": "ISLT Planetside2",
        "equippedFlag": 0,
        "pixelsPainted": 74998,
        "picture": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAAX0lEQVR42mJJ+P6JgRTAxEAiGA4aGP6DAVZxrIKMaBKMjIwQxs+71gwMDGxKR5AF////z4RHNZogxGgmXBK4BKFOIlI1AwMDS+KPz1hdBU8yCd8/IathHAZpCRAAAP//Zfw24favw1YAAAAASUVORK5CYII=",
        "discord": "z7_unikante56"
    }
]

export const AllianceWeek: GenericLeaderboardEntry[] = [
    {
        "id": 159929,
        "name": "gafa",
        "pixelsPainted": 6313858
    },
    {
        "id": 165,
        "name": "bapo",
        "pixelsPainted": 4616963
    },
    {
        "id": 18203,
        "name": "Traffictwt",
        "pixelsPainted": 3170839
    },
    {
        "id": 62591,
        "name": "UABOGANG",
        "pixelsPainted": 1428602
    },
    {
        "id": 178785,
        "name": "lokal",
        "pixelsPainted": 1131395
    },
    {
        "id": 23403,
        "name": "Blue Wall",
        "pixelsPainted": 1049344
    },
    {
        "id": 39823,
        "name": "MOD",
        "pixelsPainted": 1028287
    },
    {
        "id": 202503,
        "name": "Sasavot",
        "pixelsPainted": 910467
    },
    {
        "id": 39971,
        "name": "Ruspixel",
        "pixelsPainted": 837689
    },
    {
        "id": 147284,
        "name": "Wankil vrai",
        "pixelsPainted": 742817
    },
    {
        "id": 110721,
        "name": "SnowCommunity",
        "pixelsPainted": 727913
    },
    {
        "id": 238617,
        "name": "RDJAVICOMMUNITY",
        "pixelsPainted": 693031
    },
    {
        "id": 45896,
        "name": "ManePxls",
        "pixelsPainted": 626032
    },
    {
        "id": 115114,
        "name": "Mayni prod.",
        "pixelsPainted": 612942
    },
    {
        "id": 264,
        "name": "XET",
        "pixelsPainted": 605724
    },
    {
        "id": 222634,
        "name": "stoprickyvoid",
        "pixelsPainted": 573975
    },
    {
        "id": 164378,
        "name": "W reals W",
        "pixelsPainted": 557019
    },
    {
        "id": 86979,
        "name": "FreakLand",
        "pixelsPainted": 556136
    },
    {
        "id": 647,
        "name": "Missão",
        "pixelsPainted": 541584
    },
    {
        "id": 30696,
        "name": "UT\u0026DR",
        "pixelsPainted": 497747
    },
    {
        "id": 66809,
        "name": "wEspaña",
        "pixelsPainted": 485642
    },
    {
        "id": 213,
        "name": "incidente",
        "pixelsPainted": 467327
    },
    {
        "id": 18,
        "name": "GER FLAG",
        "pixelsPainted": 434405
    },
    {
        "id": 154917,
        "name": "Only Antoine",
        "pixelsPainted": 416032
    },
    {
        "id": 76735,
        "name": "The Swarm",
        "pixelsPainted": 406711
    },
    {
        "id": 48,
        "name": "Viet Builders",
        "pixelsPainted": 396070
    },
    {
        "id": 7606,
        "name": "Portugal ❤",
        "pixelsPainted": 388377
    },
    {
        "id": 22257,
        "name": "SEcord",
        "pixelsPainted": 381150
    },
    {
        "id": 35483,
        "name": "PixelPeru",
        "pixelsPainted": 372974
    },
    {
        "id": 5257,
        "name": "mamamountz",
        "pixelsPainted": 364791
    },
    {
        "id": 103156,
        "name": "SHURMANOS",
        "pixelsPainted": 360783
    },
    {
        "id": 87930,
        "name": "alianzaghost",
        "pixelsPainted": 317085
    },
    {
        "id": 80416,
        "name": "Glossy Alliance",
        "pixelsPainted": 306999
    },
    {
        "id": 27516,
        "name": "LBDP",
        "pixelsPainted": 306763
    },
    {
        "id": 20,
        "name": "Deutschland",
        "pixelsPainted": 304409
    },
    {
        "id": 62822,
        "name": "Ado France",
        "pixelsPainted": 285246
    },
    {
        "id": 231602,
        "name": "#The Force",
        "pixelsPainted": 275721
    },
    {
        "id": 731,
        "name": "tubblings",
        "pixelsPainted": 269427
    },
    {
        "id": 1861,
        "name": "France",
        "pixelsPainted": 268051
    },
    {
        "id": 35676,
        "name": "Eefos border",
        "pixelsPainted": 268019
    },
    {
        "id": 1111,
        "name": "tropa do rataque",
        "pixelsPainted": 261895
    },
    {
        "id": 133032,
        "name": "DE MONARHIJA UA",
        "pixelsPainted": 258902
    },
    {
        "id": 167502,
        "name": "F.E.S🦍",
        "pixelsPainted": 257696
    },
    {
        "id": 1106,
        "name": "Os Guri do Inter",
        "pixelsPainted": 253009
    },
    {
        "id": 59492,
        "name": "Yara’s Padik",
        "pixelsPainted": 252260
    },
    {
        "id": 80516,
        "name": "TheSwarm",
        "pixelsPainted": 249740
    },
    {
        "id": 50060,
        "name": "HoloGoonFR",
        "pixelsPainted": 248687
    },
    {
        "id": 55049,
        "name": "Urbanshade",
        "pixelsPainted": 242576
    },
    {
        "id": 189114,
        "name": "Hoshimiya",
        "pixelsPainted": 230024
    },
    {
        "id": 173945,
        "name": "MCX GANG",
        "pixelsPainted": 225918
    }
]

// Alliance mock data
export const AllianceToday: GenericLeaderboardEntry[] = [
    {
        "id": 165,
        "name": "bapo",
        "pixelsPainted": 398636
    },
    {
        "id": 238617,
        "name": "RDJAVICOMMUNITY",
        "pixelsPainted": 292440
    },
    {
        "id": 159929,
        "name": "gafa",
        "pixelsPainted": 245321
    },
    {
        "id": 18203,
        "name": "Traffictwt",
        "pixelsPainted": 214479
    },
    {
        "id": 222634,
        "name": "stoprickyvoid",
        "pixelsPainted": 123404
    },
    {
        "id": 139379,
        "name": "додикс",
        "pixelsPainted": 75823
    },
    {
        "id": 290075,
        "name": "Gatitoss",
        "pixelsPainted": 68145
    },
    {
        "id": 264,
        "name": "XET",
        "pixelsPainted": 65979
    },
    {
        "id": 231602,
        "name": "#The Force",
        "pixelsPainted": 64956
    },
    {
        "id": 39823,
        "name": "MOD",
        "pixelsPainted": 63186
    },
    {
        "id": 235909,
        "name": "ACK!!",
        "pixelsPainted": 57156
    },
    {
        "id": 178785,
        "name": "lokal",
        "pixelsPainted": 53703
    },
    {
        "id": 62591,
        "name": "UABOGANG",
        "pixelsPainted": 52402
    },
    {
        "id": 202503,
        "name": "Sasavot",
        "pixelsPainted": 51054
    },
    {
        "id": 211355,
        "name": "da mami tas apre",
        "pixelsPainted": 51007
    },
    {
        "id": 647,
        "name": "Missão",
        "pixelsPainted": 48781
    },
    {
        "id": 70173,
        "name": "Wizy",
        "pixelsPainted": 46098
    },
    {
        "id": 35483,
        "name": "PixelPeru",
        "pixelsPainted": 43958
    },
    {
        "id": 155206,
        "name": "Escudo de Mexico",
        "pixelsPainted": 43700
    },
    {
        "id": 80516,
        "name": "TheSwarm",
        "pixelsPainted": 43414
    },
    {
        "id": 45896,
        "name": "ManePxls",
        "pixelsPainted": 40991
    },
    {
        "id": 162415,
        "name": "Frente Army",
        "pixelsPainted": 40785
    },
    {
        "id": 103156,
        "name": "SHURMANOS",
        "pixelsPainted": 39775
    },
    {
        "id": 89373,
        "name": "ALIANZA LUISARDO",
        "pixelsPainted": 39688
    },
    {
        "id": 292160,
        "name": "Pelicanger",
        "pixelsPainted": 38961
    },
    {
        "id": 48,
        "name": "Viet Builders",
        "pixelsPainted": 38924
    },
    {
        "id": 30696,
        "name": "UT\u0026DR",
        "pixelsPainted": 38886
    },
    {
        "id": 263231,
        "name": "TOP TOWERS MURAL",
        "pixelsPainted": 38486
    },
    {
        "id": 39971,
        "name": "Ruspixel",
        "pixelsPainted": 37632
    },
    {
        "id": 22257,
        "name": "SEcord",
        "pixelsPainted": 36613
    },
    {
        "id": 76735,
        "name": "The Swarm",
        "pixelsPainted": 36332
    },
    {
        "id": 87930,
        "name": "alianzaghost",
        "pixelsPainted": 35966
    },
    {
        "id": 80416,
        "name": "Glossy Alliance",
        "pixelsPainted": 34600
    },
    {
        "id": 213,
        "name": "incidente",
        "pixelsPainted": 33157
    },
    {
        "id": 53806,
        "name": "ANDORRADARKNESS",
        "pixelsPainted": 32615
    },
    {
        "id": 280283,
        "name": "【 M + E 】",
        "pixelsPainted": 29253
    },
    {
        "id": 23403,
        "name": "Blue Wall",
        "pixelsPainted": 28774
    },
    {
        "id": 179025,
        "name": "Monterrey",
        "pixelsPainted": 28594
    },
    {
        "id": 5257,
        "name": "mamamountz",
        "pixelsPainted": 27992
    },
    {
        "id": 27516,
        "name": "LBDP",
        "pixelsPainted": 27812
    },
    {
        "id": 1106,
        "name": "Os Guri do Inter",
        "pixelsPainted": 27103
    },
    {
        "id": 173945,
        "name": "MCX GANG",
        "pixelsPainted": 26628
    },
    {
        "id": 154917,
        "name": "Only Antoine",
        "pixelsPainted": 25212
    },
    {
        "id": 167502,
        "name": "F.E.S🦍",
        "pixelsPainted": 24817
    },
    {
        "id": 18901,
        "name": "Athletico",
        "pixelsPainted": 24457
    },
    {
        "id": 188689,
        "name": "w faps?",
        "pixelsPainted": 23803
    },
    {
        "id": 1111,
        "name": "tropa do rataque",
        "pixelsPainted": 23342
    },
    {
        "id": 66809,
        "name": "wEspaña",
        "pixelsPainted": 23318
    },
    {
        "id": 952,
        "name": "Catapimbas",
        "pixelsPainted": 22728
    },
    {
        "id": 240213,
        "name": "LA C13",
        "pixelsPainted": 22707
    }
]

// Helper function to get mock data based on type and period
export function getMockData(type: "country" | "player" | "alliance", period: string): GenericLeaderboardEntry[] {
  switch (type) {
    case "country":
      return period === "week" ? CountryWeek : CountryToday;
    case "player":
      return period === "week" ? PlayerWeek : PlayerToday; 
    case "alliance":
      return period === "week" ?  AllianceWeek : AllianceToday;
    default:
      return [];
  }
}