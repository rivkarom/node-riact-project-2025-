const Game = require("../models/Game")
const Basket = require("../models/Basket")



const addGame = async (req, res) => {
  const { code, name, quantity, price, image } = req.body
  if (!code || !name || !quantity || !price || !image)
    return res.status(404).send("enter all required fields!")
  //     if (!game) {
  // return res.status(400).json({ message: 'Game not found' })
  //}
  const duplicate = await Game.findOne({ code: code }).lean()
  if (duplicate)                                                   //הוספתי
    return res.status(409).send("this code is already exsist!")
  const game = await Game.create({ code, name, quantity, price, image })
  res.json({ "message": `game ${name} with code ${code} created successfuly!!` })
}

const getGames = async (req, res) => {
  const games = await Game.find().lean()
  if (!games)
    return res.send("There are no games!")
  res.json(games)
}

const getGameById = async (req, res) => {
  const { id } = req.params
  const game = await Game.findById(id).lean()
  if (!game)
    return res.json({message:"There is no game with that code!"})
  res.json(game)
}

const deleteGame = async (req, res) => {
  const { id } = req.params
  const curGame = await Game.findById(id)
  if (!curGame)
    return res.status(400).json({ "message": "There is no game with that code!" })
  const deletedGame = await curGame.deleteOne()
  res.json({ "message": `game ${curGame.name} deleted!!` })
}

const reduceAmountOfGame = async (req, res) => {
  const { id, amountTooked } = req.body
  const game = await Game.findById(id)
  if (!game)
    return res.status(400).send("There is no game with that code!")
  game.quantity = game.quantity - amountTooked
  await game.save()
  res.json(game)
}

const updateGame = async (req, res) => {
  const { code, name, quantity, price,image } = req.body;
  const {id} = req.params
  const game = await Game.findById(id);
  if (!game)
    return res.status(400).json({ message: "There is no game with that id!" })
  game.code = code || game.code;
  game.name = name || game.name;
  game.quantity = quantity || game.quantity;
  game.price = price || game.price;
  game.image = image || game.image
  const updateGame = await game.save();
  //res.json(updateGame);
  res.send(`game ${updateGame.name} updated successfully!`)
}


module.exports = { addGame, getGames, getGameById, deleteGame, reduceAmountOfGame,updateGame }