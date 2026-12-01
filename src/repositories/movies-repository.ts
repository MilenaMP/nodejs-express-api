interface MovieModel {
    id:number
    name:string
}

const database: MovieModel[] = [
    {id: 1, name: "Jogos Vorazes (2012)"},
    {id: 2, name: "Jogos Vorazes: Em Chamas (2013)"},
];

export const findAllMovies = async (): Promise<MovieModel[]> => {
    return database;
}

export const findMovieById = async (id:number):Promise<MovieModel | undefined> =>{
    return database.find(movie => movie.id === id); 
}

