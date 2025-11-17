const express = require("express")
const router = express.Router()
const gameController = require("../controller/GameController")

router.post("/",gameController.addGame)
router.get("/",gameController.getGames)
router.get("/:id",gameController.getGameById)
router.put("/",gameController.reduceAmountOfGame)
router.delete("/:id",gameController.deleteGame)
router.put("/",gameController.reduceAmountOfGame)
router.put("/:id",gameController.updateGame)

module.exports = router