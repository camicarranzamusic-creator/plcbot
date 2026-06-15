export interface QueueSong {
    Id: number;
    Partner: string;
    Workspace: "rooms" | "discover" | string;

    dbArtistId: number;

    Artist: string;
    ArtistImage: string;

    SongName: string;
    SongImage: string;
    SongDuration: number;
    SongPreviewURL: string;

    SpotifyArtistId: string;
    SpotifySongId: string;

    MainGenres: string;

    Acousticness: number;
    Danceability: number;
    Energy: number;
    Instrumentalness: number;
    Liveness: number;
    Loudness: number;
    Speechiness: number;
    Tempo: number;
    Valence: number;

    Popularity: number;
    Position: number;

    CreatedOn: string;
    EndingOn: string;
    ReleaseDate: string;

    EngagementDays: number;
    EngagementStatus: string;
    EngagementType: string;

    IsFeatured: number;
    IsLabel: number;
    IsRecent: number;
}