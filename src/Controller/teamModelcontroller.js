
import Match from "../Model/teamModel.js";
import User from "../Model/userModel.js";

export async function createMatch(req, res) {

  const { team1Name, team2Name, team1Players, team2Players, team1Score, team2Score, matchDate, createdBy } = req.body;
  console.log(req.body);
  try {
    const check = await Match.findOne({ matchDate });
    if (check) {
      return res.status(400).send("Match already exists for this date");
    }

    const option = new Match({
      team1Name,
      team2Name,
      team1Players,
      team2Players,
      team1Score,
      team2Score,
      matchDate,
      createdBy: createdBy || null
    });
    console.log(option);
    
    await option.save();
    return res.status(201).json(option);

  }
  catch (error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }

}

export async function GetMatch(req, res) {

  try {
    const data = await Match.find().populate('createdBy', 'name email');
    if (data.length == 0) {
      return res.status(404).send("NOT FOUND");
    }
    return res.status(200).json(data);
  }
  catch(error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

export async function getUserMatches(req, res) {

  try {
    const { userId } = req.params;
    
    if (!userId) {
      return res.status(400).send("User ID is required");
    }

    const data = await Match.find({ createdBy: userId }).populate('createdBy', 'name email');
    console.log({data});
    

    return res.status(200).json(data || []);
  }
  catch(error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

export async function updateMatch(req, res) {

  try {
    const { matchId } = req.params;
    const { team1Name, team2Name, team1Players, team2Players, team1Score, team2Score, matchDate } = req.body;

    if (!matchId) {
      return res.status(400).send("Match ID is required");
    }

    const match = await Match.findByIdAndUpdate(
      matchId,
      {
        team1Name,
        team2Name,
        team1Players,
        team2Players,
        team1Score,
        team2Score,
        matchDate
      },
      { new: true }
    );

    if (!match) {
      return res.status(404).send("Match not found");
    }

    return res.status(200).json(match);
  }
  catch(error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}

export async function deleteMatch(req, res) {

  try {
    const { matchId } = req.params;

    if (!matchId) {
      return res.status(400).send("Match ID is required");
    }

    const match = await Match.findByIdAndDelete(matchId);

    if (!match) {
      return res.status(404).send("Match not found");
    }

    return res.status(200).json({ message: "Match deleted successfully" });
  }
  catch(error) {
    console.log(error);
    return res.status(500).send("SERVER ERROR");
  }
}
