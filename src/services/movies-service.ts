import { OK, noContent} from "../utils/https-helper";
import * as MovieRepository from "../repositories/movies-repository";

export const getMoviesService = async () => {
    const data = await MovieRepository.findAllMovies();
    let response = null;

    if(data) {
        response = await OK(data);
    } else {
        response = await noContent();
    }

    return response;
};