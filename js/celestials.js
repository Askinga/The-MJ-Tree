addLayer("cele", {
    name: "Celestials", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "C", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#54a8cc",
    requires: new Decimal("0"), // Can be a function that takes requirement increases into account
    resource: "what are you looking at?", // Name of prestige currency
    baseResource: "timeless.", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 7, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return (hasUpgrade('tm', 241) && !inChallenge('universes', 11)) },
	branches: ["tm"],
	tooltip(){
		return "Celestials"
	},
	infoboxes: {
        "celestial1": {
            title: "Rutancino, Celestial of Runes",
            body() { return "Hi there player. You have shown some promises with your True Meta bending. We are Rune Tree's Celestials and we want you to join us. My name is Rutancino, Celestial of Runes. Prove your worth." },
        },
	},
	tabFormat: {
		"Rutancino": {
			content: [
				"blank",
				["infobox", "celestial1"],
				"blank",
				["bar", "poured"],
				"blank",
				["clickable", ["1"]],
				"blank",
				"milestones",
			],
		},
	},
})
