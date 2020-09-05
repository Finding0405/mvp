import { ApiClient } from "@network/client";
import { getChallengesEndPoint } from "./apiEndPoints";

class ChallengeRepository implements IChallengesRepository {

  public getChallenges = async () => {
    const response = await ApiClient.get(getChallengesEndPoint());
  };

  public createChallenge = async () => {

  };
}

const challengeRepository = new ChallengeRepository();

export { challengeRepository as ChallengeRepository };
