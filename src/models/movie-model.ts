export interface MovieModel {
    id: number;
    name: string;
    franchise: string;
    director: string;
    genre: string;
    releaseYear: number;
    duration: number;
    details: {
        synopsis: string;
        classification: string;
        language: string;
    };
}