const config = require("../config/auth.config");
const db = require("../models");
const Transaction = db.transactioin;
const User = db.user;

exports.addTransaction = async (req, res) => {
  try {
    if (!db.mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).send({ message: "User was not found" });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).send({ message: "User was not found" });
    }

    const transaction = await new Transaction({
      amount: req.body.amount,
      date: req.body.date,
      discription: req.body.discription,
      catagory: req.body.catagory,
      type: req.body.type,
    }).save();

    user.transactions.push(transaction._id);
    await user.save();
    await user.populate("transactions", "-__v");

    res.status(200).send({
      id: user._id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      balance: user.balance,
      budget: user.budget,
      transactions: user.transactions,
    });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
