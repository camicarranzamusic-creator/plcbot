export interface RoomSong {
    Id: number;
    BatchId: string;
    dbArtistId: number;
    IsLabel: boolean;
    IsFeatured: boolean;
    SpotifyArtistId: string;
    Artist: string;
    ArtistImage: string;
    SpotifySongId: string;
    SongName: string;
    SongImage: string;
    SongDuration: number;
    SongPreviewURL: string;
    MainGenres: string;
    Playlistability: string;
    Danceability: number;
    Acousticness: number;
    Energy: number;
    Instrumentalness: number;
    Liveness: number;
    Loudness: number;
    Valence: number;
    Tempo: number;
    Speechiness: number;
    ReleaseDate: string;
    Popularity: number;
    Views: number;
    Listens: number;
    Reviews: number;
    Placements: number;
    Ranking: number;
    PromotionDays: number;
    dbBudgetId: string;
    CreatedOn: string;

    rn: number;
    Source: number;
    ArtistFollowers: number;
    Fanbase: number;

    MyPlacementProposalsToday: number;
    MyReviewProposalsToday: number;
    DistinctPlaylistersToday: number;
    PlacementUsersToday: number;
    ReviewUsersToday: number;
    PlacementProposalsToday: number;
    ReviewProposalsToday: number;

    Activity7: number;
    DistinctPlaylisters7: number;
    MinutesLeftInRoom: number;

    BaseMomentum: number;
    UrgencyMultiplier: number;
    Activity7Boost: number;
    Activity7BoostApplied: number;
    Momentum: number;
    MomentumDots: number;
    MomentumTag: string;
    MomentumDescription: string;
}