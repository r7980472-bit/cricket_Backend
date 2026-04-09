
import mongoose,{trusted} from "mongoose";
const {Schema} = mongoose

const MatchSchema = new Schema({
 
  team1Name:String,
  team2Name:String,
  team1Players:Number,
  team2Players:Number,
  team1Score:Number,
  team2Score:Number,
  matchDate:String,
  createdBy:{
    type: Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }

},{timestamps:true});

const Match = mongoose.model("Match",MatchSchema)
export default Match