import { ApiClient } from "@network/client";
import { getMyProfileEndPoint, createProfileEndPoint } from "./apiEndPoints";

class ProfileRepository implements IProfileRepository {

  public createProfile = async (profile: ICreateProfile) => {

      const payload = {
        userId: "girish002",
        name: "Manasa Mishra2",
        dateOfBirth: "198-11-07",
        location: {
            latitude: "11N",
            longitude: "11S"
        },
        photoUrl: "manas002",
        email: "manas002@email.com",
        userName: "girish004"
    };


    const response = await ApiClient.post(createProfileEndPoint(), payload);
    console.log("createProfile response", response);
  }

  public getProfiles = async () => {
    
  };

  public getMyProfile = async () => {
    const response = await ApiClient.get(getMyProfileEndPoint());
    console.log("getMyProfile response", response);
  };
  
}

const profileRepository = new ProfileRepository();

export { profileRepository as ProfileRepository };
