const { default: mongoose } = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://graushan7585_db_user:9Ijyp1UimvTomG9c@backend-cluster.otxkzmh.mongodb.net/",
    );
    console.log("mongodb connected");
  } catch (error) {
    console.log("error while is not connecting", error);
  }
};

module.exports=connectDb
