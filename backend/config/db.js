
import mongoose from "mongoose"
const connectdb=()=>{mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("💻 Mondodb Connected"))
  .catch((err) => console.error(err));
}
export default connectdb;