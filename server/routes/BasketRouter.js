const express = require("express")
const router = express.Router()
const basketController = require("../controller/BasketController")
const verifyJWT = require("../middleware/verifyJWT")


router.get("/:userId",basketController.getBasketByUserId)
router.post("/",verifyJWT,basketController.addGameTobasket)
router.delete("/:id",basketController.deleteBasket)
router.put("/",verifyJWT,basketController.removeGameFromBasket)
router.put("/delGame",verifyJWT,basketController.removeCompleteGame)

module.exports = router