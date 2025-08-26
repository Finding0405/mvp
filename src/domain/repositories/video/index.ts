import { ApiClient } from "@network/client";
import { getVideosEndPoint } from "./apiEndPoints";
import { IGetVideo } from "@redux/videos/interfaces";

class VideosRepository implements IVideosRepository {
  public getVideos = async () => {
    const response = await ApiClient.get(getVideosEndPoint());

    console.log("Videos response", JSON.stringify(response.data));
    return response;
  };
}

const videosRepository = new VideosRepository();

export { videosRepository as VideosRepository };
