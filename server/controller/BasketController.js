const Basket = require("../models/Basket")
const Game = require("../models/Game")

const getBasketByUserId = async (req, res) => {
  const { userId } = req.params
  if (!userId)
    return res.status(404).send("userId is a required field!")

  const basket = await Basket.findOne({ userId: userId }).populate("games.gameId").lean()
  res.json(basket || null)
}


const deleteBasket = async (req, res) => {
  const { id } = req.params
  if (!id)
    return res.status(404).send("empty required field!")
  const curBasket = await Basket.findById(id)
  if (!curBasket)
    return res.status(400).send("basket not found!")
  const deleted = await curBasket.deleteOne()
  res.json(`basket with id ${id} deleted!!!`)
}

const addGameTobasket = async (req, res) => {
  const { gameId, quantity } = req.body
  if (!gameId)
    return res.status(404).send("gameId is a required field!")
  const game = await Game.findById(gameId)
  if (!game)
    return res.status(404).json({ message: 'game not found' })
  let basket = await Basket.findOne({ userId: req.user.id })
  if (basket) {
    let gExsistInBasket = false
    basket.games.map(g => {
      if (g.gameId == gameId) {
        gExsistInBasket = true
        g.quantity = g.quantity + quantity || 1
      }
    })
    if (!gExsistInBasket)
      basket.games.push({ gameId: gameId, quantity: quantity || 1 })
    basket.quantity = basket.quantity + quantity || 1
    basket.finalPrice = basket.finalPrice + game.price
  }
  else {
    basket = new Basket({
      userId: req.user.id,
      games: [{ gameId: gameId, quantity: quantity || 1 }],
      quantity: 1,
      finalPrice: game.price
    })
  }
  const updatedbasket = await basket.save()

  if (updatedbasket) {
    return res.status(201).json(updatedbasket)
  }
  else {
    return res.status(400).json({ message: 'Game was not added!' })
  }
}

const removeGameFromBasket = async (req, res) => {
  const { gameId, quantity } = req.body;
  if (!gameId)
    return res.status(404).send("gameId is a required field!")
  const game = await Game.findById(gameId)
  if (!game)
    return res.status(404).json({ message: 'game not found' })
  const basket = await Basket.findOne({ userId: req.user.id })
  if (!basket)
    return res.status(401).send("There is no basket to remove from!")
  basket.games.map(g => {
    if (g.gameId == gameId) {
      if (g.quantity > 1) {
        g.quantity = g.quantity - quantity || 1
        basket.quantity = basket.quantity - quantity || 1
        basket.finalPrice = basket.finalPrice - game.price
      }
    }
  })
  
  const updatedbasket = await basket.save()

  if (updatedbasket) {
    return res.status(201).json(updatedbasket)
  }
  else {
    return res.status(400).json({ message: 'Game was not reduced!' })
  }
}

const removeCompleteGame = async (req, res) => {
  const { gameId } = req.body;

  if (!gameId)
    return res.status(404).send("gameId is a required field!")
  const game = await Game.findById(gameId)
  if (!game)
    return res.status(404).json({ message: 'game not found' })
  let reduceQuantity = 0
  let reducePrice = 0
  const basket = await Basket.findOne({ userId: req.user.id }).populate("games.gameId")
  if (!basket)
    return res.status(401).send("There is no basket to remove from!")
  if (basket.games.length != 1) {
    basket.games = basket.games.filter((g) => {
      if (g.gameId._id.toString() != gameId) {
        return g
      }
      else {
        reduceQuantity = g.quantity
        reducePrice = g.gameId.price * reduceQuantity
      }
    })
    basket.quantity = basket.quantity - reduceQuantity
    basket.finalPrice = basket.finalPrice - reducePrice
  }
  else{
    basket.games = []
    basket.quantity = 0
    basket.finalPrice = 0
  }

  const updatedbasket = await basket.save()

  if (updatedbasket) {
    return res.status(201).json("Game deleted successfully!")
  }
  else {
    return res.status(400).json({ message: 'Game was not deleted!' })
  }

}

module.exports = {  getBasketByUserId, deleteBasket, addGameTobasket, removeGameFromBasket, removeCompleteGame }