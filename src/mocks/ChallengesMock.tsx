export interface IChallenge {
  id: number;
  hashTag: string;
  challengeName: string;
  totalChallenge: number;
  completedChallenge: number;
  votes: number;
  comments: number;
  playCount: number;
  postedDay: string;
}

export const ChallengesMock: Array<IChallenge> = [
  {
    id: 1,
    hashTag: "#Crossfit",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 2,
    hashTag: "#Dancing",
    challengeName: "Brooklyn Shuffle",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 3,
    hashTag: "#Crossfit",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 4,
    hashTag: "#Crossfit",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 5,
    hashTag: "#Crossfit",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
];
