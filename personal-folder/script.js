let maximunNumberOfPokemon = 648;
let dataPokemonNamesAndNumbers = [];
let dataPokemonList = [];
let dataPokemon = [];
let speciesDataPokemon = [];
let fontSizePokemonName = "";
let pokemonList2 = document.getElementById("pokemonList2");
let pokemonList = document.getElementById("pokemonList");
let infoPokemonView1 = document.querySelector(".infoPokemonView1");
let infoPokemonView2 = document.getElementById("infoPokemonView2");
let pokemonInfo = document.getElementById("pokemonInfo");
let infoPokemon = document.getElementById("infoPokemon");
let welcomeText = document.getElementById("welcomeText");
let pokemonNumber = 1;
let pokemonImage = document.getElementById("pokemonImage");
let pawPokemonImg = document.getElementById("pawPokemonImg");
let weight = document.getElementById("weight");
let pokemonnumberContainer = document.getElementById("pokemonNumber");
let pokemonTitleName = document.getElementById("pokemonTitleName");
let pokemonTypeName = document.getElementById("pokemonTypeName");
let height = document.getElementById("height");
let descriptionPokemonText = document.getElementById("descriptionPokemonText");
const backPokemonButton = document.getElementById("backPokemon");
const nextPokemonButton = document.getElementById("nextPokemon");
let typesContainer = document.getElementById("typesContainer");
let pushSound = document.getElementById("pushSound");
let searchButton = document.getElementById("searchButton");
let searchButton2 = document.getElementById("searchButton2");
const inputElement = document.querySelector("#searchInput");
let miniHeaderList = document.getElementById("miniHeaderList");
let miniHeaderSearch = document.getElementById("miniHeaderSearch");
let buttonsSearch = document.getElementById("buttonsSearch");

