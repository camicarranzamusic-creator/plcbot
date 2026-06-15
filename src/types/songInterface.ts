export interface DiscoverySong {
    Acousticness: number;
    Artist: string;
    ArtistFanbase: number;
    ArtistFollowers: string;
    ArtistImage: string;

    BatchId: string;
    CreatedOn: string;
    ExpiresOn: string;

    Danceability: number;
    Energy: number;
    Instrumentalness: number;
    Liveness: number;
    Loudness: number;
    Speechiness: number;
    Tempo: number;
    Valence: number;

    Id: number;

    InteractedThisWeek: boolean;
    IsFeatured: boolean;
    IsLabel: boolean;

    Listens: number;
    Placements: number;

    MainGenres: string;
    Partner: string;

    Playlistability: string;
    Popularity: number;
    PromotionDays: number;
    Ranking: number;

    ReleaseDate: string;
    Reviews: number;

    SongDuration: number;

    SongImage: string;
    SongName: string;
    SongPreviewUrl: string;

    SpotifyArtistId: string;
    SpotifySongId: string;

    Views: number;

    dbArtistId: number;
    dbBudgetId: string;
}