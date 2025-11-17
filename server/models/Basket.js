const mongoose = require("mongoose")

const basketScheme = new mongoose.Schema({
  
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  games: [
    {
      gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game' },
      quantity: { type: Number, default: 0 }
    }
  ],
  quantity: {
    type:Number,
    default:0
},
finalPrice: {
  type:Number,
  default:0
},
},{
    timestamps: true
})


module.exports = mongoose.model("Basket", basketScheme)