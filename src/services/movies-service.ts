import { ok, noContent} from "../utils/https-helper";
import * as MovieRepository from "../repositories/movies-repository";
import * as HttpResponse from "../utils/https-helper";


export const getMoviesService = async () => {
    const data = await MovieRepository.findAllMovies();
    let response = null;

    if(data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }

    return response;
};

export const getMovieByIdService = async(id:number) => {
    const data = await MovieRepository.findMovieById(id);
    let response = null;

    if(data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }

    return response;
};