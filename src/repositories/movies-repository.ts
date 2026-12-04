import { DetailsModel } from "../models/details-model";
import { MovieModel } from "../models/movie-model";

const database: MovieModel[] = [
    // ==========================================
    // JOGOS VORAZES
    // ==========================================
    {
        id: 1,
        name: "Jogos Vorazes",
        franchise: "Jogos Vorazes",
        director: "Gary Ross",
        genre: "Ação / Ficção científica",
        releaseYear: 2012,
        duration: 142,
        details: {
            synopsis: "Katniss se voluntaria para participar de uma competição mortal em uma sociedade distópica.",
            classification: "14 anos",
            language: "Inglês"
        }
    },
    {
        id: 2,
        name: "Jogos Vorazes: Em Chamas",
        franchise: "Jogos Vorazes",
        director: "Francis Lawrence",
        genre: "Ação / Ficção científica",
        releaseYear: 2013,
        duration: 146,
        details: {
            synopsis: "Katniss e Peeta enfrentam uma nova edição dos Jogos Vorazes.",
            classification: "14 anos",
            language: "Inglês"
        }
    },
    {
        id: 3,
        name: "Jogos Vorazes: A Esperança - Parte 1",
        franchise: "Jogos Vorazes",
        director: "Francis Lawrence",
        genre: "Ação / Ficção científica",
        releaseYear: 2014,
        duration: 123,
        details: {
            synopsis: "Katniss se torna o símbolo de uma revolução contra a Capital.",
            classification: "14 anos",
            language: "Inglês"
        }
    },
    {
        id: 4,
        name: "Jogos Vorazes: A Esperança - O Final",
        franchise: "Jogos Vorazes",
        director: "Francis Lawrence",
        genre: "Ação / Ficção científica",
        releaseYear: 2015,
        duration: 137,
        details: {
            synopsis: "Katniss participa da batalha final para derrubar o presidente Snow.",
            classification: "14 anos",
            language: "Inglês"
        }
    },
    {
        id: 5,
        name: "Jogos Vorazes: A Cantiga dos Pássaros e das Serpentes",
        franchise: "Jogos Vorazes",
        director: "Francis Lawrence",
        genre: "Ação / Ficção científica",
        releaseYear: 2023,
        duration: 157,
        details: {
            synopsis: "A história acompanha o jovem Coriolanus Snow durante a décima edição dos Jogos.",
            classification: "14 anos",
            language: "Inglês"
        }
    },
    {
        id: 6,
        name: "Jogos Vorazes: Amanhecer na Colheita",
        franchise: "Jogos Vorazes",
        director: "Francis Lawrence",
        genre: "Ação / Ficção científica",
        releaseYear: 2026,
        duration: 0,
        details: {
            synopsis: "A história acompanha Haymitch Abernathy durante o Massacre Quaternário.",
            classification: "A confirmar",
            language: "Inglês"
        }
    },
];

export const findAllMovies = async (): Promise<MovieModel[]> => {
    return database;
};

export const findMovieById = async (id:number):Promise<MovieModel | undefined> =>{
    return database.find((movie) => movie.id === id); 
};

export const insertMovie = async (movie: MovieModel) => {
    database.push(movie);
};

export const deleteOneMovie = async (id:number) => {
    const index = database.findIndex((movie) => movie.id === id);

    if (index !== -1) {
        database.splice(index, 1);
        return true;
    } else {
        return false;
    }
}

export const findAndModifyMovie = async (id:number, details:DetailsModel):Promise<MovieModel> => {
      const movieIndex = database.findIndex(movie => movie.id === id);

    if (movieIndex !== -1) {
        database[movieIndex].details = details;
    }
    return database[movieIndex];
}