addLayer("tm", {
    name: "True Meta", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "TM", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
		tmpoints: new Decimal(0),
		lpow: new Decimal(0),
		tmPow: new Decimal(0),
		tmPowGain: new Decimal(0),
		total: new Decimal(0),
		tExpo: new Decimal(0),
		tExpoGain: new Decimal(0),
		autoTM: new Decimal(0),
		Ts: new Decimal(0),
		TsGain: new Decimal(0),
		STMP: new Decimal(0),
		tmpointGain: new Decimal(0),
		MTMP: new Decimal(0),
		STMPGain: new Decimal(1),
		Tsi: new Decimal(0),
		TsiG: new Decimal(0),
		Tsinf: new Decimal(0),
		Tse: new Decimal(0),
		TseG: new Decimal(0),
		pot1req: new Decimal(10),
		pot1time: new Decimal(0),
		pot1tm: new Decimal("e13"),
		pot1ts: new Decimal("e750"),
		pot1lv: new Decimal(0),
		pot2req: new Decimal("e9"),
		pot2time: new Decimal(0),
		pot2tm: new Decimal("e40"),
		pot2ts: new Decimal("e7000"),
		pot2lv: new Decimal(0),
		brewspeed: new Decimal(0),
		Tspp: new Decimal(0),
    }},
	onPrestige(){
	    player.tm.tmpoints = player.tm.tmpoints.add(player.tm.tmpointGain)
		if (hasUpgrade('tm', 91)) {
			if (new Decimal(Math.random()).lte(tmp.tm.STMPch)) {
				player.tm.STMP = player.tm.STMP.add(player.tm.STMPGain)
				if ((new Decimal(Math.random()).lte(tmp.tm.MTMPch)) && hasUpgrade('tm', 141)) {
					player.tm.MTMP = player.tm.MTMP.add(1)
				}
			}
		}
	},
	passiveGeneration(){
		let p = new Decimal(0)
		if (hasUpgrade('tm', 111)) p = new Decimal(0.001)
		if (hasUpgrade('tm', 113)) p = new Decimal(0.0025)
		if (hasUpgrade('tm', 123)) p = new Decimal(0.004)
		if (hasUpgrade('tm', 151)) p = new Decimal(0.01)
		if (hasUpgrade('tm', 204)) p = new Decimal(1)
		return p
	},
	autoPrestige(){ return player.tm.autoTM.eq(1) },
    color: "#ffffff",
    requires: new Decimal("eee100"), // Can be a function that takes requirement increases into account
    resource: "True Meta Runes", // Name of prestige currency
    baseResource: "points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let mult = new Decimal(1)
		mult = mult.times(tmp.tm.tmPow)
		mult = mult.times(tmp.tm.STMP)
		mult = mult.times(buyableEffect('tm', 13))
		mult = mult.times(tmp.tm.pot1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
	tmPow() {
		return player.tm.tmPow.add(1).log10().add(1).pow(0.6)
	},
	tmPowBoost(){
		return new Decimal(tmp.tm.tmPowBase).pow(player.tm.total)
	},
	tmPowBase(){
		let add = new Decimal(0)
		if (hasUpgrade('tm', 52)) add = add.add(0.01)
		add = add.add(tmp.tm.Ts)
		return new Decimal(1.1).add(add)
	},
	tExpo() {
		return player.tm.tExpo.add(1).log10().pow(0.5).div(50).add(1)
	},
	tExpoBase(){
		let expo = new Decimal(1)
		if (hasUpgrade('tm', 62)) expo = expo.add(0.25)
		if (hasUpgrade('tm', 82)) expo = expo.add(upgradeEffect('tm', 82))
		return player.tm.tmPow.add(1).log10().add(1).pow(expo)
	},
	Ts(){
		return player.tm.Ts.add(1).log10().pow(0.2).div(100)
	},
	Tsi(){
		let pow = new Decimal(1)
		pow = pow.add(buyableEffect('tm', 23))
		return player.tm.Tsi.add(1).log10().pow(0.5).pow(pow).add(1)
	},
	Tse(){
		let pow = new Decimal(1.5)
		return player.tm.Tse.add(10).log10().log10().div(25).add(1).pow(pow)
	},
	TsBase(){
		let pow = new Decimal(1)
		pow = pow.add(buyableEffect('tm', 12))
		return player.tm.tmPow.add(1).log10().pow(0.6).pow(pow).div(1000000)
	},
	TsiBase(){
		let pow = new Decimal(1)
		pow = pow.add(buyableEffect('tm', 22))
		if (hasUpgrade('tm', 172)) pow = pow.add(0.5)
		return player.tm.Ts.add(1).log10().pow(0.9).pow(pow).div(100)
	},
	TseBase(){
		let pow = new Decimal(1)
		pow = pow.add(buyableEffect('tm', 32))
		return player.tm.Tsi.add(1).log10().pow(0.8).pow(pow).div(300)
	},
	Tsb1Base(){
		return player.tm.Ts.add(1).log10().pow(0.65).add(1)
	},
	Tsb2Base(){
		return player.tm.Ts.div("e8").add(1).log10().pow(0.087).div(3)
	},
	Tsb3Base(){
		return player.tm.Ts.div("e20").add(1).log10().pow(0.012).div(10).add(1)
	},
	Tsb4Base(){
		return player.tm.Tsi.add(1).log10().pow(0.55).add(1)
	},
	Tsb5Base(){
		return player.tm.Tsi.div("e15").add(1).log10().pow(0.08).div(3.1)
	},
	Tsb6Base(){
		return player.tm.Tsi.div("e40").add(1).log10().pow(0.07).div(6)
	},
	Tsb7Base(){
		return player.tm.Tse.add(1).log10().pow(0.5).add(1)
	},
	Tsb8Base(){
		return player.tm.Tse.div("e10").add(1).log10().pow(0.075).div(3.2)
	},
	STMP() {
		return player.tm.STMP.div(100).add(1)
	},
	STMPch(){
		let chance = new Decimal(0.04)
		if (hasUpgrade('tm', 101)) chance = chance.add(0.01)
		if (hasUpgrade('tm', 102)) chance = chance.add(upgradeEffect('tm', 102).div(100))
		if (hasUpgrade('tm', 122)) chance = chance.add(0.015)
		if (hasUpgrade('tm', 123)) chance = chance.add(0.02)
		return chance
	},
	MTMP() {
		return player.tm.MTMP.div(100).add(1)
	},
	MTMPch(){
		let chance = new Decimal(0.08)
		return chance
	},
	tm18(){
		return player.tm.Tsi.add(1).log10().pow(1.2)
	},
	tm18Base(){
		let base = new Decimal(2)
		if (hasUpgrade('tm', 164)) base = base.add(0.1)
		if (hasUpgrade('tm', 191)) base = base.add(upgradeEffect('tm', 191))
		if (hasUpgrade('tm', 196)) base = base.add(upgradeEffect('tm', 196))
		return base
	},
	sup9Base(){
		let base = new Decimal(3)
		if (hasUpgrade('tm', 221)) base = base.add(1)
		return base
	},
	Tsinf(){
		return player.tm.Ts.add(1).log(2).div(1024).floor()
	},
	Tsinfeff(){
		let base = new Decimal(10)
		if (hasUpgrade('tm', 193)) base = base.add(5)
		return new Decimal(base).pow(player.tm.Tsinf)
	},
	pot1(){
		return new Decimal(1.1).pow(player.tm.pot1lv)
	},
	pot2(){
		return new Decimal(1).add(player.tm.pot2lv.div(100))
	},
	prestigeGain(){
		let mult = new Decimal(1)
		return new Decimal(3).pow(player.tm.Ts.add(1).div("2^102400").log("e10000")).times(mult)
	},
    row: 7, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "T", description: "Shift+T: Reset for True Meta Runes (Uni. 1)", onPress(){if (canReset(this.layer) && !(inChallenge('universes', 11))) doReset(this.layer)}},
    ],
    layerShown(){return (hasUpgrade('dr', 25) || player.tm.unlocked)},
   	branches: ["limit"],
    effect(){
	  let expo = tmp.tm.tExpo
      return (new Decimal(10).pow(player.tm.points)).pow(expo)
    },
    effectDescription(){
      return "which is boosting ALL Universe 1 currencies by x"+format(layers.tm.effect())
    },
	softcapDelay(){
		let delay = new Decimal(1)
		return new Decimal("e30000").times(delay)
	},
	tabFormat: {
		"THE BIG RESET": {
			content: [
				"main-display",
				"prestige-button",
				"resource-display",
				"blank",
				["infobox", "true meta reset"],
			],
		},
		"QoL Tree": {
			content: [
				"main-display",
				"prestige-button",
				["display-text", function(){ return "You have " + format(player.tm.tmpoints) + " True Meta Points to spend (+" + format(player.tm.tmpointGain) + ")" }],
				"blank",
				["display-text", function(){ if (hasUpgrade('tm', 91)) return "You have " + format(player.tm.STMP) + " Super True Meta Points, boosting True Meta Runes and Points by x" + format(tmp.tm.STMP) + " (+" + format(tmp.tm.MTMP) + ")<br>You have a " + format(tmp.tm.STMPch.times(100)) + "% chance of getting a Super True Meta Point on reset."}],
				"blank",
				["display-text", function(){ if (hasUpgrade('tm', 141)) return "You have " + format(player.tm.MTMP) + " Mega True Meta Points, boosting Super True Meta Points by x" + format(tmp.tm.MTMP) + "<br>You have a " + format(tmp.tm.MTMPch.times(100)) + "% chance of getting a Mega True Meta Point every time you get a Super True Meta Point."}],
				"blank",
				"resource-display",
				["clickables", ["1", "2"]],
				"blank",
				"upgrades",
			],
		},
		"True Meta Power": {
			unlocked() { return hasUpgrade('tm', 32) },
			content: [
				"main-display",
				"prestige-button",
				["display-text", function(){ return "You have " + format(player.tm.tmPow) + " True Meta Power (" + format(player.tm.tmPowGain) + "/sec), which is boosting True Meta Runes by x" + format(tmp.tm.tmPow) }],
				"blank",
				"resource-display",
				"blank",
				["display-text", function(){ return "Every True Meta Rune you get boosts True Meta Power by x" + format(tmp.tm.tmPowBase) + "! Currently: x" + format(tmp.tm.tmPowBoost) }],
			],
		},
		"True Exponential": {
			unlocked() { return hasUpgrade('tm', 51) },
			content: [
				"main-display",
				"prestige-button",
				["display-text", function(){ return "You have " + format(player.tm.tExpo) + " True Exponential (" + format(player.tm.tExpoGain) + "/sec), which is boosting True Meta Rune effect by ^" + format(tmp.tm.tExpo) }],
				"blank",
				"resource-display",
				"blank",
				["display-text", function(){ return "True Exponential gain is based on your True Meta Power!" }],
			],
		},
		"Ts": {
			unlocked() { return hasUpgrade('tm', 71) },
			content: [
				"main-display",
				"prestige-button",
				"blank",
				["display-text", function(){ return "You have " + format(player.tm.Tspp) + " Prestiged Ts." }],
				"blank",
				["clickables", ["10"]],
				"blank",
				["display-text", function(){ if (hasUpgrade('tm', 171)) return "You have " + format(player.tm.Tsinf) + " Ts Infinities, which is boosting Tsi by x" + format(tmp.tm.Tsinfeff) + ". Each Ts Infinity requires 2^1024 more Ts than the previous." }],
			    "blank",
				["display-text", function(){ return "You have " + format(player.tm.Ts) + " Ts (" + format(player.tm.TsGain) + "/sec), which is boosting True Meta Power base by +" + format(tmp.tm.Ts) }],
				"blank",
				["display-text", function(){ if (hasUpgrade('tm', 152)) return "You have " + format(player.tm.Tsi) + " Tsi (" + format(player.tm.TsiG) + "/sec), which is boosting TM Upg 11 by ^" + format(tmp.tm.Tsi) }],
				"blank",
				["display-text", function(){ if (hasUpgrade('tm', 205)) return "You have " + format(player.tm.Tse) + " Tse (" + format(player.tm.TseG) + "/sec), which is boosting Tsi gain by ^" + format(tmp.tm.Tse) }],
				"blank",
				"resource-display",
				"buyables",
				"blank",
				["display-text", function(){ return "Ts gain is also based on your True Meta Power.<br>Ts gain is softcapped at " + format(tmp.tm.softcapDelay) + " Ts." }],
			],
		},
		"Potion Brewing": {
			unlocked() { return hasUpgrade('tm', 175) },
			content: [
				"main-display",
				"prestige-button",
				"blank",
				["display-text", function(){ return "Welcome to the True Meta Apothecary. Select a potion to start brewing." }],
				"blank",
				"resource-display",
				"blank",
				["display-text", function(){if(player.tm.pots == "True Meta Boostey") return "<h3>True Meta Boostey</h3>";
										   else if(player.tm.pots == "Ts Powero") return "<h3>Ts Powero</h3>"}],
				"blank",
				["display-image", function(){if(player.tm.pots == "True Meta Boostey") return "https://raw.githubusercontent.com/Askinga/The-MJ-Tree/refs/heads/Prestige-what/assets/pot1.png";
											else if(player.tm.pots == "Ts Powero") return "https://raw.githubusercontent.com/Askinga/The-MJ-Tree/refs/heads/Prestige-what/assets/pot2.png"}],
				"blank",
				["display-text", function(){if(player.tm.pots == "True Meta Boostey") return "Boosts True Meta Runes by x1.1 every time you level up this potion. Currently: x" + format(tmp.tm.pot1);
										   else if(player.tm.pots == "Ts Powero") return "Boosts Ts gain by +^0.01 (compounding) every time you level up this potion. Currently: ^" + format(tmp.tm.pot2)}],
				"blank",
				["display-text", function(){if(player.tm.pots == "True Meta Boostey") return "Requirement: " + format(player.tm.pot1time) + "/" + format(player.tm.pot1req) + " brew time, " + format(player.tm.points) + "/" +  format(player.tm.pot1tm) + " True Meta Runes, " + format(player.tm.Ts) + "/" + format(player.tm.pot1ts) + " Ts.<br>Level " + format(player.tm.pot1lv);
										   else if(player.tm.pots == "Ts Powero") return "Requirement: " + format(player.tm.pot2time) + "/" + format(player.tm.pot2req) + " brew time, " + format(player.tm.points) + "/" + format(player.tm.pot2tm) + " True Meta Runes, " + format(player.tm.Ts) + "/" + format(player.tm.pot2ts) + " Ts.<br>Level " + format(player.tm.pot2lv) }],
				"blank",
				["display-text", function(){ return "Brew Speed: " + format(player.tm.brewspeed) + "/sec<br>Select a potion:" }],
				["drop-down", ["pots",function() {
					let available = []
					available.push("None")
					available.push("True Meta Boostey")
					if(hasUpgrade('tm', 201)) available.push("Ts Powero")
					if(!hasUpgrade("tm",175)) available = []
					return available
				}
				],function(){if(!hasUpgrade("tm",175))return {"display":"none"}}],
			],
		},
	},
	infoboxes: {
        "true meta reset": {
            title: "Welcome to True Meta!",
            body() { return "Congratulations, you officially beat Rune Tree! This layers resets EVERYTHING just like a hard reset, but you will gain a x10 multiplier to EVERY resource! You will also gain a True Meta Point, which you can spend to get QoL upgrades! It's worth it! (You will also keep the Auto Runes because well, the first layer is SO GRINDY!!!!!). You might want something else to play later on..." },
        },
    }, 
	upgrades: {
		11: {
			title: "TM QoL 1",
			description: "Keep Extreme Rune milestones, keep Universal Rune Milestone 2s effect and automate the entire Limit layer. (some can be toggled)",
			cost: new Decimal(1),
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		12: {
			title: "Ultimate TM 2",
			description: "True Meta Boostey's Time and True Meta requirement exp divisor +0.1 and x1000 Tsi.",
			cost: new Decimal("ee22"),
			unlocked(){ return hasUpgrade('tm', 186) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		21: {
			title: "TM QoL 2",
			description: "Keep Supreme Rune milestones",
			cost: new Decimal(1),
			unlocked(){ return hasUpgrade('tm', 11) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		22: {
			title: "TM QoL 3",
			description: "Automate the entire Ice layer.",
			cost: new Decimal(1),
			unlocked(){ return hasUpgrade('tm', 11) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		31: {
			title: "TM QoL 4",
			description: "Automate the entire Water layer and keep Log milestone 1.",
			cost: new Decimal(2),
			unlocked(){ return (hasUpgrade('tm', 21) && hasUpgrade('tm', 22)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		32: {
			title: "TM MixUp 1",
			description: "Start with 10 Limit Resets and unlock True Meta Power.",
			cost: new Decimal(2),
			unlocked(){ return (hasUpgrade('tm', 21) && hasUpgrade('tm', 22)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		41: {
			title: "TM QoL 5",
			description: "Start with 150 Limit Resets.",
			cost: new Decimal(5),
			unlocked(){ return (hasUpgrade('tm', 31) && hasUpgrade('tm', 32)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		42: {
			title: "TM QoL 7",
			description: "Power Rune automation is kept, buy max Strength Runes.",
			cost: new Decimal(5),
			unlocked(){ return (hasUpgrade('tm', 41) && hasUpgrade('tm', 43)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		43: {
			title: "TM QoL 6",
			description: "Automate the rest of the Limit layer.",
			cost: new Decimal(5),
			unlocked(){ return (hasUpgrade('tm', 41)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		51: {
			title: "TM Features 1",
			description: "Unlock True Exponential.",
			cost: new Decimal(30),
			unlocked(){ return (hasUpgrade('tm', 42)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		52: {
			title: "TM Upg 1",
			description: "True Meta Power base +0.01.",
			cost: new Decimal(50),
			unlocked(){ return (hasUpgrade('tm', 51)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		61: {
			title: "TM QoL 8",
			description: "Unlock Auto True Meta Runes.",
			cost: new Decimal(100),
			unlocked(){ return (hasUpgrade('tm', 52)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		62: {
			title: "TM Upg 2",
			description: "True Exponential base +^0.25.",
			cost: new Decimal(200),
			unlocked(){ return (hasUpgrade('tm', 52)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		71: {
			title: "TM Features 2",
			description: "Unlock Ts.",
			cost: new Decimal(300),
			unlocked(){ return (hasUpgrade('tm', 62)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		72: {
			title: "TM Upg 3",
			description: "Ts gain x5.",
			cost: new Decimal(200),
			unlocked(){ return (hasUpgrade('tm', 71)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		73: {
			title: "TM Upg 4",
			description: "Ts gain x3.",
			cost: new Decimal(250),
			unlocked(){ return (hasUpgrade('tm', 72)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		81: {
			title: "TM Unlocks 1",
			description: "Unlock a buyable.",
			cost: new Decimal("e9"),
			unlocked(){ return (hasUpgrade('tm', 73)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		82: {
			title: "TM Upg 5",
			description: "Ts boosts True Exponential base.",
			cost: new Decimal(500),
			unlocked(){ return (hasUpgrade('tm', 81)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ return player.tm.Ts.add(1).log10().pow(0.33).div(15) },
			effectDisplay(){ return "+^"+format(upgradeEffect('tm', 82)) },
		},
		91: {
			title: "TM Features 3",
			description: "Unlock Super True Meta Points.",
			cost: new Decimal(1000),
			unlocked(){ return (hasUpgrade('tm', 82)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		92: {
			title: "TM Upg 26",
			description: "Potion Brew Speed and True Meta Power +^0.01 every Ts Infinity. (Softcap at 20)",
			cost: new Decimal("8"),
			unlocked(){ return (hasUpgrade('tm', 12)) },
			effect(){ 
				let eff = player.tm.Tsinf.div(100).add(1)
				eff = softcap(eff, new Decimal("1.2"), 0.2)
				return eff
			},
			effectDisplay(){ return "^"+format(upgradeEffect('tm', 92)) },
			currencyDisplayName: "Ts Infinities",
			currencyInternalName: "Tsinf",
			currencyLayer: "tm",
		},
		101: {
			title: "TM Upg 6",
			description: "Increase chance of getting a Super True Meta Point by +1%.",
			cost: new Decimal(10),
			unlocked(){ return (hasUpgrade('tm', 81)) },
			currencyDisplayName: "Super True Meta Points",
			currencyInternalName: "STMP",
			currencyLayer: "tm",
		},
		102: {
			title: "TM Upg 7",
			description: "Increase chance of getting a Super True Meta Point based on True Meta Points.",
			cost: new Decimal(20),
			unlocked(){ return (hasUpgrade('tm', 81)) },
			currencyDisplayName: "Super True Meta Points",
			currencyInternalName: "STMP",
			currencyLayer: "tm",
			effect(){ return player.tm.tmpoints.add(1).log10().div(3) },
			effectDisplay(){ return "+"+format(upgradeEffect('tm', 102))+"%" },
		},
		111: {
			title: "TM Upg 8",
			description: "Unlock Passive True Meta Runes (0.1%).",
			cost: new Decimal(30),
			unlocked(){ return (hasUpgrade('tm', 102)) },
			currencyDisplayName: "Super True Meta Points",
			currencyInternalName: "STMP",
			currencyLayer: "tm",
		},
		112: {
			title: "TM Unlocks 2",
			description: "Unlock a buyable.",
			cost: new Decimal("e20"),
			unlocked(){ return (hasUpgrade('tm', 111)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		113: {
			title: "TM Super Upg 1",
			description: "Passive True Meta Runes is now 0.25% and True Exponential boosts Ts.",
			cost: new Decimal(1000),
			unlocked(){ return (hasUpgrade('tm', 112)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ return player.tm.tExpo.add(1).pow(0.08) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 113)) },
		},
		121: {
			title: "TM Upg 9",
			description: "Ts gain x10.",
			cost: new Decimal(750),
			unlocked(){ return (hasUpgrade('tm', 113)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		122: {
			title: "TM Upg 10",
			description: "Super True Meta Point chance +1.5%.",
			cost: new Decimal(700),
			unlocked(){ return (hasUpgrade('tm', 121)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		123: {
			title: "TM Super Upg 2",
			description: "Passive True Meta Runes is now 0.4% and Super True Meta Point chance +2%.",
			cost: new Decimal(1000),
			unlocked(){ return (hasUpgrade('tm', 122)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		131: {
			title: "TM Upg 11",
			description: "Ts boosts itself.",
			cost: new Decimal(800),
			unlocked(){ return (hasUpgrade('tm', 123)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ 
				let pow = new Decimal(1)
				if (hasUpgrade('tm', 144)) pow = pow.times(2)
				pow = pow.times(tmp.tm.Tsi)
				return player.tm.Ts.add(1).log10().add(1).pow(pow)
			},
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 131)) },
		},
		132: {
			title: "TM Upg 12",
			description: "Super True Meta Points boost Ts.",
			cost: new Decimal(850),
			unlocked(){ return (hasUpgrade('tm', 131)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ return player.tm.STMP.add(1) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 132)) },
		},
		133: {
			title: "TM Super Upg 3",
			description: "Ts gain ^1.2.",
			cost: new Decimal("2e28"),
			unlocked(){ return (hasUpgrade('tm', 132)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		134: {
			title: "TM Upg 13",
			description: "Ts gain x1000.",
			cost: new Decimal(1250),
			unlocked(){ return (hasUpgrade('tm', 133)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		141: {
			title: "TM Features 4",
			description: "Unlock Mega True Meta Points.",
			cost: new Decimal(2000),
			unlocked(){ return (hasUpgrade('tm', 134)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
		},
		142: {
			title: "TM Upg 14",
			description: "Mega True Meta Points boost Ts.",
			cost: new Decimal(1500),
			unlocked(){ return (hasUpgrade('tm', 141)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ return player.tm.MTMP.add(1).pow(2) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 142)) },
		},
		143: {
			title: "TM Upg 15",
			description: "True Meta Points boost Ts.",
			cost: new Decimal(2500),
			unlocked(){ return (hasUpgrade('tm', 142)) },
			currencyDisplayName: "True Meta Points",
			currencyInternalName: "tmpoints",
			currencyLayer: "tm",
			effect(){ return player.tm.tmpoints.add(1).pow(0.5) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 143)) },
		},
		144: {
			title: "TM Super Upg 4",
			description: "TM Upg 11 ^2.",
			cost: new Decimal("e78"),
			unlocked(){ return (hasUpgrade('tm', 143)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		151: {
			title: "Ultimate TM 1",
			description: "Passive True Meta Runes is now 1%, unlock Passive True Meta Points, and Ts exp +^0.05.",
			cost: new Decimal("1e84"),
			unlocked(){ return (hasUpgrade('tm', 144)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		152: {
			title: "TM Features 5",
			description: "Unlock Tsi.",
			cost: new Decimal("e90"),
			unlocked(){ return (hasUpgrade('tm', 151)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		153: {
			title: "TM Upg 16",
			description: "Tsi boosts Ts.",
			cost: new Decimal("e114"),
			unlocked(){ return (hasUpgrade('tm', 152)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
			effect(){
				let pow = new Decimal(1)
				if (hasUpgrade('tm', 155)) pow = pow.add(0.5)
				return player.tm.Tsi.add(1).pow(pow)
			},
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 153)) },
		},
		154: {
			title: "TM Features 6",
			description: "Unlock a buyable.",
			cost: new Decimal("e124"),
			unlocked(){ return (hasUpgrade('tm', 153)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		155: {
			title: "TM Super Upg 5",
			description: "TM Upg 16 ^1.5.",
			cost: new Decimal("e140"),
			unlocked(){ return (hasUpgrade('tm', 154)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		161: {
			title: "TM Upg 17",
			description: "Tsi gain x50.",
			cost: new Decimal("2^512"),
			unlocked(){ return (hasUpgrade('tm', 155)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		162: {
			title: "TM Upg 18",
			description() { return "x" + format(tmp.tm.tm18Base) + " Ts gain applied " + format(tmp.tm.tm18) + " times. Get more Tsi to apply more times." },
			cost: new Decimal("2^555"),
			unlocked(){ return (hasUpgrade('tm', 161)) },
			effect(){ return new Decimal(tmp.tm.tm18Base).pow(tmp.tm.tm18) },
			effectDisplay() { return "x"+format(upgradeEffect('tm', 162)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		163: {
			title: "TM Super Upg 6",
			description: "Tsi gain ^1.3. Good luck getting me.",
			cost: new Decimal("e200"),
			unlocked(){ return (hasUpgrade('tm', 162)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		164: {
			title: "TM Upg 19",
			description: "TM Upg 18 base +0.1. Also, boost Tsi by the amount it applies.",
			cost: new Decimal("e224"),
			unlocked(){ return (hasUpgrade('tm', 163)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		165: {
			title: "TM Features 7",
			description: "Unlock a buyable.",
			cost: new Decimal("e250"),
			unlocked(){ return (hasUpgrade('tm', 164)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		171: {
			title: "TM MixUp 2 (finally)",
			description: "Tsi gain ^1.1. Also, unlock Ts Infinities! To the infinity side!",
			cost: new Decimal("e25"),
			unlocked(){ return (hasUpgrade('tm', 165)) },
			currencyDisplayName: "Tsi",
			currencyInternalName: "Tsi",
			currencyLayer: "tm",
		},
		172: {
			title: "TM Upg 20",
			description: "Ts Infinities also boost Ts by ^2. Also, +^0.5 Tsi base.",
			cost: new Decimal("e36"),
			unlocked(){ return (hasUpgrade('tm', 171)) },
			currencyDisplayName: "Tsi",
			currencyInternalName: "Tsi",
			currencyLayer: "tm",
		},
		173: {
			title: "TM Features 8",
			description: "Unlock a buyable.",
			cost: new Decimal("e40"),
			unlocked(){ return (hasUpgrade('tm', 172)) },
			currencyDisplayName: "Tsi",
			currencyInternalName: "Tsi",
			currencyLayer: "tm",
		},
		174: {
			title: "TM Upg 21",
			description: "Take some time... x1000 Tsi.",
			cost: new Decimal("e500"),
			unlocked(){ return (hasUpgrade('tm', 173)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		175: {
			title: "TM Features 9",
			description: "Time to brew! Unlock Potion Brewing tab.",
			cost: new Decimal("e750"),
			unlocked(){ return (hasUpgrade('tm', 174)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		181: {
			title: "TM Upg 22",
			description: "Take some more time... x100 Tsi.",
			cost: new Decimal("e825"),
			unlocked(){ return (hasUpgrade('tm', 175)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		182: {
			title: "TM Super Upg 7",
			description: "Power Ts gain based on True Meta Boostey levels. Also, x10 brew speed.",
			cost: new Decimal("6"),
			unlocked(){ return (hasUpgrade('tm', 181)) },
			effect(){ return player.tm.pot1lv.pow(0.5).div(100).add(1) },
			effectDisplay(){ return "^"+format(upgradeEffect('tm', 182)) },
			currencyDisplayName: "True Meta Boostey levels",
			currencyInternalName: "pot1lv",
			currencyLayer: "tm",
		},
		183: {
			title: "TM Upg 23",
			description: "True Meta Boostey's effect ^4 boosts Tsi.",
			cost: new Decimal("e1200"),
			unlocked(){ return (hasUpgrade('tm', 182)) },
			effect(){ return tmp.tm.pot1.pow(4) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 183)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		184: {
			title: "TM Upg 24",
			description: "x88 Tsi. Also, x8 brew speed.",
			cost: new Decimal("8"),
			unlocked(){ return (hasUpgrade('tm', 183)) },
			currencyDisplayName: "True Meta Boostey levels",
			currencyInternalName: "pot1lv",
			currencyLayer: "tm",
		},
		185: {
			title: "TM Upg 25",
			description: "True Meta Runes boost brew speed and Tsi.",
			cost: new Decimal("11"),
			unlocked(){ return (hasUpgrade('tm', 184)) },
			effect(){ return player.tm.points.add(1).pow(0.05) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 185)) },
			currencyDisplayName: "True Meta Boostey levels",
			currencyInternalName: "pot1lv",
			currencyLayer: "tm",
		},
		186: {
			title: "TM Extension 1",
			description: "Unlock a new upgrade at row 1. x222 Tsi.",
			cost: new Decimal("ee21"),
			unlocked(){ return (hasUpgrade('tm', 185)) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		191: {
			title: "TM Upg 27",
			description: "TM Upg 18 is improved based on True Meta Boostey levels.",
			cost: new Decimal("e7.5e26"),
			unlocked(){ return (hasUpgrade('tm', 92)) },
			effect(){ return player.tm.pot1lv.div(50) },
			effectDisplay(){ return "+"+format(upgradeEffect('tm', 191)) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		192: {
			title: "TM Upg 28",
			description: "Break the Limit. Cap Limit Points at e1e100 and x1000 Tsi.",
			cost: new Decimal("ee28"),
			unlocked(){ return (hasUpgrade('tm', 191)) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		193: {
			title: "TM Upg 29",
			description: "Improve the Ts Infinity formula.",
			cost: new Decimal("ee29"),
			unlocked(){ return (hasUpgrade('tm', 192)) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		194: {
			title: "TM Upg 30",
			description: "True Meta Power boosts Power Rune reset time. x10000 Tsi.",
			cost: new Decimal("e1e30"),
			unlocked(){ return (hasUpgrade('tm', 184)) },
			effect(){ return player.tm.tmPow },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 194)) },
			currencyDisplayName: "True Meta Power",
			currencyInternalName: "tmPow",
			currencyLayer: "tm",
		},
		195: {
			title: "Ultimate TM 3",
			description: "Tsi is affected by TM Upg 26.",
			cost: new Decimal("12"),
			unlocked(){ return (hasUpgrade('tm', 194)) },
			currencyDisplayName: "Ts Infinities",
			currencyInternalName: "Tsinf",
			currencyLayer: "tm",
		},
		196: {
			title: "TM Upg 31",
			description: "TM Upg 18 is improved based on Ts Infinities.",
			cost: new Decimal("22"),
			unlocked(){ return (hasUpgrade('tm', 195)) },
			effect(){ return player.tm.Tsinf.div(100).min(1) },
			effectDisplay(){
				let s = ""
				if (upgradeEffect('tm', 196).gte(1)) s = " (Capped)"
				return "+"+format(upgradeEffect('tm', 196)) + s
			},
			currencyDisplayName: "Ts Infinities",
			currencyInternalName: "Tsinf",
			currencyLayer: "tm",
		},
		201: {
			title: "TM Potions 1",
			description: "Unlock a new potion.",
			cost: new Decimal("e7000"),
			unlocked(){ return (hasUpgrade('tm', 196)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		202: {
			title: "TM Upg 32",
			description: "Ts boosts brew speed.",
			cost: new Decimal("e7100"),
			unlocked(){ return (hasUpgrade('tm', 201)) },
			effect(){ return player.tm.Ts.add(1).log10().pow(0.5) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 202)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		203: {
			title: "TM Upg 33",
			description: "True Exponetial boosts brew speed. It's first actual good boost!",
			cost: new Decimal("e7300"),
			unlocked(){ return (hasUpgrade('tm', 202)) },
			effect(){ return player.tm.tExpo.add(1).pow(0.01) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 203)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		204: {
			title: "Ultimate TM 4",
			description: "No more resets! Fully automate True Meta Rune gain and points. Also, x1e6 Tsi. (This also gives a boost to Mega True Meta Points!)",
			cost: new Decimal("e250"),
			unlocked(){ return (hasUpgrade('tm', 203)) },
			currencyDisplayName: "Tsi",
			currencyInternalName: "Tsi",
			currencyLayer: "tm",
		},
		205: {
			title: "TM Features 10",
			description: "Unlock Tse and 1 buyable.",
			cost: new Decimal("e300"),
			unlocked(){ return (hasUpgrade('tm', 204)) },
			currencyDisplayName: "Tsi",
			currencyInternalName: "Tsi",
			currencyLayer: "tm",
		},
		211: {
			title: "TM Upg 34",
			description: "x10 Tse.",
			cost: new Decimal("100"),
			unlocked(){ return (hasUpgrade('tm', 205)) },
			currencyDisplayName: "Tse",
			currencyInternalName: "Tse",
			currencyLayer: "tm",
		},
		212: {
			title: "TM Upg 35",
			description: "Tsi boosts brew speed.",
			cost: new Decimal("10000"),
			unlocked(){ return (hasUpgrade('tm', 211)) },
			effect(){ return player.tm.Tsi.add(1).log10().add(1) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 212)) },
			currencyDisplayName: "Tse",
			currencyInternalName: "Tse",
			currencyLayer: "tm",
		},
		213: {
			title: "TM Super Upg 8",
			description: "Tse boosts brew speed and Tsi.",
			cost: new Decimal("50"),
			unlocked(){ return (hasUpgrade('tm', 212)) },
			effect(){ return player.tm.Tse.add(1).pow(0.5) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 213)) },
			currencyDisplayName: "Ts Infinities",
			currencyInternalName: "Tsinf",
			currencyLayer: "tm",
		},
		214: {
			title: "TM Super Upg 9",
			description(){ return "x" + format(tmp.tm.sup9Base) + " Tsi every Ts Powero level." }, 
			cost: new Decimal("e22500"),
			unlocked(){ return (hasUpgrade('tm', 213)) },
			effect(){ return new Decimal(tmp.tm.sup9Base).pow(player.tm.pot2lv) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 214)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		215: {
			title: "TM Features 11",
			description: "Unlock Ts Prestige.",
			cost: new Decimal("100"),
			unlocked(){ return (hasUpgrade('tm', 214)) },
			currencyDisplayName: "Ts Infinities",
			currencyInternalName: "Tsinf",
			currencyLayer: "tm",
		},
		221: {
			title: "TM Upg 36",
			description: "TM Super Upg 9 base +1.",
			cost: new Decimal("1"),
			unlocked(){ return (hasUpgrade('tm', 215)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		222: {
			title: "TM Keepings 1",
			description: "Keep Tsb1 on Ts Prestige.",
			cost: new Decimal("e31750"),
			unlocked(){ return (hasUpgrade('tm', 221)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		223: {
			title: "TM Super Upg 10",
			description: "Prestiged Ts boosts Tse.",
			cost: new Decimal("3"),
			unlocked(){ return (hasUpgrade('tm', 222)) },
			effect(){ return player.tm.Tspp.add(1).pow(2) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 223)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		224: {
			title: "TM Upg 37",
			description: "x50 Tse.",
			cost: new Decimal("10"),
			unlocked(){ return (hasUpgrade('tm', 223)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		225: {
			title: "TM Keepings 2",
			description: "Keep Tsb3 and Tsb4 on Ts Prestige.",
			cost: new Decimal("e32500"),
			unlocked(){ return (hasUpgrade('tm', 224)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		231: {
			title: "TM Upg 38",
			description: "x1000 Tsi.",
			cost: new Decimal("15"),
			unlocked(){ return (hasUpgrade('tm', 225)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		232: {
			title: "TM Keepings 3",
			description: "Keep Tsb2 on Ts Prestige.",
			cost: new Decimal("e33000"),
			unlocked(){ return (hasUpgrade('tm', 231)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		233: {
			title: "TM Features 12",
			description: "Unlock a buyable.",
			cost: new Decimal("25"),
			unlocked(){ return (hasUpgrade('tm', 232)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		234: {
			title: "TM Super Upg 11",
			description: "Tse boosts Ts.",
			cost: new Decimal("e13"),
			unlocked(){ return (hasUpgrade('tm', 233)) },
			effect(){ return player.tm.Tse.add(1).pow(300) },
			effectDisplay(){ return "x"+format(upgradeEffect('tm', 234)) },
			currencyDisplayName: "Tse",
			currencyInternalName: "Tse",
			currencyLayer: "tm",
		},
		235: {
			title: "TM Keepings 4",
			description: "Keep Tsb5 on Ts Prestige.",
			cost: new Decimal("e41750"),
			unlocked(){ return (hasUpgrade('tm', 234)) },
			currencyDisplayName: "Ts",
			currencyInternalName: "Ts",
			currencyLayer: "tm",
		},
		236: {
			title: "TM Upg 39",
			description: "TM Upg 32 affects Tse.",
			cost: new Decimal("50"),
			unlocked(){ return (hasUpgrade('tm', 235)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
		241: {
			title: "TM Features 13",
			description: "Unlock Celestials. (Hugely inspired by Antimatter Dimensions)",
			cost: new Decimal("100"),
			unlocked(){ return (hasUpgrade('tm', 236)) },
			currencyDisplayName: "Prestiged Ts",
			currencyInternalName: "Tspp",
			currencyLayer: "tm",
		},
	},
	clickables: {
    11: {
		title: "Turn Auto Limit Power On",
        canClick(){ return player.tm.lpow.eq(0) },
		onClick(){ return player.tm.lpow = new Decimal(1) },
		unlocked(){ return hasUpgrade('tm', 11) },
    },
	12: {
		title: "Turn Auto Limit Power Off",
        canClick(){ return player.tm.lpow.eq(1) },
		onClick(){ return player.tm.lpow = new Decimal(0) },
		unlocked(){ return hasUpgrade('tm', 11) },
    },
	21: {
		title: "Turn Auto True Meta On",
        canClick(){ return player.tm.autoTM.eq(0) },
		onClick(){ return player.tm.autoTM = new Decimal(1) },
		unlocked(){ return hasUpgrade('tm', 61) },
    },
	22: {
		title: "Turn Auto True Meta Off",
        canClick(){ return player.tm.autoTM.eq(1) },
		onClick(){ return player.tm.autoTM = new Decimal(0) },
		unlocked(){ return hasUpgrade('tm', 61) },
    },
	101: {
		unlocked(){ return hasUpgrade('tm', 215) },
		display() { 
			if (player.tm.Ts.gte("2^102400")) return "<h2>Ts Prestige</h2><br>Reset EVERYTHING in the Ts tab for +" + format(tmp.tm.prestigeGain) + " Prestiged Ts"; 
			else return "<h2>Ts Prestige</h2><br>Reach " + format("2^102400") + " Ts";
		},
        canClick() { return player.tm.Ts.gte(new Decimal("2^102400")) },
        onClick() {
			player.tm.Tspp = player.tm.Tspp.add(tmp.tm.prestigeGain)
			if (!hasUpgrade('tm', 222)) {
          	    setBuyableAmount("tm", 11, new Decimal(0))
			}
			if (!hasUpgrade('tm', 232)) {
				setBuyableAmount("tm", 12, new Decimal(0))
			}
			if (!hasUpgrade('tm', 225)) {
				setBuyableAmount("tm", 13, new Decimal(0))
			}
			if (!hasUpgrade('tm', 225)) {
				setBuyableAmount("tm", 21, new Decimal(0))
			}
			if (!hasUpgrade('tm', 235)) {
				setBuyableAmount("tm", 22, new Decimal(0))
			}
			setBuyableAmount("tm", 23, new Decimal(0))
			setBuyableAmount("tm", 31, new Decimal(0))
			setBuyableAmount("tm", 32, new Decimal(0))
			player.tm.Ts = new Decimal(0)
			player.tm.Tsi = new Decimal(0)
			player.tm.Tse = new Decimal(0)
        },
		style() {return { "background": "linear-gradient(90deg, #FFFFFF, #AAAAAA)",
        "width": "225px",
        "height": "150px",
	    "border-radius": "10%",
        }},
	},
	},
	update(diff) {
		let gain = new Decimal(0)
		let expoGain = new Decimal(0)
		let Ts = new Decimal(0)
		let tmP = new Decimal(1)
		let StmP = new Decimal(1)
		let PTMP = new Decimal(0.01)
		let PSTMP = new Decimal(1)
		let PMTMP = new Decimal(1) 
		let Tspow = new Decimal(1)
		let Tsi = new Decimal(0)
		let Tsipow = new Decimal(1)
		let Tse = new Decimal(0)
		let brewSpeed = new Decimal(1)
		if (hasUpgrade('tm', 32)) gain = gain.add(1)
		gain = gain.times(tmp.tm.tmPowBoost)
		if (hasUpgrade('tm', 92)) gain = gain.pow(upgradeEffect('tm', 92))
		if (hasUpgrade('tm', 51)) expoGain = expoGain.add(1)
		expoGain = expoGain.times(tmp.tm.tExpoBase)
		if (hasUpgrade('tm', 71)) Ts = Ts.add(1)
		if (hasUpgrade('tm', 152)) Tsi = Tsi.add(1)
		if (hasUpgrade('tm', 161)) Tsi = Tsi.times(50)
		if (hasUpgrade('tm', 174)) Tsi = Tsi.times(1000)
		if (hasUpgrade('tm', 181)) Tsi = Tsi.times(100)
		if (hasUpgrade('tm', 184)) Tsi = Tsi.times(88)
		if (hasUpgrade('tm', 186)) Tsi = Tsi.times(222)
		if (hasUpgrade('tm', 12)) Tsi = Tsi.times(1000)
		if (hasUpgrade('tm', 192)) Tsi = Tsi.times(1000)
		if (hasUpgrade('tm', 194)) Tsi = Tsi.times(10000)
		if (hasUpgrade('tm', 204)) Tsi = Tsi.times(1000000)
		if (hasUpgrade('tm', 213)) Tsi = Tsi.times(upgradeEffect('tm', 213))
		if (hasUpgrade('tm', 214)) Tsi = Tsi.times(upgradeEffect('tm', 214))
		if (hasUpgrade('tm', 231)) Tsi = Tsi.times(1000)
		if (hasUpgrade('tm', 205)) Tse = Tse.add(1)
		if (hasUpgrade('tm', 211)) Tse = Tse.times(10)
		if (hasUpgrade('tm', 223)) Tse = Tse.times(upgradeEffect('tm', 223))
		if (hasUpgrade('tm', 224)) Tse = Tse.times(50)
		if (hasUpgrade('tm', 236)) Tse = Tse.times(upgradeEffect('tm', 202))
		Tse = Tse.times(tmp.tm.TseBase)
		Tse = Tse.times(buyableEffect('tm', 31))
		Ts = Ts.times(tmp.tm.TsBase)
		Ts = Ts.times(buyableEffect('tm', 11))
		Tsi = Tsi.times(buyableEffect('tm', 21))
		Tsi = Tsi.times(tmp.tm.TsiBase)
		if (hasUpgrade('tm', 72)) Ts = Ts.times(5)
	    if (hasUpgrade('tm', 73)) Ts = Ts.times(3)
		tmP = tmP.times(tmp.tm.STMP)
		StmP = StmP.times(tmp.tm.MTMP)
		if (hasUpgrade('tm', 113)) Ts = Ts.times(upgradeEffect('tm', 113))
		if (hasUpgrade('tm', 121)) Ts = Ts.times(10)
		if (hasUpgrade('tm', 131)) Ts = Ts.times(upgradeEffect('tm', 131))
		if (hasUpgrade('tm', 132)) Ts = Ts.times(upgradeEffect('tm', 132))
		if (hasUpgrade('tm', 134)) Ts = Ts.times(1000)
		if (hasUpgrade('tm', 142)) Ts = Ts.times(upgradeEffect('tm', 142))
		if (hasUpgrade('tm', 143)) Ts = Ts.times(upgradeEffect('tm', 143))
		if (hasUpgrade('tm', 153)) Ts = Ts.times(upgradeEffect('tm', 153))
		if (hasUpgrade('tm', 162)) Ts = Ts.times(upgradeEffect('tm', 162))
		if (hasUpgrade('tm', 234)) Ts = Ts.times(upgradeEffect('tm', 234))
		if (hasUpgrade('tm', 164)) Tsi = Tsi.times(tmp.tm.tm18.add(1))
		if (hasUpgrade('tm', 172)) Ts = Ts.times(tmp.tm.Tsinfeff.pow(2))
		Tsi = Tsi.times(tmp.tm.Tsinfeff)
		if (hasUpgrade('tm', 183)) Tsi = Tsi.times(upgradeEffect('tm', 183))
		if (hasUpgrade('tm', 185)) Tsi = Tsi.times(upgradeEffect('tm', 185))
		if (hasUpgrade('tm', 133)) Tspow = Tspow.add(0.2)
		if (hasUpgrade('tm', 151)) Tspow = Tspow.add(0.05)
		if (hasUpgrade('tm', 182)) Tspow = Tspow.times(upgradeEffect('tm', 182))
		Tspow = Tspow.times(tmp.tm.pot2)
		if (hasUpgrade('tm', 163)) Tsipow = Tsipow.add(0.3)
		if (hasUpgrade('tm', 171)) Tsipow = Tsipow.times(1.1)
		if (hasUpgrade('tm', 195)) Tsipow = Tsipow.times(upgradeEffect('tm', 92))
		Tsipow = Tsipow.times(tmp.tm.Tse)
		Ts = Ts.pow(Tspow)
		Tsi = Tsi.pow(Tsipow)
		Ts = softcap(Ts, new Decimal(tmp.tm.softcapDelay), 0.5)
		if (hasUpgrade('tm', 182)) brewSpeed = brewSpeed.times(10)
		if (hasUpgrade('tm', 184)) brewSpeed = brewSpeed.times(8)
		if (hasUpgrade('tm', 185)) brewSpeed = brewSpeed.times(upgradeEffect('tm', 185))
		if (hasUpgrade('tm', 202)) brewSpeed = brewSpeed.times(upgradeEffect('tm', 202))
		if (hasUpgrade('tm', 203)) brewSpeed = brewSpeed.times(upgradeEffect('tm', 203))
		if (hasUpgrade('tm', 212)) brewSpeed = brewSpeed.times(upgradeEffect('tm', 212))
		if (hasUpgrade('tm', 213)) brewSpeed = brewSpeed.times(upgradeEffect('tm', 213))
		if (hasUpgrade('tm', 92)) brewSpeed = brewSpeed.pow(upgradeEffect('tm', 92))
		
		player.tm.tmpointGain = tmP
		player.tm.STMPGain = StmP
		player.tm.tmPowGain = gain
		player.tm.tExpoGain = expoGain
		player.tm.TsGain = Ts
		player.tm.TsiG = Tsi
		player.tm.TseG = Tse
		player.tm.brewspeed = brewSpeed
		gain = gain.times(diff)
		expoGain = expoGain.times(diff)
		Ts = Ts.times(diff)
		Tsi = Tsi.times(diff)
		Tse = Tse.times(diff)
		brewSpeed = brewSpeed.times(diff)
		player.tm.tmPow = player.tm.tmPow.add(gain)
		player.tm.tExpo = player.tm.tExpo.add(expoGain)
		player.tm.Ts = player.tm.Ts.add(Ts)
		player.tm.Tsi = player.tm.Tsi.add(Tsi)
		player.tm.Tse = player.tm.Tse.add(Tse)

		if(hasUpgrade('tm', 204)) PTMP = new Decimal(1)
		
		if (hasUpgrade('tm', 151)) {
			player.tm.tmpoints = player.tm.tmpoints.add(tmP.times(diff).times(PTMP))
		}
		if (hasUpgrade('tm', 204)) {
			player.tm.STMP = player.tm.STMP.add((tmp.tm.MTMP).times(diff).times(PSTMP).times(tmp.tm.STMPch))
			player.tm.MTMP = player.tm.MTMP.add(new Decimal(1).times(diff).times(PMTMP).times(tmp.tm.MTMPch))
		}
		if (hasUpgrade('tm', 171)) {
			player.tm.Tsinf = tmp.tm.Tsinf
		}
		if (player.tm.pot1time.gte(player.tm.pot1req)) {
			player.tm.pot1time = player.tm.pot1req
		}
		if ((player.tm.pots == "True Meta Boostey") && !(player.tm.pot1time.gte(player.tm.pot1req))) {
			player.tm.pot1time = player.tm.pot1time.add(brewSpeed)
		}
		if ((player.tm.pot1time.gte(player.tm.pot1req)) && (player.tm.points.gte(player.tm.pot1tm)) && (player.tm.Ts.gte(player.tm.pot1ts))) {
			player.tm.points = player.tm.points.sub(player.tm.pot1tm)
			player.tm.Ts = player.tm.Ts.sub(player.tm.pot1ts)
			player.tm.pot1time = new Decimal(0)
			player.tm.pot1lv = player.tm.pot1lv.add(1)
		}
		if (player.tm.pot2time.gte(player.tm.pot2req)) {
			player.tm.pot2time = player.tm.pot2req
		}
		if ((player.tm.pots == "Ts Powero") && !(player.tm.pot2time.gte(player.tm.pot2req))) {
			player.tm.pot2time = player.tm.pot2time.add(brewSpeed)
		}
		if ((player.tm.pot2time.gte(player.tm.pot2req)) && (player.tm.points.gte(player.tm.pot2tm)) && (player.tm.Ts.gte(player.tm.pot2ts))) {
			player.tm.points = player.tm.points.sub(player.tm.pot2tm)
			player.tm.Ts = player.tm.Ts.sub(player.tm.pot2ts)
			player.tm.pot2time = new Decimal(0)
			player.tm.pot2lv = player.tm.pot2lv.add(1)
		}
		if (hasUpgrade('tm', 175)) {
			let timeReduxExp1 = new Decimal(1)
			let tmReduxExp1 = new Decimal(1)
			let timeReduxExp2 = new Decimal(1)
			let tmReduxExp2 = new Decimal(1)
			if (hasUpgrade('tm', 12)) timeReduxExp1 = timeReduxExp1.add(0.1)
			if (hasUpgrade('tm', 12)) tmReduxExp1 = tmReduxExp1.add(0.1)
			player.tm.pot1req = (new Decimal(1.2).add(player.tm.pot1lv.div(10)).pow(player.tm.pot1lv.div(timeReduxExp1)).times(10))
			player.tm.pot1tm = (new Decimal(2).add(player.tm.pot1lv.pow(1.2).div(10)).pow(player.tm.pot1lv.div(tmReduxExp1).pow(1.1)).times("e13"))
			player.tm.pot1ts = (new Decimal("e50").times(player.tm.pot1lv.pow(10)).pow(player.tm.pot1lv.pow(1.15)).times("e750"))
			player.tm.pot2req = (new Decimal(1.45).add(player.tm.pot2lv.div(9)).pow(player.tm.pot2lv.div(timeReduxExp2)).times("e9"))
			player.tm.pot2tm = (new Decimal(3).add(player.tm.pot2lv.pow(1.3).div(10)).pow(player.tm.pot2lv.div(tmReduxExp2).pow(1.3)).times("e40"))
			player.tm.pot2ts = (new Decimal("e1000").times(player.tm.pot2lv.pow(1000)).pow(player.tm.pot2lv.pow(1.25)).times("e7000"))
		}
	},
	buyables: {
	11: {
		unlocked(){ return hasUpgrade('tm', 71) },
		title: "Tsb1",
        cost(x) { return new Decimal(1.5).add(x.pow(1.4).div(4)).pow(x.pow(1.2)).times(0.01) },
        display() { return "Ts gain x" + format(tmp.tm.Tsb1Base) + ".<br>Cost: " + format(this.cost()) + " Ts<br>Bought: " + format(getBuyableAmount('tm', 11)) + "<br>Effect: x" + format(buyableEffect('tm', 11)) + "" },
        canAfford() { return player.tm.Ts.gte(this.cost()) },
        buy() {
            player.tm.Ts = player.tm.Ts.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb1Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.pow(Decimal.pow(base2, expo))
		},
	},
	12: {
		unlocked(){ return hasUpgrade('tm', 81) },
		title: "Tsb2",
        cost(x) { return new Decimal(10).add(x.pow(2)).pow(x.pow(2)).times("e9") },
        display() { return "Ts gain base +^" + format(tmp.tm.Tsb2Base) + ".<br>Cost: " + format(this.cost()) + " Ts<br>Bought: " + format(getBuyableAmount('tm', 12)) + "<br>Effect: +^" + format(buyableEffect('tm', 12)) + "" },
        canAfford() { return player.tm.Ts.gte(this.cost()) },
        buy() {
            player.tm.Ts = player.tm.Ts.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb2Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.times(Decimal.times(base2, expo))
		},
	},
	13: {
		unlocked(){ return hasUpgrade('tm', 112) },
		title: "Tsb3",
        cost(x) { return new Decimal(10).add(x.times(2).pow(1.1)).pow(x.pow(1.35)).times(1e20) },
        display() { return "True Meta Rune gain x" + format(tmp.tm.Tsb3Base) + ".<br>Cost: " + format(this.cost()) + " Ts<br>Bought: " + format(getBuyableAmount('tm', 13)) + "<br>Effect: x" + format(buyableEffect('tm', 13)) + "" },
        canAfford() { return player.tm.Ts.gte(this.cost()) },
        buy() {
            player.tm.Ts = player.tm.Ts.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb3Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.pow(Decimal.pow(base2, expo))
		},
	},
	21: {
		unlocked(){ return hasUpgrade('tm', 154) },
		title: "Tsb4",
        cost(x) { return new Decimal(2).add(x.times(1.2).pow(1.4).div(6)).pow(x.pow(1.275)).times(1) },
        display() { return "Tsi gain x" + format(tmp.tm.Tsb4Base) + ".<br>Cost: " + format(this.cost()) + " Tsi<br>Bought: " + format(getBuyableAmount('tm', 21)) + "<br>Effect: x" + format(buyableEffect('tm', 21)) + "" },
        canAfford() { return player.tm.Tsi.gte(this.cost()) },
        buy() {
            player.tm.Tsi = player.tm.Tsi.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb4Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.pow(Decimal.pow(base2, expo))
		},
	},
	22: {
		unlocked(){ return hasUpgrade('tm', 165) },
		title: "Tsb5",
        cost(x) { return new Decimal(10).add(x.pow(2.2)).pow(x.pow(2.2)).times("e16") },
        display() { return "Tsi gain base +^" + format(tmp.tm.Tsb5Base) + ".<br>Cost: " + format(this.cost()) + " Tsi<br>Bought: " + format(getBuyableAmount('tm', 22)) + "<br>Effect: +^" + format(buyableEffect('tm', 22)) + "" },
        canAfford() { return player.tm.Tsi.gte(this.cost()) },
        buy() {
            player.tm.Tsi = player.tm.Tsi.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb5Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.times(Decimal.times(base2, expo))
		},
	},
	23: {
		unlocked(){ return hasUpgrade('tm', 173) },
		title: "Tsb6",
        cost(x) { return new Decimal(25).add(x.pow(2.25)).pow(x.pow(2.25)).times("e40") },
        display() { return `Tsi eff exp +^${format(tmp.tm.Tsb6Base)}.
			Cost: ${format(this.cost())} Tsi
			Bought: ${format(getBuyableAmount('tm', 23))} 
			Effect: +^${format(buyableEffect('tm', 23))} ${buyableEffect('tm', 23).gte(1) ? "(Softcapped)" : ""}`
		},
        canAfford() { return player.tm.Tsi.gte(this.cost()) },
        buy() {
            player.tm.Tsi = player.tm.Tsi.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb6Base)
			let base2 = x
			let expo = new Decimal(1)
			let eff = base1.times(Decimal.times(base2, expo))
			eff = softcap(eff, new Decimal(1), 0.1)
			return eff
		},
	},
	31: {
		unlocked(){ return hasUpgrade('tm', 205) },
		title: "Tsb7",
        cost(x) { return new Decimal(5).add(x.times(1.3).pow(1.5).div(5)).pow(x.pow(1.325)).times(100) },
        display() { return "Tse gain x" + format(tmp.tm.Tsb7Base) + ".<br>Cost: " + format(this.cost()) + " Tse<br>Bought: " + format(getBuyableAmount('tm', 31)) + "<br>Effect: x" + format(buyableEffect('tm', 31)) + "" },
        canAfford() { return player.tm.Tse.gte(this.cost()) },
        buy() {
            player.tm.Tse = player.tm.Tse.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb7Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.pow(Decimal.pow(base2, expo))
		},
	},
	32: {
		unlocked(){ return hasUpgrade('tm', 233) },
		title: "Tsb8",
        cost(x) { return new Decimal(15).add(x.pow(2.5)).pow(x.pow(2.25)).times("e10") },
        display() { return "Tse gain base +^" + format(tmp.tm.Tsb8Base) + ".<br>Cost: " + format(this.cost()) + " Tse<br>Bought: " + format(getBuyableAmount('tm', 32)) + "<br>Effect: +^" + format(buyableEffect('tm', 32)) + "" },
        canAfford() { return player.tm.Tse.gte(this.cost()) },
        buy() {
            player.tm.Tse = player.tm.Tse.sub(this.cost())
            setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
        },
		effect(x){
			let base1 = new Decimal(tmp.tm.Tsb8Base)
			let base2 = x
			let expo = new Decimal(1)
			return base1.times(Decimal.times(base2, expo))
		},
	},
	},
})
