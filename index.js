/* PART I: Humble Beginnings
const adventurer = {
  name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],

  companion: {
    name: "Leo",
    type: "Cat",

    companion: {
      name: "Frank",
      type: "Flea",
      belongings: ["small hat", "sunglasses"],
    },
  },

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
  },
};

adventurer.roll();
adventurer.roll();
adventurer.roll();
*/

// PART II: Class Fantasy
class Character {
  static MAX_HEALTH = 100;
  constructor(name) {
    this.name = name;
    this.health = 100;
    this.inventory = [];
  }
  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
}

// PART III: Class Features
class Adventurer extends Character {
  static ROLES = [
    "Fighter",
    "Assassin",
    "Healer",
    "Archer",
    "Bard",
    "Wizard",
    "Paladin",
    "Crusader",
    "Necromancer",
    "Warrior",
    "Warlock",
  ];
  constructor(name, role) {
    super(name);
    // Adventurers have specialized roles.
    if (!Adventurer.ROLES.includes(role)) {
      this.role = "Fighter";
    } else {
      this.role = role;
    }
    // Every adventurer starts with a bed and 50 gold coins.
    this.inventory.push("bedroll", "50 gold coins", "sword");
  }
  // Adventurers have the ability to scout ahead of them.
  scout() {
    console.log(`${this.name} is scouting ahead...`);
    super.roll();
  }
  duel(adventurer) {
    while (this.health > 50 && adventurer.health > 50) {
      let x = super.roll();
      let y = adventurer.roll();
      if (x < y) {
        this.health--;
        console.log(this.health);
      } else if (x > y) {
        adventurer.health--;
        console.log(adventurer.health);
      } else {
        console.log("Nothing happens");
      }
    }
    if (adventurer.health == 50) {
      console.log(adventurer.name + ` Loses`);
      return;
    }
    console.log(this.name + " Loses");
    return;
  }
}
class Companion extends Character {
  constructor(name, type) {
    super(name);
    this.type = type;
    this.belongings = [];
  }
}
// ↑↑↑↑↑↑↑ PART IV : Class Uniforms ↑↑↑↑↑↑↑ //

const robin = new Character("Robin");
robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Companion("Leo", "Cat");
robin.companion.companion = new Companion("Frank", "Flea");
robin.companion.companion.belongings = ["small hat", "sunglasses"];
// adventurer.roll()
console.log(robin);
console.log(robin.companion.companion.belongings);

//PART V: Gather your Party
class AdventurerFactory {
  constructor(role) {
    this.role = role;
    this.adventurers = [];
  }
  generate(name) {
    const newAdventurer = new Adventurer(name, this.role);
    this.adventurers.push(newAdventurer);
  }
  findByIndex(index) {
    return this.adventurers[index];
  }
  findByName(name) {
    return this.adventurers.find((a) => a.name === name);
  }
}

const healers = new AdventurerFactory("Healer");
healers.generate("thadeus");
console.log(healers);

//=================PART VI========================
// Create an additional method, duel(), for the Adventurer class with the following functionality:

// Accept an Adventurer as a parameter.
// Use the roll() functionality to create opposing rolls for each adventurer.
// Subtract 1 from the adventurer with the lower roll.
// Log the results of this “round” of the duel, including the rolls and current health values.
// Repeat this process until one of the two adventurers reaches 50 health.
// Log the winner of the duel: the adventurer still above 50 health.
let thadeus = healers.adventurers[0];
console.log(
  "===================================DUEL==================================",
);
console.log(thadeus.duel(robin));

//PART 7 [DONE]
