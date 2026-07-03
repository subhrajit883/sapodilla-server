import { n as sushi_default, t as bao_default } from "./bao-B3bV1wZK.js";
import { t as FadeUp } from "./RevealText-XoPAnndk.js";
import { t as PageHero } from "./PageHero-BluWq6PK.js";
import { t as dessert1_default } from "./dessert1-BeAGwpcB.js";
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
//#region src/assets/Menu/dimsum.jpg
var dimsum_default = "/assets/dimsum-DnPLbxYg.jpg";
//#endregion
//#region src/assets/Menu/Vegdimsum.jpg
var Vegdimsum_default = "/assets/Vegdimsum-DKi_EBG7.jpg";
//#endregion
//#region src/assets/Menu/cheung.jpg
var cheung_default = "/assets/cheung-v1QD8nQb.jpg";
//#endregion
//#region src/assets/Menu/Wok.jpg
var Wok_default = "/assets/Wok-22X7JHWn.jpg";
//#endregion
//#region src/assets/Menu/vegMain.jpg
var vegMain_default = "/assets/vegMain-D986TR_c.jpg";
//#endregion
//#region src/assets/Menu/Non-VegMain.jpg
var Non_VegMain_default = "/assets/Non-VegMain-D4Js2QQj.jpg";
//#endregion
//#region src/assets/Menu/thai.jpg
var thai_default = "/assets/thai-Dk8w3WOL.jpg";
//#endregion
//#region src/assets/Menu/riceNoodles.jpg
var riceNoodles_default = "/assets/riceNoodles-umxLBGai.jpg";
//#endregion
//#region src/assets/Menu/chicken_indian.jpg
var chicken_indian_default = "/assets/chicken_indian-BeuKVtzp.jpg";
//#endregion
//#region src/assets/Menu/wrap.jpg
var wrap_default = "/assets/wrap-DRD3Atnq.jpg";
//#endregion
//#region src/assets/Menu/omlette.jpg
var omlette_default = "/assets/omlette-HoTEh-Nd.jpg";
//#endregion
//#region src/assets/Menu/pasta.jpg
var pasta_default = "/assets/pasta-CfTVCVuC.jpg";
//#endregion
//#region src/assets/Menu/pizza.jpg
var pizza_default = "/assets/pizza-CHKkBkIL.jpg";
//#endregion
//#region src/assets/Menu/mainCourse.jpg
var mainCourse_default = "/assets/mainCourse-Cd3hj6Z4.jpg";
//#endregion
//#region src/assets/Menu/MainCourse-nonveg.jpg
var MainCourse_nonveg_default = "/assets/MainCourse-nonveg-nA05YkEz.jpg";
//#endregion
//#region src/assets/Menu/biryani.jpg
var biryani_default = "/assets/biryani-CMfc-4H4.jpg";
//#endregion
//#region src/assets/Menu/paneer.jpg
var paneer_default = "/assets/paneer-DrpJ74Av.jpg";
//#endregion
//#region src/assets/Menu/AluDum_indian.jpg
var AluDum_indian_default = "/assets/AluDum_indian-C8J5UDcC.jpg";
//#endregion
//#region src/assets/Menu/salad.jpg
var salad_default = "/assets/salad-DSdwTOr0.jpg";
//#endregion
//#region src/assets/Menu/soup.jpg
var soup_default = "/assets/soup-DnhvmMwj.jpg";
//#endregion
//#region src/data/menu.ts
var cuisines = [
	{
		id: "pan-asian",
		label: "Pan-Asian",
		subCategories: [
			{
				id: "salad",
				label: "Salad",
				img: salad_default,
				type: "none",
				items: [
					{
						name: "Som Tum",
						desc: "Typical Thai salad with raw papaya and spices",
						price: "",
						type: "veg"
					},
					{
						name: "Salmon Chinese Salad",
						desc: "Fresh salmon with crunchy greens in zesty Asian dressing",
						price: "",
						type: "nonveg"
					},
					{
						name: "Thai Green Mango Salad",
						desc: "Seasoned green Thai mango with Asian dressing",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "soup",
				label: "Soup",
				img: soup_default,
				type: "none",
				items: [
					{
						name: "Tom Yum",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Lemon Coriander Soup",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Tom Kha",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Hot & Sour",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Sweet Corn",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Manchow",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Duck Meat Clear Soup",
						desc: "",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "ramen",
				label: "Ramen",
				img: "/assets/ramen-DMx9uSqY.jpg",
				type: "none",
				items: [
					{
						name: "Miso Prawn",
						desc: "Prawn, miso broth",
						price: "",
						type: "nonveg"
					},
					{
						name: "Pesto Chicken",
						desc: "Pesto sauce, steamed chicken",
						price: "",
						type: "nonveg"
					},
					{
						name: "Roasted Lamb Soya",
						desc: "Roasted lamb, dark soya, nori",
						price: "",
						type: "nonveg"
					},
					{
						name: "Gochujang Panko Paneer",
						desc: "Paneer, corn, exotic vegetables",
						price: "",
						type: "veg"
					},
					{
						name: "Forest Mushroom Roasted Pepper",
						desc: "Shiitake mushroom, pakchoy",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "sushi-rolls",
				label: "Sushi Roll",
				img: "/assets/sushiRoll-_7RYOvQu.jpg",
				type: "veg",
				items: [
					{
						name: "Lavender Maki",
						desc: "Asparagus, cream cheese, cucumber, sweet chilli mayo",
						price: "",
						type: "veg"
					},
					{
						name: "Asparagus Tempura Maki",
						desc: "Tempura asparagus, cream cheese, cucumber, tanuki",
						price: "",
						type: "veg"
					},
					{
						name: "Sapodilla Special Maki",
						desc: "Asparagus, cucumber, avocado cream cheese, jalapenos",
						price: "",
						type: "veg"
					},
					{
						name: "Spicy Cheese Maki",
						desc: "Onion tempura, spicy mayo, spring onion",
						price: "",
						type: "veg"
					},
					{
						name: "Spicy Mushroom Maki",
						desc: "Button mushroom, shiitake, spicy tanuki, lettuce",
						price: "",
						type: "veg"
					},
					{
						name: "Zen Sunset",
						desc: "Bell peppers, cream cheese, lettuce",
						price: "",
						type: "veg"
					},
					{
						name: "Crunchy Avocado",
						desc: "Avocado, tanuki, cream cheese, cucumber",
						price: "",
						type: "veg"
					},
					{
						name: "Emperor's Selection Sushi Platter (18pcs)",
						desc: "Assorted premium sushi selection",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "japanese-sushi-rolls",
				label: "Japanese Sushi Roll",
				img: sushi_default,
				type: "nonveg",
				items: [
					{
						name: "California maki",
						desc: "Tuna, caviar, crabstick, avocado",
						price: "",
						type: "nonveg"
					},
					{
						name: "Alaskan maki",
						desc: "Salmon, asparagus, cream cheese, spicy mayo, avocado, cucumber",
						price: "",
						type: "nonveg"
					},
					{
						name: "Ebi tempura",
						desc: "Prawn tempura, mayo, tanuki",
						price: "",
						type: "nonveg"
					},
					{
						name: "Red dragon fire maki",
						desc: "Tuna, prawn, English cucumber, scallion",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken teriyaki maki",
						desc: "Grilled chicken, cucumber, cream cheese, teriyaki",
						price: "",
						type: "nonveg"
					},
					{
						name: "Grilled Chicken maki",
						desc: "Grilled chicken, lettuce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Emperor's Selection Sushi Platter (18pcs)",
						desc: "",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "bao",
				label: "Bao",
				img: bao_default,
				type: "none",
				items: [
					{
						name: "Grilled Chicken Bao",
						desc: "Slice grilled chicken with herbs",
						price: "",
						type: "nonveg"
					},
					{
						name: "Katsu Chicken Bao",
						desc: "Panko-crusted chicken and herbs, mayo",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sapodilla Special Chicken Bao",
						desc: "Chicken in spicy mayo and sriracha with lettuce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Haebang C Bao",
						desc: "Mouthwatering tender prawn with Korean chilli sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Crispy Paneer Bao",
						desc: "Paneer, bell peppers with sweet & spicy sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Spicy Mushroom C Bao",
						desc: "Cream cheese, mushroom, garlic kefir lime thai chilli",
						price: "",
						type: "veg"
					},
					{
						name: "Ema Datshi C Bao",
						desc: "Cream cheese, bell peppers, jalapenos",
						price: "",
						type: "veg"
					},
					{
						name: "Spicy Vegetable Bao",
						desc: "Tempura vegetables with sweet thai chilli sauce",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "dimsum-veg",
				label: "Dim Sum",
				img: Vegdimsum_default,
				type: "veg",
				items: [
					{
						name: "Steamed Edamame and Truffle Dumpling",
						desc: "Edamame, truffle oil, fresh cream",
						price: "",
						type: "veg"
					},
					{
						name: "Crystal Dumpling",
						desc: "Carrot, water-chestnut, celery",
						price: "",
						type: "veg"
					},
					{
						name: "Royale Charcoal Dumpling",
						desc: "Cream cheese, fried garlic, Thai chilli",
						price: "",
						type: "veg"
					},
					{
						name: "Spicy Asparagus Dumpling",
						desc: "Asparagus, red chilli, garlic, chives, corn",
						price: "",
						type: "veg"
					},
					{
						name: "Veg Gyoza",
						desc: "Pan-seared dumpling with vegetable filling, soft crisp bite",
						price: "",
						type: "veg"
					},
					{
						name: "Veg Gyoza Curry Bowl",
						desc: "Steamed vegetable dumplings dipped in semi-spicy sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Chilli Garlic Veg Xiao Long Bao",
						desc: "Delicate soupy vegetable & mushroom dumpling bursting with chilli garlic flavour",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "dimsum-nonveg",
				label: "Dim Sum",
				img: dimsum_default,
				type: "nonveg",
				items: [
					{
						name: "Prawn Har Gao",
						desc: "Prawn, bamboo shoot, water-chestnut",
						price: "",
						type: "nonveg"
					},
					{
						name: "Prawn and Curry",
						desc: "Prawn burger, red curry, fried basil",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Basil Siumai",
						desc: "Basil-flavored chicken siumai, shiitake mushroom",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Tom Yum",
						desc: "Tom Yum-flavored chicken dim sum",
						price: "",
						type: "nonveg"
					},
					{
						name: "Royal Curry Dumpling",
						desc: "Chicken dumpling in Thai red curry sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Spicy Coriander",
						desc: "Chicken, red chilli, corn, water-chestnut, coriander",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Gyoza",
						desc: "Pan-seared dumpling with chicken filling, soft crab bite",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Gyoza Bowl",
						desc: "Steamed chicken dumplings dipped in semi-spicy sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chicken Xiao Long Bao",
						desc: "Delicate soupy chicken dumpling bursting with flavour",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "cheung-fung",
				label: "Cheung Fung",
				img: cheung_default,
				type: "none",
				items: [
					{
						name: "Classic Prawn (6 pcs)",
						desc: "Prawn, asparagus, celery, shiitake mushroom",
						price: "",
						type: "nonveg"
					},
					{
						name: "Classic Chicken (6 pcs)",
						desc: "Chicken, scallion, shiitake mushroom, celery",
						price: "",
						type: "nonveg"
					},
					{
						name: "Spicy Veg (6 pcs)",
						desc: "Chilli garlic, soya chilli sauce, mushroom",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "from-the-wok",
				label: "From the Wok",
				img: Wok_default,
				type: "none",
				items: [
					{
						name: "Singapore Chilli Prawns",
						desc: "Prawns battered in a tangy chilli-infusion sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Prawn Hunan Style",
						desc: "Sauteed prawns with garlic chilli oil & touch of oyster sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Butter Garlic Prawns",
						desc: "Juicy prawns tossed with butter and garlic to perfection",
						price: "",
						type: "nonveg"
					},
					{
						name: "Malaysian Curry Leaf Prawn",
						desc: "Sweet & spicy prawns flavoured with coconut and curry leaves",
						price: "",
						type: "nonveg"
					},
					{
						name: "Golden Fried Tempura Prawns",
						desc: "Batter-fried crunchy prawns served with spicy dip",
						price: "",
						type: "nonveg"
					},
					{
						name: "Japanese Katsu Prawn",
						desc: "Delicate crunchy prawns with sweet & spicy dip",
						price: "",
						type: "nonveg"
					},
					{
						name: "Fish in Chilli Hoisin Sauce",
						desc: "Sliced fish infused with sweet bean sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Fish in Mango Mustard",
						desc: "Mouth-watering sliced fish with mango mustard sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Fish Pan-Fried Chilli",
						desc: "All time favourite chef's special spicy fish",
						price: "",
						type: "nonveg"
					},
					{
						name: "Crispy Fish Pepper Garlic",
						desc: "Crispy sliced fish tossed with pepper and garlic",
						price: "",
						type: "nonveg"
					},
					{
						name: "Whole Bhetki in Choice of Sauce",
						desc: "Sichuan chilli, black pepper, mango mustard. House-special whole bhetki in your choice of sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Konjee Crispy Lamb",
						desc: "Mouthwatering crispy shredded lamb with sweet bean and chillies",
						price: "",
						type: "nonveg"
					},
					{
						name: "Double-Cooked Lamb",
						desc: "Sliced roast lamb in spicy sauce, an unique selection",
						price: "",
						type: "nonveg"
					},
					{
						name: "Dragon Chicken",
						desc: "Crispy mouthwatering chicken in sweet & spicy sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Red Chilli Chicken",
						desc: "Diced chicken mellowed with Chinese spices",
						price: "",
						type: "nonveg"
					},
					{
						name: "Gai Sat Takrai",
						desc: "Spicy Thai-style stir-fried chicken with red and yellow peppers",
						price: "",
						type: "nonveg"
					},
					{
						name: "Drums of Heaven (Hong Kong / Shandong / Chilli Plum Style)",
						desc: "Mouthwatering chicken wings in chef's special styles",
						price: "",
						type: "nonveg"
					},
					{
						name: "Thai-Style Basil Chicken",
						desc: "Chicken cooked with Thai spices, basil, garlic, and chillies",
						price: "",
						type: "nonveg"
					},
					{
						name: "Tangra-Style Chilli Chicken",
						desc: "Classic Calcutta-style chicken in chilli soya sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Chilli Mango Chicken",
						desc: "Sliced chicken tossed with mouth-watering mango kasundi",
						price: "",
						type: "nonveg"
					},
					{
						name: "Wok-Lossed Mushroom in Thai Chilli Paste",
						desc: "Mushroom, chilli, Thai ginger",
						price: "",
						type: "veg"
					},
					{
						name: "Crispy Chilli Babycorn",
						desc: "All-time favourite",
						price: "",
						type: "veg"
					},
					{
						name: "Zesty Thai Lotus Stem",
						desc: "Crispy lotus stem, chilli, plum sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Jiang's Chilli Paneer",
						desc: "Crispy fried paneer, hoisin sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Honey Chilli Potato",
						desc: "Potatoes tossed with sweet chilli sauce and sesame seeds",
						price: "",
						type: "veg"
					},
					{
						name: "Crispy Corn Chilli Pepper",
						desc: "Crispy fried American corn with chilli and pepper",
						price: "",
						type: "veg"
					},
					{
						name: "Stir-Fried Edamame with Bell Pepper",
						desc: "Stealthily edamame sauteed with bell peppers",
						price: "",
						type: "veg"
					},
					{
						name: "Sesame Soy Smoked Paneer in BBQ Sauce",
						desc: "Paneer glazed with soya and mild chilli",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "mains-veg",
				label: "Mains Veg",
				img: vegMain_default,
				type: "veg",
				items: [
					{
						name: "Corn, Potato & Broccoli in Hot Garlic Sauce",
						desc: "Cubes of potatoes, broccoli and golden corn in hot garlic sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Wok-Tossed Vegetables – Choice of Sauce",
						desc: "Hot garlic / Chilli soya / Chilli basil / White garlic",
						price: "",
						type: "veg"
					},
					{
						name: "Babycorn, Mushroom & Broccoli in Aromatic Sauce",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Cottage Cheese – Choice of Sauce",
						desc: "Chilli soya / Sichuan chilli / Chilli basil",
						price: "",
						type: "veg"
					},
					{
						name: "Cauliflower Manchurian Style",
						desc: "Crispy cauliflower tossed in spicy, tangy manchurian sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Veg Manchurian",
						desc: "Crispy veg balls tossed in spicy, tangy manchurian sauce",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "mains-nonveg",
				label: "Mains Non-Veg",
				img: Non_VegMain_default,
				type: "nonveg",
				items: [
					{
						name: "Prawn in Choice of Sauce",
						desc: "Oyster / Sichuan / Black pepper / Chilli soya",
						price: "",
						type: "nonveg"
					},
					{
						name: "Soft-Shell Crab – Choice of Sauce",
						desc: "Oyster / Sichuan / Black pepper / Chilli soya",
						price: "",
						type: "nonveg"
					},
					{
						name: "Pomfret – Choice of Sauce",
						desc: "Sichuan / Black pepper / Chilli soya",
						price: "",
						type: "nonveg"
					},
					{
						name: "Ikan Bakar",
						desc: "Grilled Indonesian-style fish with sizzling spices on a sizzler platter",
						price: "",
						type: "nonveg"
					},
					{
						name: "Roast Lamb – Choice of Sauce",
						desc: "Chilli bean / Devils / Basil chilli / Maakh",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sliced Fish – Choice of Sauce (Basa / Bhetki)",
						desc: "Chilli basil / Seafood chilli / Chilli bean",
						price: "",
						type: "nonveg"
					},
					{
						name: "Steamed Whole Bhetki with Lemongrass",
						desc: "Kolkata bhetki cooked in a lemongrass-flavoured broth",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sliced Chicken – Choice of Sauce",
						desc: "Chilli basil / Sichuan / Oyster / Orange sauce / Cantonese / Kung Pao",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sliced Chicken in Smoke Sauce",
						desc: "Sliced chicken cooked in spicy smoked sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Duck – Choice of Sauce",
						desc: "Tsinghoi / Sichuan chilli / Chilli oyster",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "thai-selection",
				label: "Thai Selection",
				img: thai_default,
				type: "none",
				items: [
					{
						name: "Thai Green Curry",
						desc: "Veg / Chicken / Prawn",
						price: "",
						type: "both"
					},
					{
						name: "Thai Red Curry",
						desc: "Veg / Chicken / Prawn",
						price: "",
						type: "both"
					},
					{
						name: "Massaman Curry",
						desc: "Veg / Chicken / Prawn",
						price: "",
						type: "both"
					},
					{
						name: "Penang Curry",
						desc: "Veg / Chicken / Prawn",
						price: "",
						type: "both"
					},
					{
						name: "Burmese Khao Suey",
						desc: "Veg / Chicken / Prawn",
						price: "",
						type: "both"
					}
				]
			},
			{
				id: "rice-noodles",
				label: "Rice & Noodles",
				img: riceNoodles_default,
				type: "none",
				items: [
					{
						name: "Udon Noodles",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Stir-Fried Hakka Noodles",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Singapore / Cantonese Rice Noodles",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Chilli Garlic Noodles",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Double Pan-Fried Noodles",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Pad Thai",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Fried Rice",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Sichuan Fried Rice",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Khao Pad",
						desc: "Seafood / Chicken / Vegetable",
						price: "",
						type: "both"
					},
					{
						name: "Special Duck Meat Fried Rice",
						desc: "",
						price: "",
						type: "nonveg"
					},
					{
						name: "Jasmine Rice",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Steamed Basmati",
						desc: "",
						price: "",
						type: "veg"
					}
				]
			}
		]
	},
	{
		id: "continental",
		label: "Continental",
		subCategories: [
			{
				id: "soup",
				label: "Soup",
				img: soup_default,
				type: "none",
				items: [
					{
						name: "Cream di Fungi al Tartufo",
						desc: "Cream of mushroom soup",
						price: "",
						type: "veg"
					},
					{
						name: "Baby Broccoli Cheddar Cream Soup",
						desc: "Baby broccoli infused with cream and cheddar cheese",
						price: "",
						type: "veg"
					},
					{
						name: "Cream of Chicken Soup",
						desc: "Succulent chicken soup with mushroom base",
						price: "",
						type: "nonveg"
					},
					{
						name: "Seafood Soup",
						desc: "Healthy seafood thick soup with mushroom base",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "salad",
				label: "Salad",
				img: salad_default,
				type: "none",
				items: [
					{
						name: "Sapodilla Insalata Caesar Salad",
						desc: "Classic salad with crisp lettuce, creamy dressing and crunchy croutons",
						price: "",
						type: "veg"
					},
					{
						name: "Moroccan Salad",
						desc: "Moroccan style dates, chickpeas, lettuce, pomegranate, walnut, honey lemon dressing",
						price: "",
						type: "veg"
					},
					{
						name: "Roasted Chicken and Avocado Salad",
						desc: "Whole roasted chicken with fresh avocado and mayo dressing",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "wrap",
				label: "Wrap",
				img: wrap_default,
				type: "none",
				items: [{
					name: "Paneer and Vegetable Wrap",
					desc: "",
					price: "",
					type: "veg"
				}, {
					name: "Barbecue Chicken Wrap",
					desc: "",
					price: "",
					type: "nonveg"
				}]
			},
			{
				id: "appetizers",
				label: "Appetizers",
				img: omlette_default,
				type: "none",
				items: [
					{
						name: "Garlic Bread with Cheese, Jalapeño and Olives",
						desc: "Cheesy / Peri peri / Classic",
						price: "",
						type: "veg"
					},
					{
						name: "Sapodilla Loaded Omelette",
						desc: "Tomato / Chicken / Cheesy mushroom",
						price: "",
						type: "nonveg"
					},
					{
						name: "Filipino Dynamite Lumpia",
						desc: "Stuffed spicy chillies",
						price: "",
						type: "veg"
					},
					{
						name: "Crispy Cheesy Potato Balls",
						desc: "Baby crunchy potato fried balls",
						price: "",
						type: "veg"
					},
					{
						name: "Saffron Risotto Cakes with Lemon Aioli",
						desc: "Crispy golden risotto cakes with cream and cheese",
						price: "",
						type: "veg"
					},
					{
						name: "French Fries",
						desc: "Classic / Peri peri",
						price: "",
						type: "veg"
					},
					{
						name: "Cheese Chilli Jalapeño Spring Roll",
						desc: "Cottage cheese, mozzarella cheese and fresh chilli with jalapeño",
						price: "",
						type: "veg"
					},
					{
						name: "Hummus Falafel",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Baked Nachos",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Korean Cream Cheese Bun",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Quesadilla",
						desc: "Veg / Chicken",
						price: "",
						type: "both"
					},
					{
						name: "BBQ Chicken Wings",
						desc: "Smokey barbecued wings glazed in rich tangy sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Classic Fish & Chips",
						desc: "Tender batter-fried bhetki with fries and tartar sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Prawnzilla",
						desc: "Pan grilled prawns with chimichurri sauce",
						price: "",
						type: "nonveg"
					},
					{
						name: "Harissa Chicken Skewer",
						desc: "Juicy chicken supreme marinated in spicy North African harissa",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sapodilla Special Chicken Burger",
						desc: "",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "pasta",
				label: "Pasta",
				img: pasta_default,
				type: "none",
				items: [{
					name: "Pasta in Your Style (Penne / Spaghetti)",
					desc: "Alfredo / Arrabbiata / Aglio e Olio",
					price: "",
					type: "veg"
				}]
			},
			{
				id: "pizza",
				label: "Pizza",
				img: pizza_default,
				type: "none",
				items: [
					{
						name: "Margherita Classica",
						desc: "Thin crust vegetarian pizza with tomatoes",
						price: "",
						type: "veg"
					},
					{
						name: "Green Garden Pizza",
						desc: "Loaded green vegetables pizza",
						price: "",
						type: "veg"
					},
					{
						name: "Pizza dei Quattro Formaggi",
						desc: "Italian pizza with the flavour of four cheeses",
						price: "",
						type: "veg"
					},
					{
						name: "Pizza Pollo e Salsiccia",
						desc: "Chicken thin crust pizza with Italian salami toppings",
						price: "",
						type: "nonveg"
					},
					{
						name: "Peri Peri Chicken Pizza",
						desc: "Thin crust pizza with peri peri chicken",
						price: "",
						type: "nonveg"
					},
					{
						name: "BBQ Chicken Pizza",
						desc: "Italian pizza topped with barbecued chicken",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "main-course",
				label: "Main Course",
				img: mainCourse_default,
				type: "none",
				items: [
					{
						name: "Cottage Cheese Sashlik with Herbed Rice",
						desc: "Grilled cottage cheese with herbed rice and vegetables",
						price: "",
						type: "veg"
					},
					{
						name: "Vegetable Lasagne",
						desc: "Cheesy, saucy layers loaded with vegetables",
						price: "",
						type: "veg"
					},
					{
						name: "Gaviet",
						desc: "Tender chicken breast grilled with mushroom sauce and sautéed veggies",
						price: "",
						type: "nonveg"
					},
					{
						name: "Kolkata Bekti alla Griglia",
						desc: "Grilled Kolkata bhetki with herbed rice & sautéed veggies",
						price: "",
						type: "nonveg"
					},
					{
						name: "Sapodilla Exotic Lamb Chops",
						desc: "From the chef's diary",
						price: "",
						type: "nonveg"
					},
					{
						name: "Grilled Royale Salmon",
						desc: "Ocean-fresh salmon grilled to golden perfection",
						price: "",
						type: "nonveg"
					}
				]
			}
		]
	},
	{
		id: "indian",
		label: "Indian",
		subCategories: [
			{
				id: "appetizer-veg",
				label: "Appetizer",
				img: AluDum_indian_default,
				type: "veg",
				items: [
					{
						name: "Tokri Chaat",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Paneer Thecha",
						desc: "Spiced Maharashtra style spicy paneer",
						price: "",
						type: "veg"
					},
					{
						name: "Broccoli Malai Tikka",
						desc: "Fresh broccoli marinated with cheese and cooked in tandoor",
						price: "",
						type: "veg"
					},
					{
						name: "Kurkure Babycorn",
						desc: "Crispy deep fried babycorn in herbs",
						price: "",
						type: "veg"
					},
					{
						name: "Rajma Galouti",
						desc: "Healthy Rajma kebab",
						price: "",
						type: "veg"
					},
					{
						name: "Aloo Firdausi",
						desc: "Stuffed potato with dry fruits and spices",
						price: "",
						type: "veg"
					},
					{
						name: "Achari Paneer Tikka",
						desc: "Indian cottage cheese with special masala in tandoor",
						price: "",
						type: "veg"
					},
					{
						name: "Tandoori Stuffed Mushroom",
						desc: "Stuffed special mushroom from tandoor",
						price: "",
						type: "veg"
					},
					{
						name: "Tandoori Aloo",
						desc: "Spicy grilled potatoes from tandoor",
						price: "",
						type: "veg"
					},
					{
						name: "Sapodilla Chaat Platter",
						desc: "Assorted veggie appetizer & Indian special chaat",
						price: "",
						type: "veg"
					},
					{
						name: "Tandoori Paneer Tikka",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Mirchi Masala Paneer",
						desc: "Grilled cottage cube flavour with the flavour of green chillies",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "appetizer-nonveg",
				label: "Appetizer",
				img: chicken_indian_default,
				type: "nonveg",
				items: [
					{
						name: "Chicken Gilafi Seekh",
						desc: "Juicy minced chicken seekh wrapped in colourful bell peppers",
						price: "",
						type: "nonveg"
					},
					{
						name: "Tandoori Laal Prawn",
						desc: "Juicy prawn marinated in homemade spices & grilled in tandoor",
						price: "",
						type: "nonveg"
					},
					{
						name: "Tandoori Chicken Wings",
						desc: "Juicy chicken wings chargrilled to smoky perfection",
						price: "",
						type: "nonveg"
					},
					{
						name: "Murgh Malai Tikka",
						desc: "Chunks of chicken marinated in rich cream and spices",
						price: "",
						type: "nonveg"
					},
					{
						name: "Mutton Boti Kabab",
						desc: "Mutton cubes marinated in rich spices cooked in tandoor",
						price: "",
						type: "nonveg"
					},
					{
						name: "Delhi 6",
						desc: "Scrumptious mutton prepared with special Delhi style",
						price: "",
						type: "nonveg"
					},
					{
						name: "Gondhoraj Fish Tikka",
						desc: "Succulent fish pieces infused in tandoor flavoured with essence of kaffir lime",
						price: "",
						type: "nonveg"
					},
					{
						name: "Kalmi Kabab",
						desc: "Succulent chicken morsel (thigh) fragrant spices",
						price: "",
						type: "nonveg"
					},
					{
						name: "Fish Amritsari Kabab",
						desc: "Fresh bhetki fish grilled in tandoor with mustard & herbs",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "main-course-veg-indian",
				label: "Main Course",
				img: paneer_default,
				type: "veg",
				items: [
					{
						name: "Methi Malai Matar Mushroom",
						desc: "Creamy green peas, fenugreek & mushroom in cashew gravy",
						price: "",
						type: "veg"
					},
					{
						name: "Subz Jalfrezi",
						desc: "Traditional mixed vegetables Indian style",
						price: "",
						type: "veg"
					},
					{
						name: "Dilli Wali Paneer Butter Masala",
						desc: "Famous Delhi style cottage cheese in creamy tomato gravy",
						price: "",
						type: "veg"
					},
					{
						name: "Smoked Dal Bukhara",
						desc: "Homemade black lentils slow cooked in charcoal over overnight with butter and cream",
						price: "",
						type: "veg"
					},
					{
						name: "Banarasi Aloo Dum",
						desc: "North style aloo from chef's diary",
						price: "",
						type: "veg"
					},
					{
						name: "Malai Kofta",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Kadhi Chokhawand Wali",
						desc: "Tangy yogurt based dish",
						price: "",
						type: "veg"
					},
					{
						name: "Aloo Ke Gutke",
						desc: "Typical pahadi Indian style potatoes tossed with herbs",
						price: "",
						type: "veg"
					},
					{
						name: "Teh Pe Teh Paneer",
						desc: "Paneer tossed in chutney gravy",
						price: "",
						type: "veg"
					},
					{
						name: "Punjabi Pindi Chhole",
						desc: "Punjabi style spicy chickpeas",
						price: "",
						type: "veg"
					},
					{
						name: "Paneer Lababdar",
						desc: "Creamy rich tomato gravy with soft paneer",
						price: "",
						type: "veg"
					},
					{
						name: "Nargasi Kofta Curry",
						desc: "ALL TIME FAVOURITE",
						price: "",
						type: "veg"
					},
					{
						name: "Shahi Paneer",
						desc: "Paneer cooked in rich creamy gravy",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "main-course-nonveg",
				label: "Main Course",
				img: MainCourse_nonveg_default,
				type: "nonveg",
				items: [
					{
						name: "Malaiwali Jheenga Curry",
						desc: "Prawns cooked in rich coconut cream gravy",
						price: "",
						type: "nonveg"
					},
					{
						name: "Dilli Wala Butter Chicken",
						desc: "Classical butter chicken from the capital of India",
						price: "",
						type: "nonveg"
					},
					{
						name: "Dum Ki Handi Chicken",
						desc: "Chicken cooked in handi with aromatic gravy",
						price: "",
						type: "nonveg"
					},
					{
						name: "Mutton Rogan Josh",
						desc: "A rich aromatic Kashmiri curry of tender mutton simmered in spicy gravy",
						price: "",
						type: "nonveg"
					},
					{
						name: "Rara Gosht",
						desc: "Succulent pieces of mutton cooked with authentic flavoured gravy",
						price: "",
						type: "nonveg"
					},
					{
						name: "Pressure Cooker Chicken",
						desc: "Tender flavourful chicken slow cooked in pressure cooker with rich spices",
						price: "",
						type: "nonveg"
					},
					{
						name: "Goan Fish Curry",
						desc: "Fish cooked in coconut based gravy with coastal Goan flavours",
						price: "",
						type: "nonveg"
					},
					{
						name: "Amritsari Machchi Curry",
						desc: "Spicy fish curry inspired by bold Amritsari masala",
						price: "",
						type: "nonveg"
					},
					{
						name: "Pressure Cooker Mutton",
						desc: "Tender flavourful mutton slow cooked in pressure cooker with rich spices",
						price: "",
						type: "nonveg"
					}
				]
			},
			{
				id: "desserts",
				label: "Desserts",
				img: dessert1_default,
				type: "veg",
				items: [
					{
						name: "Darsaan with Vanilla Ice Cream",
						desc: "Crispy corn sheet glazed with honey served with vanilla ice cream",
						price: "",
						type: "veg"
					},
					{
						name: "Thai Mango Sticky Rice (Seasonal)",
						desc: "Sweet mango served with creamy coconut sticky rice",
						price: "",
						type: "veg"
					},
					{
						name: "Blueberry Cheese Cake",
						desc: "No bake eggless cheese cake",
						price: "",
						type: "veg"
					},
					{
						name: "Biscoff Cheese Cake",
						desc: "No bake eggless cheese cake",
						price: "",
						type: "veg"
					},
					{
						name: "Hot Choco Brownie Roll",
						desc: "Oven baked hot chocolate and brownie wrapped in filo pastry sheets",
						price: "",
						type: "veg"
					},
					{
						name: "Brownie Bonfire",
						desc: "Sizzling chocolate brownie with chocolate sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Kesar Malai Bhoondi with Spongy Cheese Dumplings",
						desc: "Spongy chenna balls with soft bhoondi pearls soaked in rich kesar malai and garnished with nuts",
						price: "",
						type: "veg"
					},
					{
						name: "Churros",
						desc: "Crispy golden churros dusted with cinnamon sugar and served with chocolate sauce",
						price: "",
						type: "veg"
					},
					{
						name: "Tres Leches",
						desc: "Spongy milk cake bathed with creamy rabri",
						price: "",
						type: "veg"
					}
				]
			},
			{
				id: "rice-breads",
				label: "Rice & Breads",
				img: biryani_default,
				type: "none",
				items: [
					{
						name: "Sapodilla Special Biriyani",
						desc: "Chicken / Mutton / Veg",
						price: "",
						type: "both"
					},
					{
						name: "Khansa Pulao",
						desc: "Fragrant rice dish with a blend of spices in a single pot with rich flavour",
						price: "",
						type: "veg"
					},
					{
						name: "Jeera Rice",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Peas Pulao",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Tandoori Roti / Butter Roti",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Naan",
						desc: "Butter / Plain / Garlic",
						price: "",
						type: "veg"
					},
					{
						name: "Cheese Naan",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Laccha Paratha",
						desc: "",
						price: "",
						type: "veg"
					},
					{
						name: "Masala Kulcha",
						desc: "",
						price: "",
						type: "veg"
					}
				]
			}
		]
	}
];
//#endregion
//#region src/assets/Menu/MenuPage.jpg
var MenuPage_default = "/assets/MenuPage-BtSR3NYs.jpg";
//#endregion
//#region src/routes/_site.menu.tsx?tsr-split=component
function MenuPage() {
	const [activeCuisine, setActiveCuisine] = useState(cuisines[0].id);
	const [activeSubCategory, setActiveSubCategory] = useState(cuisines[0].subCategories[0].id);
	console.log("MenuPage mounted");
	const currentCuisine = cuisines.find((c) => c.id === activeCuisine);
	const currentSubCategory = currentCuisine.subCategories.find((sc) => sc.id === activeSubCategory);
	const handleCuisineChange = (cuisineId) => {
		setActiveCuisine(cuisineId);
		setActiveSubCategory(cuisines.find((c) => c.id === cuisineId).subCategories[0].id);
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		eyebrow: "The Menu",
		title: "A Symphony of Flavours",
		subtitle: "A collection of signature dishes inspired by Asia's rich culinary heritage and elevated through contemporary craftsmanship.",
		image: MenuPage_default
	}), /* @__PURE__ */ jsx("section", {
		className: "py-12 lg:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-350 px-6 lg:px-12",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "mb-12 flex flex-wrap justify-center gap-4",
					children: cuisines.map((c) => /* @__PURE__ */ jsxs("button", {
						onClick: () => handleCuisineChange(c.id),
						className: `relative overflow-hidden cursor-pointer rounded-full md:px-8 md:py-4 px-4 py-2 text-[10px] md:text-[14px] uppercase tracking-[0.25em] transition-all duration-500
                 ${activeCuisine === c.id ? "bg-gold text-black shadow-[0_0_30px_rgba(212,175,55,0.3)]" : "border border-gold/15 bg-white/0.02 text-ivory/70 backdrop-blur-md hover:border-gold/40 hover:text-ivory"}`,
						children: [activeCuisine === c.id && /* @__PURE__ */ jsx(motion.div, {
							layoutId: "activeCuisineBg",
							className: "absolute inset-0 bg-gold",
							transition: {
								type: "spring",
								stiffness: 300,
								damping: 30
							}
						}), /* @__PURE__ */ jsx("span", {
							className: "relative z-10",
							children: c.label
						})]
					}, c.id))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-8 flex flex-wrap gap-2 border-b border-gold/10 pb-2",
					children: currentCuisine.subCategories.map((sc) => /* @__PURE__ */ jsx("button", {
						onClick: () => setActiveSubCategory(sc.id),
						className: `relative px-4 py-2 cursor-pointer text-xs uppercase tracking-[0.2em] transition-colors ${activeSubCategory === sc.id ? "text-gold" : "text-ivory/50 hover:text-ivory/70"}`,
						children: /* @__PURE__ */ jsxs("span", {
							className: "flex",
							children: [
								sc.type == "nonveg" && /* @__PURE__ */ jsx("span", {
									className: "flex md:h-5 md:w-5 sm:h-3 items-center justify-center border border-red-500 rounded-sm md:me-3 me-1 ",
									children: /* @__PURE__ */ jsx("span", { className: "md:h-2.5 md:w-2.5 sm:h-1.5 sm:w-1.5 rounded-full bg-red-500" })
								}),
								sc.type == "veg" && /* @__PURE__ */ jsx("span", {
									className: "flex md:h-5 md:w-5 sm:h-3 items-center justify-center border border-green-500 rounded-sm md:me-3 me-1",
									children: /* @__PURE__ */ jsx("span", { className: "md:h-2.5 md:w-2.5 sm:h-1.5 sm:w-1.5 rounded-full bg-green-500" })
								}),
								sc.label,
								activeSubCategory === sc.id && /* @__PURE__ */ jsx(motion.span, {
									layoutId: "subcategory-underline",
									className: "absolute -bottom-0.5 left-0 right-0 h-px bg-gold"
								})
							]
						})
					}, sc.id))
				}),
				/* @__PURE__ */ jsx(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -10
						},
						transition: {
							duration: .5,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "md:mt-16 mt-10 grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "relative aspect-4/5 overflow-hidden lg:sticky lg:top-32 lg:self-start",
							children: [/* @__PURE__ */ jsx("img", {
								src: currentSubCategory.img,
								alt: currentSubCategory.label,
								className: "h-full w-full object-cover rounded-2xl"
							}), /* @__PURE__ */ jsx("div", {
								className: "absolute inset-x-0 bottom-0 p-8",
								children: /* @__PURE__ */ jsx("span", {
									className: "eyebrow",
									children: currentSubCategory.label
								})
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "space-y-1",
							children: currentSubCategory.items.map((it, i) => /* @__PURE__ */ jsx(FadeUp, {
								delay: i * .05,
								children: /* @__PURE__ */ jsx("div", {
									className: "group flex flex-col cursor-pointer gap-2 border-b border-gold/10 py-8 transition-colors hover:border-gold/40",
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex items-start gap-4",
										children: [/* @__PURE__ */ jsxs("span", {
											className: "flex items-center gap-1 pt-1",
											children: [
												it.type === "veg" && /* @__PURE__ */ jsx("span", {
													className: "flex h-5 w-5 items-center justify-center border border-green-500 rounded-sm",
													children: /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-green-500" })
												}),
												it.type === "nonveg" && /* @__PURE__ */ jsx("span", {
													className: "flex h-5 w-5 items-center justify-center border border-red-500 rounded-sm",
													children: /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-red-500" })
												}),
												it.type === "both" && /* @__PURE__ */ jsxs("span", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ jsx("span", {
														className: "flex h-5 w-5 items-center justify-center border border-red-500 rounded-sm",
														children: /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-red-500" })
													}), /* @__PURE__ */ jsx("span", {
														className: "flex h-5 w-5 items-center justify-center border border-green-500 rounded-sm",
														children: /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-green-500" })
													})]
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex-1",
											children: [/* @__PURE__ */ jsx("div", {
												className: "flex items-baseline justify-between gap-8",
												children: /* @__PURE__ */ jsx("h3", {
													className: "font-display md:text-2xl text-xl text-ivory transition-colors group-hover:text-gold lg:text-3xl",
													children: it.name
												})
											}), it.desc && /* @__PURE__ */ jsx("p", {
												className: "mt-2  max-w-md md:text-sm text-xs leading-relaxed text-muted-foreground",
												children: it.desc
											})]
										})]
									})
								})
							}, it.name))
						})]
					}, currentSubCategory.id)
				})
			]
		})
	})] });
}
//#endregion
export { MenuPage as component };