const startup = async () => {
  await getMaximunNumberOfPokemons();
  searchButton.addEventListener("click", openSearchView);
  searchButton2.addEventListener("click", openSearchView);
  renderList();
};
const getMaximunNumberOfPokemons = async () => {
  const APIResponse = await fetch(
    "https://pokeapi.co/api/v2/pokemon?offset=0&limit=649",
  );
  dataPokemonNamesAndNumbers = await APIResponse.json();
  return maximunNumberOfPokemon;
};
const renderList = () => {
  let dataList = dataPokemonNamesAndNumbers.results;
  let i = 0;
  dataPokemonList = dataList.map((pokemon) => {
    let pokemonNameButton = document.createElement("button");
    pokemonNameButton.classList.add("pokemonNameButton");
    pokemonNameButton.onclick = getNumberOfPokemon;
    pokemonNameButton.name = `${i + 1}`;
    let span = document.createElement("span");
    span.classList.add("pokemonTextName");
    span.name = `${i + 1}`;
    span.textContent = `${i + 1} ${pokemon.name.toUpperCase()}`;
    span.textContent = span.textContent.substring(0, 14);
    let img = document.createElement("img");
    img.classList.add("pokeballImgIcon");
    img.src = "images/pokeball.png";
    img.name = `${i + 1}`;
    pokemonNameButton.appendChild(span);
    pokemonNameButton.appendChild(img);
    pokemonList2.appendChild(pokemonNameButton);
    i += 1;
    return { num: `${i}`, name: pokemon.name, element: pokemonNameButton };
  });
};
const openSearchView = () => {
  mainPage.style.display = "none";
  pokemonList.style.display = "block";
  miniHeaderList.style.display = "none";
  miniHeaderSearch.style.display = "flex";
  pokemonList2.classList.remove("pokemonList");
  pushSound.play();
};
inputElement.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  dataPokemonList.forEach((pokemon) => {
    const isVisible =
      pokemon.name.toLowerCase().includes(value) ||
      pokemon.num.toLowerCase().includes(value);
    pokemon.element.classList.toggle("hide", !isVisible);
  });
});
const openPokedex = () => {
  mainPage.style.display = "none";
  pokemonList.style.display = "block";
  miniHeaderList.style.display = "flex";
  miniHeaderSearch.style.display = "none";
  pokemonList2.classList.add("pokemonList2");
  pushSound.play();
};
const goBack1 = () => {
  setInputValue();
  mainPage.style.display = "flex";
  pokemonList.style.display = "none";
  pushSound.play();
};
const goBack2 = () => {
  pokemonInfo.style.display = "none";
  pokemonList.style.display = "block";
  infoPokemonView2.style.display = "none";
  miniHeaderSearch.style.display = "none";
  miniHeaderList.style.display = "flex";
  welcomeText.style.display = "grid";
  // sizePokemonView2.style.display = "none";
  // cryPokemonView2.style.display = "none";
  pushSound.play();
};
const getNumberOfPokemon = () => {
  pokemonNumber = event.srcElement.name;
  pokemonNumber = Number(pokemonNumber);
  openPokemonDetails();
};
const openPokemonDetails = async () => {
  setInputValue();
  await getInfoPokemon();
  infoPokemonView1.style.display = "flex";
  infoPokemonView2.style.display = "grid";
  pokemonList.style.display = "none";
  pokemonInfo.style.display = "block";
  welcomeText.style.display = "none";
  backPokemonButton.onclick = goPokemonBefore;
  nextPokemonButton.onclick = goPokemonAfter;
  changeInfoPokemon();
  infoPokemon.onclick = openPokemonDetails;
};
const setInputValue = () => {
  inputElement.value = "";
  renderList2(inputElement.value);
};
const renderList2 = (e) => {
  const value = e;
  dataPokemonList.forEach((pokemon) => {
    const isVisible =
      pokemon.name.toLowerCase().includes(value) ||
      pokemon.num.toLowerCase().includes(value);
    pokemon.element.classList.toggle("hide", !isVisible);
  });
};
const getInfoPokemon = async () => {
  const APIResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonNumber}`,
  );
  dataPokemon = await APIResponse.json();
  const APIResponse2 = await fetch(dataPokemon.species.url);
  speciesDataPokemon = await APIResponse2.json();
};
const changeInfoPokemon = () => {
  changePokemonNumber();
  changePokemonName();
  changePokemonTypeName();
  changePokemonType();
  changePokemonPhoto();
  changePokemonPaw();
  changePokemonHeight(getPokemonHeight());
  changePokemonWeight(getPokemonWeight());
  changePokemonDescription();
};

const goPokemonBefore = () => {
  pokemonNumber -= 1;
  openPokemonDetails();
  pushSound.play();
};
const goPokemonAfter = () => {
  pokemonNumber += 1;
  openPokemonDetails();
  pushSound.play();
};
const changePokemonPhoto = () => {
  pokemonImage.src =
    dataPokemon["sprites"]["versions"]["generation-v"]["black-white"][
      "animated"
    ]["front_default"];
};
const changePokemonPaw = () => {
  let numberFile = pokemonNumber;
  pawPokemonImg.src = `images/footprints/${numberFile}.png`;
};
const changePokemonNumber = () => {
  pokemonnumberContainer.textContent = pokemonNumber;
  if (pokemonnumberContainer.textContent.length === 1) {
    pokemonTitleName.style.marginLeft = "-8%";
  } else if (pokemonnumberContainer.textContent.length === 2) {
    pokemonTitleName.style.marginLeft = "0";
  } else if (pokemonnumberContainer.textContent.length === 3) {
    pokemonTitleName.style.marginLeft = "8%";
  }
};
const changePokemonName = () => {
  pokemonTitleName.textContent = `${dataPokemon.name.toUpperCase()}`;
  if (pokemonTitleName.textContent.length > 9) {
    pokemonTitleName.textContent = pokemonTitleName.textContent.substring(0, 9);
  }
};
const changePokemonTypeName = () => {
  let pokemonTypeNameBefore = `${speciesDataPokemon.genera[7].genus}`;
  pokemonTypeName.textContent = pokemonTypeNameBefore;
  if (pokemonTypeName.textContent.length > 15) {
    let pokemonTypeNameSplitted = pokemonTypeNameBefore.split(" Pokémon");
    pokemonTypeName.textContent = pokemonTypeNameSplitted[0];
    pokemonTypeName.textContent = pokemonTypeName.textContent.substring(0, 15);
  }
};
const removePreviousBanners = () => {
  while (typesContainer.firstChild) {
    typesContainer.removeChild(typesContainer.firstChild);
  }
};
const createBannerType = (typeName) => {
  let span = document.createElement("span");
  span.classList.add(`pokemonType${typeName}`);
  span.textContent = `${typeName.toUpperCase()}`;
  typesContainer.appendChild(span);
};
const changePokemonType = () => {
  removePreviousBanners();
  let amountOfTypes = dataPokemon.types;
  amountOfTypes.forEach((element) => {
    createBannerType(element.type.name);
  });
};
const getPokemonHeight = () => {
  let temporalHeight = dataPokemon.height;
  temporalHeight /= 10;
  temporalHeight *= 3.2;
  temporalHeight = temporalHeight.toFixed(2);
  return temporalHeight;
};
const changePokemonHeight = (temporalHeight) => {
  let temporalHeightSplitted = temporalHeight.split(".");
  height.textContent = `${temporalHeightSplitted[0]}"${temporalHeightSplitted[1]}"`;
};
const getPokemonWeight = () => {
  let temporalWeight = dataPokemon.weight;
  temporalWeight /= 10;
  temporalWeight *= 2.2;
  temporalWeight = temporalWeight.toFixed(2);
  return temporalWeight;
};
const changePokemonWeight = (temporalWeight) => {
  if (temporalWeight.length >= 6) {
    temporalWeight = Math.ceil(temporalWeight);
  }
  weight.textContent = `${temporalWeight} lbs`;
};
const changePokemonDescription = () => {
  let descriptionPokemonTextIndex = speciesDataPokemon.flavor_text_entries.find(
    (entry) => entry.version.name === "white-2" && entry.language.name === "en",
  );

  descriptionPokemonText.textContent = `${descriptionPokemonTextIndex.flavor_text}`;
};
const changePokemonHeightInfo = (temporalHeight) => {
  let temporalHeightSplitted = temporalHeight.split(".");
  heightSize.textContent = `${temporalHeightSplitted[0]}"${temporalHeightSplitted[1]}"`;
};
const changePokemonHeightImg = () => {
  pokemonHeightImg.src =
    dataPokemon["sprites"]["versions"]["generation-v"]["black-white"][
      "animated"
    ]["front_default"];
};
const rezisingPokemonHeightImg = (pokemonHeight, humanHeight) => {
  let porcentagePokemonHeight = pokemonHeight * 80;
  porcentagePokemonHeight /= humanHeight;
  if (porcentagePokemonHeight > 80) {
    pokemonHeightImg.style.height = "80%";
    let porcentageHumanHeight = humanHeight * 80;
    porcentageHumanHeight /= pokemonHeight;
    humanHeightImg.style.height = `${porcentageHumanHeight}%`;
  } else {
    pokemonHeightImg.style.height = `${porcentagePokemonHeight}%`;
  }
};
const changePokemonSizeName = () => {
  pokemonSizeName.forEach((element) => {
    element.textContent = `${dataPokemon.name.toUpperCase()}`;
    if (element.textContent.length > 9) {
      element.textContent = element.textContent.substring(0, 9);
    }
  });
};
startup();
