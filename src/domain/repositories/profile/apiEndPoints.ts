const BASE_URL = `api/profiles`;

export const createProfileEndPoint = () => {
  return BASE_URL;
}

export const getProfilesEndPoint = () => {
  return BASE_URL;
};

export const getMyProfileEndPoint = () => {
  const endPoint = `${BASE_URL}/me`;
  return endPoint;
};

