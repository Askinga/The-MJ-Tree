addLayer("S", {
    name: "Story", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "S", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#000AC4",
    requires: new Decimal("10"), // Can be a function that takes requirement increases into account
    resource: "hacking?", // Name of prestige currency
    baseResource: "what?", // Name of resource prestige is based on
    baseAmount() {return player.hunger}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: "side", // Row the layer is in on the tree (0 is the first row)
    layerShown(){return true},
    tooltip(){
      return "The Story"
    },
    tabFormat: {
      "Main Story": {
        content: [
          ["display-text", "Welcome to the Story layer. New stories unlock when you progress further."],
          "blank",
		  ["infobox", "story1"],
		  "blank",
		  ["infobox", "story2"],
        ],
      },
    },
	infoboxes: {
        story1: {
            title: "The Premise",
            body() { return "You start as a lonley queen ant in her colony. Then you unexpectedly gave birth to a worker ant. You eventually find out a tab to allocate that worker ant. Leaf Collectors collect leaf bits from leaves outside the colony. Food Processors turn those leaf bits into food to feed your ants. What will you allocate it to? You choose." },
        },
		story2: {
			title: "The Hatchery",
			body() { return "You came across a new room in your colony. It looks like a hatchery room. In here, you can give birth to new ants! However, it costs 5 leaf bits and 1 food to lay an egg. And the feeding requirement for ants increases, overall making it harder to maintain a good hunger. What will you do now?" },
			unlocked(){ return hasUpgrade("a", 11) },
		},
    }, 
})
