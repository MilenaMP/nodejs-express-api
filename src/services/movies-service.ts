import { OK, noContent} from "../utils/https-helper";

export const getMoviesService = async () => {
    const data = {movie: "The Hunger Games"};
    let response = null;

    if(data) {
        response = await OK(data);
    } else {
        response = await noContent();
    }

    return response;
};