controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
scene.setBackgroundColor(1)
game.setGameOverEffect(false, effects.dissolve)
game.setGameOverEffect(true, effects.smiles)
let mySprite = sprites.create(img`
    . . . . . f f f f . . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . . . f f . . . . . . . . 
    . . . . f f f f f f . . . . . . 
    . . . f . . f f . . f . . . . . 
    . . f . . . f f . . . f . . . . 
    . f . . . . f f . . . . f . . . 
    . . . . . . f f . . . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . f f . . f f . . . . . . 
    . . . f f . . . . f f . . . . . 
    . . f f . . . . . . f f . . . . 
    . f f . . . . . . . . f f . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
let coin = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . f 5 5 5 5 f . . . . . . 
    . . . f 5 5 4 4 5 5 f . . . . . 
    . . . f 5 4 5 5 4 5 f . . . . . 
    . . . f 5 4 5 5 4 5 f . . . . . 
    . . . f 5 4 5 5 4 5 f . . . . . 
    . . . f 5 4 5 5 4 5 f . . . . . 
    . . . f 5 4 5 5 4 5 f . . . . . 
    . . . f 5 5 4 4 5 5 f . . . . . 
    . . . . f 5 5 5 5 f . . . . . . 
    . . . . . f f f f . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Food)
controller.moveSprite(mySprite)
mySprite.setPosition(124, 64)
let gomba = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . e e e e . . . . . . 
    . . . . . e e e e e e . . . . . 
    . . . . e e e e e e e e . . . . 
    . . . e e e 1 f e 1 f e e . . . 
    . . . e e e 1 f e 1 f e e . . . 
    . . . e e e 1 f e 1 f e e . . . 
    . . . . . e e e e e e . . . . . 
    . . . . . e e e e e e . . . . . 
    . . . f f f e e e e f f f . . . 
    . . f f f f . . . . f f f f . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
gomba.follow(mySprite, 10)
