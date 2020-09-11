/**
 * @author Pooja Soni
 */
export interface IChallenge {
  id: number;
  imageUri: string;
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
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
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
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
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
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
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
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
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
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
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

export const loadMoreList: Array<IChallenge> = [
  {
    id: 6,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit6",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 7,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Dancing7",
    challengeName: "Brooklyn Shuffle",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 8,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit8",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 9,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit9",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 10,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit10",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
];
