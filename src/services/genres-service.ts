import * as repository from "../repositories/genres-repository";
import * as HttpResponse from "../utils/https-helper";

export const getGenresService = async () => {
    const data = await repository.findAllGenres();
    const response = HttpResponse.ok(data);
    return response;
};