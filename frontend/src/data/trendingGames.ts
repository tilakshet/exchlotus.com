/**
 * Curated, not computed — nothing in this system tracks real play counts to rank by.
 *
 * Picked by market popularity from the live catalogue (ids taken from the production database on
 * 2026-12-23): crash/instant games first, then live-casino and game-show titles, then the most
 * popular slots. Rendering order is enforced client-side in TrendingGamesRow.tsx, because the
 * backend's ids-lookup always returns alphabetical-by-name.
 *
 * These ids belong to the current provider. If the provider/catalogue changes again they will stop
 * matching and the row will quietly shrink or hide — re-pick from the new catalogue then. A game
 * being listed here does not guarantee real-money launch works for it; spot-check after changes.
 */
export const TRENDING_GAME_IDS = [
  // Crash & instant
  "4de803c2-4944-4c0f-8685-552e7c4ef40e", // Aviator (SpribeDK)
  "206f1433-b35c-48e5-b82d-89dd85e3ffd6", // Chicken Road (InOutDK)
  "8e0eb95c-e842-460a-b08d-96ba41e2938a", // Aviatrix (AviatrixDK)
  "f5dc3e5b-9202-4ec5-9438-59a1d3232936", // JetX (SmartSoftDK)
  "39640c98-0d60-42b6-9530-4f30f4301b08", // Spaceman (PragmaticPlayDK)
  "be46627e-719d-40f0-9016-e42ce1789fb2", // Mines (HacksawDK)
  "49e536c8-71d3-4cff-9853-d15a61602872", // Plinko (HacksawDK)

  // Live casino & game shows
  "6fed507b-7429-43a2-8833-f51c225cecc0", // Crazy Time (evolutionDK)
  "9e55add6-eda8-48d0-b47b-ba74a5b94e0b", // Lightning Roulette (evolutionDK)
  "a6088321-d908-4284-b42b-e0c1c01c99e9", // Dream Catcher (evolutionDK)
  "065899d2-c95e-45d3-a5ff-3e6e6bbf2b64", // Mega Ball (evolutionDK)
  "77d8dab2-fa11-4aa5-ae66-eb8fd676f705", // Monopoly Live (evolutionDK)
  "8ac93775-6cbe-4ff0-a4ca-59f0874569a5", // Funky Time (evolutionDK)
  "3651e362-6a4f-4244-89be-593faeaa825d", // Football Studio (evolutionDK)
  "786b9f4a-9758-49f1-aa29-cee44f89dd91", // Lightning Dice (evolutionDK)
  "06d496c8-1448-442c-ac17-767224a03bc5", // Sweet Bonanza CandyLand (PragmaticPlayLiveDK)
  "955fa516-2ac4-4823-bcc9-6d7fa014f87b", // Lightning Baccarat (evolutionDK)
  "c7083e34-d948-4d47-a70e-df67b321109b", // Immersive Roulette (evolutionDK)
  "6f7206ca-b535-40af-ab4f-27e7712b9d89", // Teen Patti (evolutionDK)
  "37eb4337-3b96-4eb5-9134-e0c9b646d672", // Andar Bahar (ConceptGamingDK)
  "46a79c1f-6d19-40f3-b5da-d1ba9011146d", // Dragon Tiger (evolutionDK)
  "d8788cdb-68f3-495d-abac-cbc11c3f0d29", // Baccarat (EzugiDK)
  "be08bb95-4d25-47d9-a6e3-21005c1c3d7d", // Speed Baccarat (TaDaDK)
  "95b0ed8f-d6ad-4dfa-8318-1a545773ae55", // Auto Roulette (PlaytechLiveDK)

  // Slots
  "84e86f18-dc53-4c6e-91cc-bc80bab4a8f9", // Sweet Bonanza (PragmaticPlayDK)
  "d8fe289d-0983-4658-b398-84f25d40a656", // Gates of Olympus (PragmaticPlayDK)
  "61ec5e3e-bca6-4c34-bdab-a498cc32bdd1", // Sugar Rush (PragmaticPlayDK)
  "99e92fc4-adc7-4cbe-92a9-876bd5e553e0", // Starlight Princess (PragmaticPlayDK)
  "4dc7477e-4f5f-4a50-af2f-dc724bb0ce3d", // Big Bass Bonanza (PragmaticPlayDK)
  "f8f87a55-9eff-4834-a938-1312f030f29c", // The Dog House (PragmaticPlayDK)
  "a6e1769a-d058-4201-b432-4ddfe9bd03e9", // Fruit Party (PragmaticPlayDK)
  "5e73f507-99c4-4039-9f86-f403978d80f6", // Wolf Gold (PragmaticPlayDK)
  "386722a3-3a01-445c-8b16-939b87ad73f7", // Madame Destiny (PragmaticPlayDK)
  "697e8ff0-d0e5-4d94-b468-4c564235a31c", // Wild West Gold (PragmaticPlayDK)
  "1de0f350-9a8a-4231-a0f2-de52cc66a002", // Buffalo King (PragmaticPlayDK)
  "cf6b2dc1-3d3c-4e1d-8bf4-9469f5a5b5ae", // Fortune Tiger (PGSoftDK)
  "c09f111f-8c61-4652-b823-c7328f60cc9b", // Fortune Ox (PGSoftDK)
  "24bf4392-cf79-48fd-9391-cc2a734c4c40", // Fortune Rabbit (KAGamingDK)
  "3e4fa5c7-917e-471f-bf82-54b79afd22a9", // Fortune Mouse (PGSoftDK)
  "5f98b9b9-fa96-43f4-bf49-e232a3f2d563", // Mahjong Ways (PGSoftDK)
  "6a57fdd7-0bf4-4c30-84fd-c47fc69cac4d", // Lucky Neko (PGSoftDK)
  "385e7cac-6c11-4290-bb19-1d12a115a1e6", // Super Ace (TaDaDK)
  "bddf57fc-bd80-4da4-bd44-7dc25cd75a0e", // Fortune Gems (TaDaDK)
  "bb949aee-bfda-4c96-9874-6f0c9dad7f3a", // Golden Empire (TaDaDK)
  "c3c696d7-d484-4065-8930-645ac932de6b", // Money Coming (TaDaDK)
  "eb0a4737-2fdc-47f4-968c-91b7e55d9a34", // Boxing King (TaDaDK)
  "c11c396e-d18f-40c3-94fc-aaca945d51d0", // Book of Dead (Rich88DK)
  "5e517aa8-3795-4f83-bc6d-8f82859d4a5e", // Starburst (NetentDK)
  "3e14a286-c4e9-4de5-8011-7f86cb838179", // Hot Hot Fruit (HabaneroDK)
  "078dc53e-12a6-4fc0-a7cb-f0c74d82d33a", // Dead or Alive (NetentDK)
  "ba58f2b1-a4a9-4b23-ad72-c173775b6c6d", // Gonzo's Gold (NetentDK)
] as const
