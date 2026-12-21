addLayer("a", {
    name: "ants", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "A", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
		unallocated: new Decimal(1),
		collecters: new Decimal(0),
		processers: new Decimal(0),
		hungerdrain: new Decimal(0),
		leafbitgain: new Decimal(0),
		foodgain: new Decimal(0),
		leaftime: new Decimal(10),
		converttime: new Decimal(60),
		rleaftime: new Decimal(10),
		rconvtime: new Decimal(60),
		convertedleafbits: new Decimal(0),
		leafbits: new Decimal(0),
		food: new Decimal(0),
		totants: new Decimal(1),
		reqfood: new Decimal(0),
		hatchtime: new Decimal(30),
		rhatch: new Decimal(30),
		egg: new Decimal(0),
		antgain: new Decimal(0),
		foodbits: new Decimal(0),
    }},
	tooltip(){
		return "The Ant Colony"
	},
    color: "#4997EB",
    requires: new Decimal("10"), // Can be a function that takes requirement increases into account
    resource: "ants", // Name of prestige currency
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
	hungerSlowdown(){
		return (new Decimal(2).times(player.hunger.min(0.5).max(0.1))).div(new Decimal(2).sub(player.hunger.min(0.1).times(10)))
	},
    row: 0, // Row the layer is in on the tree (0 is the first row)
    layerShown(){return true},
	tabFormat: {
		"Worker Professions": {
			content: [
				["display-text", "Here is the worker professions. Check the story if do not know what the two professions do!"],
				"blank",
				["display-text", function(){ return "You have " + format(player.a.unallocated) + "/" + format(player.a.totants) + " unallocated worker ants<br>Worker ant's hunger decreases by " + format(player.a.hungerdrain) + "% every second."}],
				"blank",
				["display-text", function(){ return "You have " + format(player.a.collecters) + " leaf collecter ants.<br>They are producing " + format(player.a.leafbitgain) + " leaf bits every " + format(player.a.leaftime) + " seconds."}],
				["clickables", ["1"]],
				"blank",
				["display-text", function(){ return "You have " + format(player.a.processers) + " food processor ants.<br>They are converting " + format(player.a.convertedleafbits) + " leaf bits to " + format(player.a.foodgain) + " food every " + format(player.a.converttime) + " seconds."}],
				["clickables", ["2"]],
				"blank",
				["clickables", ["10"]],
				"blank",
			    ["display-text", function(){ return 'You have <span style=\"color: rgb(171, 247, 139); text-shadow: rgb(171, 247, 139) 0px 0px 10px;"><h3>' + format(player.a.leafbits) + '</h3></span> leaf bits<br>You have <span style=\"color: rgb(255, 202, 117); text-shadow: rgb(255, 202, 117)"><h3>' + format(player.a.food) + '</h3></span> food'}],
				["display-text", function(){ if(hasUpgrade('a', 15)) return 'You have <span style=\"color: rgb(207, 148, 97); text-shadow: rgb(207, 148, 97) 0px 0px 10px;"><h3>' + format(player.a.foodbits) + '</h3></span> food bits' }],
				"blank",
				["display-text", function(){ return "Leaf Collecters collect in " + format(player.a.rleaftime) + " seconds<br>Food Processers process in " + format(player.a.rconvtime) + " seconds"}],
			],
		},
		"Upgrades": {
			content: [
				["display-text", "Welcome to the Upgrades tab! In here, you can view your current resources and buy upgrades."],
				"blank",
				["display-text", function(){ return 'You have <span style=\"color: rgb(171, 247, 139); text-shadow: rgb(171, 247, 139) 0px 0px 10px;"><h3>' + format(player.a.leafbits) + '</h3></span> leaf bits<br>You have <span style=\"color: rgb(255, 202, 117); text-shadow: rgb(255, 202, 117)"><h3>' + format(player.a.food) + '</h3></span> food'}],
				["display-text", function(){ if(hasUpgrade('a', 15)) return 'You have <span style=\"color: rgb(207, 148, 97); text-shadow: rgb(207, 148, 97) 0px 0px 10px;"><h3>' + format(player.a.foodbits) + '</h3></span> food bits' }],
				"blank",
				["display-text", function(){ return "Leaf Collecters collect in " + format(player.a.rleaftime) + " seconds<br>Food Processers process in " + format(player.a.rconvtime) + " seconds"}],
				"upgrades",
			],
		},
		"Hatchery": {
			unlocked(){ return hasUpgrade('a', 11) },
			content: [
				["display-text", "Welcome to the Hatchery! A new story has been unlocked."],
				"blank",
				["display-text", function(){ return "You gain " + format(player.a.antgain) + " ants when an egg hatches.<br>Eggs hatch every " + format(player.a.hatchtime) + " seconds.<br>Remaining Time: " + format(player.a.rhatch) + " seconds."}],
				"blank",
				["clickables", ["20"]],
			],
		},
	},
	update(diff) {
		let drain = new Decimal(0.1)
		let totAllo = new Decimal(0)
		let leafTime = new Decimal(10)
		let hatchTime = new Decimal(30)
		let processTime = new Decimal(60)
		let covLeafRatio = new Decimal(5)
		let covLeafBits = new Decimal(0)
		let timeSpeed = new Decimal(1)
		let leafBitGain = new Decimal(1)
		let foodGain = new Decimal(1)
		let reqFood = new Decimal(1)
		let antGain = new Decimal(1)
		let realSpeed = new Decimal(1)

        if (hasUpgrade('a', 12)) leafTime = leafTime.sub(1)
		if (hasUpgrade('a', 13)) hatchTime = hatchTime.sub(5)
		if (hasUpgrade('a', 14)) processTime = processTime.sub(7)
		if (hasUpgrade('a', 21)) leafTime = leafTime.sub(1)
		if (hasUpgrade('a', 22)) leafBitGain = leafBitGain.times(2)
		if (hasUpgrade('a', 23)) hatchTime = hatchTime.sub(5)
		if (hasUpgrade('a', 24)) processTime = processTime.sub(8)
		if (hasUpgrade('a', 25)) antGain = antGain.times(2)
		
		leafBitGain = leafBitGain.times(player.a.collecters)
		player.a.antgain = antGain
		player.points = player.a.totants
		foodGain = player.a.processers
		player.a.leaftime = leafTime
		player.a.hatchtime = hatchTime 
		player.a.converttime = processTime
        player.a.leafbitgain = leafBitGain
		player.a.foodgain = foodGain
		player.a.unallocated = player.a.totants
		reqFood = player.a.totants
		player.a.reqfood = reqFood
		covLeafBits = player.a.processers.times(covLeafRatio)
		player.a.convertedleafbits = covLeafBits
        totAllo = player.a.collecters.add(player.a.processers)
		player.a.unallocated = player.a.unallocated.sub(totAllo)
		player.a.hungerdrain = drain
		timeSpeed = timeSpeed.times(tmp.a.hungerSlowdown)
	    timeSpeed = timeSpeed.times(diff)
		realSpeed = realSpeed.times(diff)
		drain = drain.div(100)
		drain = drain.times(diff)
		if (player.a.unallocated.lt(0)) {
			alert("You nasty cheater! Having negative unallocated ants! As a penalty, hunger is decreased by 10%!")
			player.hunger = player.hunger.sub(0.1)
			player.a.collecters = new Decimal(0)
		    player.a.processers = new Decimal(0)
		}
		if (player.hunger.gt(0)) {
			player.hunger = player.hunger.sub(drain)
		}
		if (player.hunger.lt(0)) {
			player.hunger = new Decimal(0)
	    }
		player.a.rleaftime = player.a.rleaftime.sub(timeSpeed)
		player.a.rconvtime = player.a.rconvtime.sub(timeSpeed)
		if (player.a.egg.gt(0)) {
			player.a.rhatch = player.a.rhatch.sub(realSpeed)
		}

		if (player.a.rleaftime.lte(0)) {
			player.a.rleaftime = leafTime
			player.a.leafbits = player.a.leafbits.add(player.a.leafbitgain)
	    }
		if (player.a.rconvtime.lte(0)) {
			player.a.rconvtime = processTime
			if (player.a.leafbits.gte(player.a.convertedleafbits) && player.a.processers.gt(0)) {
				player.a.food = player.a.food.add(player.a.foodgain)
				player.a.leafbits = player.a.leafbits.sub(player.a.convertedleafbits)
			}
		}
		if (player.a.rhatch.lte(0)) {
			player.a.rhatch = hatchTime
			player.a.totants = player.a.totants.add(player.a.antgain)
			player.a.egg = new Decimal(0)
		}
	},
	clickables: {
		11: {
			display(){ return "-1 Leaf Collecters" },
		    canClick(){ return player.a.collecters.gt(0) },
			onClick(){
				player.a.collecters = player.a.collecters.sub(1)
			},
		},
		12: {
			display(){ return "Reset Leaf Collecters" },
		    canClick(){ return true },
			onClick(){
				player.a.collecters = new Decimal(0)
			},
		},
		13: {
			display(){ return "+1 Leaf Collecters" },
		    canClick(){ return player.a.unallocated.gt(0) },
			onClick(){
				player.a.collecters = player.a.collecters.add(1)
			},
		},
		21: {
			display(){ return "-1 Food Processers" },
		    canClick(){ return player.a.processers.gt(0) },
			onClick(){
				player.a.processers = player.a.processers.sub(1)
			},
		},
		22: {
			display(){ return "Reset Food Processers" },
		    canClick(){ return true },
			onClick(){
				player.a.processers = new Decimal(0)
			},
		},
		23: {
			display(){ return "+1 Food Processers" },
		    canClick(){ return player.a.unallocated.gt(0) },
			onClick(){
				player.a.processers = player.a.processers.add(1)
			},
		},
		101: {
			display(){ return "Feed Ants. Requires " + format(player.a.reqfood) + " Food." },
		    canClick(){ return player.a.food.gte(player.a.reqfood) },
			onClick(){
				player.hunger = new Decimal(1)
				player.a.food = player.a.food.sub(player.a.reqfood)
				if (hasUpgrade('a', 15)) {
					player.a.foodbits = player.a.foodbits.add(player.a.reqfood)
				}
			},
		},
		201: {
			display(){ return "Lay an Egg. Requires 5 leaf bits and 1 food" },
		    canClick(){ return (player.a.egg.lte(0) && (player.a.leafbits.gte(5) && player.a.food.gte(1))) },
			onClick(){
				player.a.egg = new Decimal(1)
				player.a.leafbits = player.a.leafbits.sub(5)
				player.a.food = player.a.food.sub(1)
			},
		},
	},
	upgrades: {
		11: {
			title: "Hatchery",
			description: "Unlock the Hatchery",
			cost: new Decimal(3),
			currencyDisplayName: "Leaf Bits",
			currencyInternalName: "leafbits",
			currencyLayer: "a"
		},
		12: {
			title: "Faster Collecting",
			description: "Collect cooldown -1s.",
			cost: new Decimal(2),
			unlocked(){ return hasUpgrade('a', 11) },
			currencyDisplayName: "Food",
			currencyInternalName: "food",
			currencyLayer: "a"
		},
		13: {
			title: "Faster Hatching",
			description: "Hatching cooldown -5s.",
			cost: new Decimal(25),
			unlocked(){ return hasUpgrade('a', 12) },
			currencyDisplayName: "Leaf Bits",
			currencyInternalName: "leafbits",
			currencyLayer: "a"
		},
		14: {
			title: "Faster Processing",
			description: "Processing cooldown -7s.",
			cost: new Decimal(7),
			unlocked(){ return hasUpgrade('a', 13) },
			currencyDisplayName: "Food",
			currencyInternalName: "food",
			currencyLayer: "a"
		},
		15: {
			title: "Feeding is useful!",
			description: "Unlock Food Bits. Gain them by feeding ants.",
			cost: new Decimal(80),
			unlocked(){ return hasUpgrade('a', 14) },
			currencyDisplayName: "Leaf Bits",
			currencyInternalName: "leafbits",
			currencyLayer: "a"
		},
		21: {
			title: "Even Faster Collecting",
			description: "Collect cooldown -1s.",
			cost: new Decimal(15),
			unlocked(){ return hasUpgrade('a', 15) },
			currencyDisplayName: "Food Bits",
			currencyInternalName: "foodbits",
			currencyLayer: "a"
		},
		22: {
			title: "Collecting in bulk",
			description: "Leaf Collecters now collect 2 leaf bits at a time.",
			cost: new Decimal(30),
			unlocked(){ return hasUpgrade('a', 21) },
			currencyDisplayName: "Food Bits",
			currencyInternalName: "foodbits",
			currencyLayer: "a"
		},
		23: {
			title: "Even Faster Hatching",
			description: "Hatching cooldown -5s.",
			cost: new Decimal(300),
			unlocked(){ return hasUpgrade('a', 22) },
			currencyDisplayName: "Leaf Bits",
			currencyInternalName: "leafbits",
			currencyLayer: "a"
		},
		24: {
			title: "Even Faster Processing",
			description: "Processing cooldown -8s.",
			cost: new Decimal(50),
			unlocked(){ return hasUpgrade('a', 23) },
			currencyDisplayName: "Food",
			currencyInternalName: "food",
			currencyLayer: "a"
		},
		25: {
			title: "Twins",
			description: "Eggs now hatch 2 ants at once.",
			cost: new Decimal(500),
			unlocked(){ return hasUpgrade('a', 24) },
			currencyDisplayName: "Leaf Bits",
			currencyInternalName: "leafbits",
			currencyLayer: "a"
		},
	},
})
