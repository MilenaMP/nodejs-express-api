import { ok, noContent, created, badRequest} from "../utils/https-helper";
import * as MovieRepository from "../repositories/movies-repository";
import * as HttpResponse from "../utils/https-helper";
import { MovieModel } from "../models/movie-model";
import { DetailsModel } from "../models/details-model";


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

export const createMovieService = async(movie:MovieModel) => {
    let response = null;

    if (Object.keys(movie).length !== 0) {
        await MovieRepository.insertMovie(movie);
        response = HttpResponse.created();
    } else {
        response = await HttpResponse.badRequest();
    }

    return response;
}

export const deleteMovieService = async(id:number) => {
    let response = null;
    const isDeleted = await MovieRepository.deleteOneMovie(id); 

    if(isDeleted) {
        response = await HttpResponse.ok({ message: "Movie deleted successfully" });
    } else {
        response = await HttpResponse.badRequest();
    }

    return response;
}

export const updateMovieService = async (id:number, details: DetailsModel) => {
  const data = await MovieRepository.findAndModifyMovie(id, details);
  let response = null;

  if (Object.keys(data).length === 0) {
    response = await HttpResponse.badRequest();
  } else { 
    response = await HttpResponse.ok(data);
  }  
  
  return response;
} 