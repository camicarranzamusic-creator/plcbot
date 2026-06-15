export interface User {
    id: string;
    email: string;
    password_hash: string;
}

export interface PlcSession {
    playlister_id: string;
    session_name: string;
    user_id: string;
    email: string;
    password: string;
    token: string | null;
    isActive: boolean
}

export interface PlcPlaylist {
    playlist_id: string;
    playlister_id: string;
    playlist_name: string;
    genres: string[];
    songs: number;
    room_genres: string[];
}

export type UserFullData = {
    user: User;
    sessions: (PlcSession & {
        playlists: PlcPlaylist[];
    })[];
};