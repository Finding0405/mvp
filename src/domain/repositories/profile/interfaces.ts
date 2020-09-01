interface IProfileRepository {
  getProfiles();
  getMyProfile();
  createProfile(profile: ICreateProfile);
}



interface ICreateProfile {
  "userId": "girish002",
  "name": "Manasa Mishra2",
  "dateOfBirth": "198-11-07",
  "location": {
      "latitude": "11N",
      "longitude": "11S"
  },
  "photoUrl": "manas002",
  "email": "manas002@email.com",
  "userName": "girish002"
}