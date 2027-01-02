/* =========================================================
   PoE 2 Tablet Trade Finder — Game Data (data.js)
   ---------------------------------------------------------
   Edit this file when Path of Exile 2 updates leagues,
   tablet modifiers, or verified Trade URLs.

   STRICT RULES:
   1. NEVER delete or corrupt verified baseUrl / modsUrl.
   2. NEVER reorder, insert, or remove items in SHARED_PREFIXES,
      SHARED_SUFFIXES, or any tablet's suffixes array unless
      its modsUrl is updated in exact 1:1 Stat ID order.
   ========================================================= */

/* =========================================================
   1. Leagues (First entry is the default league)
   ========================================================= */
const LEAGUES = [
    'Conquerors of Wraeclast',
    'HC Conquerors of Wraeclast',
    'Standard',
    'Hardcore',
    'Early Access',
    'HC Early Access'
];

const DEFAULT_LEAGUE = LEAGUES[0];

/* =========================================================
   2. Shared Base Prefixes (13 Mods) & Base Suffixes (11 Mods)
   ========================================================= */
const SHARED_PREFIXES = [
    'Monsters have (10—15)% increased Effectiveness',
    '(8—12)% increased Rarity of Items found in Map',
    '(5—7)% increased Pack Size in Map',
    'Map has (30—40)% increased Magic Monsters',
    'Map has (25—35)% increased number of Rare Monsters',
    'Map has (15—20)% increased Monster Rarity',
    '(25—35)% increased Gold found in Map',
    '(12—18)% increased Experience gain in Map',
    'Map contains (2—3) additional Rare Chests',
    'Map contains 1 additional Essences',
    'Map contains 1 additional Azmeri Spirits',
    'Map is inhabited by 1 additional Rogue Exiles',
    'Map contains 1 additional Summoning Circles'
];

const SHARED_SUFFIXES = [
    '(30—40)% increased Quantity of Waystones found in Map',
    'Map has (70—100)% increased chance to contain Shrines',
    'Map contains 1 additional Shrines',
    'Map has (70—100)% increased chance to contain Strongboxes',
    'Map contains 1 additional Strongboxes',
    'Map has (70—100)% increased chance to contain Essences',
    'Map has (70—100)% increased chance to contain Azmeri Spirits',
    'Map has (70—100)% increased chance to contain Rogue Exiles',
    'Map has (70—100)% increased chance to contain a Summoning Circle',
    'Map has 1 additional random Modifiers',
    'Unique Monsters have 1 additional Rare Modifiers'
];

/* =========================================================
   3. Tablets Data (Verified PoE 2 Trade URLs & PoE2DB Mods for all 8 Tablets)
   ========================================================= */
const TABLETS = [
    {
        id: 'irradiated',
        name: 'Irradiated',
        tradeType: 'Irradiated Tablet',
        category: 'utility',
        icon: './images/PrecursorTabletGeneric.webp',
        accent: '#fbbf24',
        accentRgb: '251, 191, 36',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACjXLQQqAIBBG4avEv_YE3qB9u3Ax5QSCqMyMixDvHgWtv_cG1Mi6wg_UZqkWeCifXejIjOlgd2N4rCIUExnHZXvJ4L5V4ffxR1QiHK6UjeWFMMN8APkQna9iAAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACpWSSWrDAAxF76J1KJoHX6WEkiYuGEISYgdagu9e3G6rRdd6Av3_9IR5OSyPGYYnXG_LdL3AAPN4fNwP7-cR1t3PfIbh9QnL122EAQ6XE-zgYzov4_13MJ1ggPHzdp6O0_KyLbwxuhkiU8G6-5sQdETO6Amk8GRj6gjJkEB1xZaIEjLD5I5QUnaTlJYgDkdzQusICxXl0D4rpatqtGeWJWZJtoAlcRH2VZgheXL2daaUqZU5rPuN-ZfPiGDW7F14VpKLtCpIfdOV3ragHGViuV3YpGRFSrG-KEq2UtFsZUmSOUX1j0diHFwV0nbpwYRWbRTLNGLN3rgEYZoHbTb26zcjjMN5iQMAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES
        ]
    },
    {
        id: 'overseer',
        name: 'Overseer',
        tradeType: 'Overseer Tablet',
        category: 'utility',
        icon: './images/PrecursorTabletBoss.webp',
        accent: '#fbbf24',
        accentRgb: '251, 191, 36',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Ty0oDQRAA_6XPQfr92F-RIDFZYSEkwWxACfl3Wb3aRj1PDUxX9VzhPG_myxmGKxxP83Q8wADncXt53TzvR7itPs_PMDxeYX4_jTDA5rCDFbxM-3l8_TqYdjDA-HbaT9tpflguPDG6GSJTwW31PSHoiJzRE0jhycbUEZIhgeqKLRElZIbJHaGk7CYpLUEcjuaE1hEWKsqh_ayUrqrRPrMsMUuyBSyJi7BXYYbkydnrTClTK3O4rRfmTz0jglmzb-FZSS7SpiD1JVd6a0E5ysRyeWEzJStSivWiKNlKRbONJUnmFNUvHolxcFVI69KDCa3aUSzTiDX74hKEaR70jxq_0HBXNpOzp6b_sFJ3do7UIsuFW5OSjmTI3tZQNkMv7r-fEBUFo8tian37APOjUQyzBAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Ty0oDQRAA_6XPQfr92F-RIDFZYSEkwWxACfl3Wb3aRj1PDUxX9VzhPG_myxmGKxxP83Q8wADncXt53TzvR7itPs_PMDxeYX4_jTDA5rCDFbxM-3l8_TqYdjDA-HbaT9tpflguPDG6GSJTwW31PSHoiJzRE0jhycbUEZIhgeqKLRElZIbJHaGk7CYpLUEcjuaE1hEWKsqh_ayUrqrRPrMsMUuyBSyJi7BXYYbkydnrTClTK3O4rRfmTz0jglmzb-FZSS7SpiD1JVd6a0E5ysRyeWEzJStSivWiKNlKRbONJUnmFNUvHolxcFVI69KDCa3aUSzTiDX74hKEaR70jxq_0HBXNpOzp6b_sFJ3do7UIsuFW5OSjmTI3tZQNkMv7r-fEBUFo8tian37APOjUQyzBAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            'Map contains (1—2) additional Strongboxes',
            'Map contains (1—2) additional Shrines',
            'Map contains (1—2) additional Essences',
            'Map contains (1—2) additional Azmeri Spirits',
            '(18—30)% increased Quantity of Waystones dropped by Map Bosses',
            'Map Bosses grant (40—80)% increased Experience',
            '(35—60)% increased Rarity of Items dropped by Map Bosses',
            '(13—20)% increased Quantity of Items dropped by Map Bosses'
        ]
    },
    {
        id: 'breach',
        name: 'Breach',
        tradeType: 'Breach Tablet',
        category: 'content',
        icon: './images/PrecursorTabletBreach.webp',
        accent: '#a855f7',
        accentRgb: '168, 85, 247',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACpWSzWobYQxF3-Vbm6B_Xc2rBFOcZAoDJjHxBBLMvHuZtIsuqoSudQTSPfc2rutpfbuO6TZeLuvy8jymcZ0f315PD-d5bIfP-XVM97exflzmMY3T89M4jJ_LeZ1ffw-WpzGN-f1yXh6X9W5f-CEU7kTCNbbDvwmlIBJkTxBnQFy4IxSpSRZGLZGl7E6QjjA2CVdoS7BkkAeTd4SnqUla_ysjzCzbM8tBKEULOFiKqY_CnTgg6OOElpuXx9iOO_NfPjNTxNC7CBQ4VFsVbLHrQrQpmGS5OvYLmy_FiKHeB8UQL1NDK0vBHpzVF4_VJaUqtc0yUpi82lcccBZDb1yTCR7Jf2x8LwACl75DlgLaHfQFQEmKSdt0MVXTUOoFZEixkrbxCso1YV_EK0wZBMbYjoe_a7gdt1-74QwRkQQAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACpWSzWobYQxF3-Vbm6B_Xc2rBFOcZAoDJjHxBBLMvHuZtIsuqoSudQTSPfc2rutpfbuO6TZeLuvy8jymcZ0f315PD-d5bIfP-XVM97exflzmMY3T89M4jJ_LeZ1ffw-WpzGN-f1yXh6X9W5f-CEU7kTCNbbDvwmlIBJkTxBnQFy4IxSpSRZGLZGl7E6QjjA2CVdoS7BkkAeTd4SnqUla_ysjzCzbM8tBKEULOFiKqY_CnTgg6OOElpuXx9iOO_NfPjNTxNC7CBQ4VFsVbLHrQrQpmGS5OvYLmy_FiKHeB8UQL1NDK0vBHpzVF4_VJaUqtc0yUpi82lcccBZDb1yTCR7Jf2x8LwACl75DlgLaHfQFQEmKSdt0MVXTUOoFZEixkrbxCso1YV_EK0wZBMbYjoe_a7gdt1-74QwRkQQAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            '(30—60)% increased Quantity of Hiveblood found in Map',
            '(30—60)% increased Quantity of Wombgifts found in Map',
            'Wombgifts have (10—30)% chance to drop one Level higher in Map',
            'Unstable Breaches in Map have (20—50)% increased chance to contain Vruun, Marshal of Xesht',
            'Unstable Breaches in Map spawn (1—2) additional Rare Monsters when Stabilised',
            '(5—20)% increased Effectiveness of Rare Breach Monsters in Map',
            'Breaches in Map have (5—15)% increased Pack Size'
        ]
    },
    {
        id: 'expedition',
        name: 'Expedition',
        tradeType: 'Expedition Tablet',
        category: 'content',
        icon: './images/PrecursorTabletExpedition.webp',
        accent: '#3b82f6',
        accentRgb: '59, 130, 246',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACoWUy2obQRBF_6XXItTr1mN-JYigWGMYELbwjMFGzL-HSVYBF173afrWuUU_xrpdtvd1TI_xet-W15cxjXV-en-7_L7NYz_9PV_H9PMxts_7PKZxebmO03hebtv89u9guY5pzB_32_K0bD-OC7-EHCASrrGfviaUnEgyeoI4PAXCHaEZGmRu1BJRygCldISxiUNTW4IlnOBM6AiEqUlYPyunm1m0MQtJWZotgGQppl4FQOwp2etMLRgKPvbzwXxXYUSIWPb6PSvZVVv7bH40lN4ObhIFRR6hmsHEiFPRu-EUlKll248mwzmq3zVWSEhVaKvPQ5hQ7SjIBItlX7IGU8KjL5G0WJWl30VKPbZe2lfYjcqhaLdRIWSc4q0NLdcyg7dJmanMyXsdUgQqF22NMqd6pVvbPSenqFcbQxLCLGJ99Q6NMkFLRFS5oU-hGSxVZjr28-n_b_C6rMdHeR3T8-W2zvt5_wM3hqd2UgUAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACoWUy2obQRBF_6XXItTr1mN-JYigWGMYELbwjMFGzL-HSVYBF173afrWuUU_xrpdtvd1TI_xet-W15cxjXV-en-7_L7NYz_9PV_H9PMxts_7PKZxebmO03hebtv89u9guY5pzB_32_K0bD-OC7-EHCASrrGfviaUnEgyeoI4PAXCHaEZGmRu1BJRygCldISxiUNTW4IlnOBM6AiEqUlYPyunm1m0MQtJWZotgGQppl4FQOwp2etMLRgKPvbzwXxXYUSIWPb6PSvZVVv7bH40lN4ObhIFRR6hmsHEiFPRu-EUlKll248mwzmq3zVWSEhVaKvPQ5hQ7SjIBItlX7IGU8KjL5G0WJWl30VKPbZe2lfYjcqhaLdRIWSc4q0NLdcyg7dJmanMyXsdUgQqF22NMqd6pVvbPSenqFcbQxLCLGJ99Q6NMkFLRFS5oU-hGSxVZjr28-n_b_C6rMdHeR3T8-W2zvt5_wM3hqd2UgUAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            '(5—10)% increased Expedition Explosive Area of Effect in Map',
            '(15—25)% increased Quantity of Expedition Logbooks dropped by Runic Monsters in Map',
            'Map contains (15—25)% increased number of Runic Monster Markers',
            'Monsters from Verisium Remnants drop (15—25)% increased Verisium',
            'The first (1—2) unearthed Runic Monsters will be Rare Monsters in Map',
            'Expeditions contain (1—2) Additional Verisium Sentries in Map',
            '(15—25)% increased Expedition Monster Rarity in Map',
            'Expeditions contain 1 Additional Bosses encased in ice in Map',
            'Expeditions contain (1—2) buried Strongboxes in Map',
            'Expeditions contain (1—2) Vaal Relics in Map',
            'Expeditions have +(30—40)% Surpassing chance to contain an additional Verisium Remnant',
            'Expeditions have +(30—40)% Surpassing chance to Duplicate Runic Monsters in Map',
            'Verisium Remnants have +(25—35)% chance to add an additional Runic Modifier in Map'
        ]
    },
    {
        id: 'delirium',
        name: 'Delirium',
        tradeType: 'Delirium Tablet',
        category: 'content',
        icon: './images/PrecursorTabletDelirium.webp',
        accent: '#56f0e5',
        accentRgb: '86, 240, 229',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACpWTy0oDQRBF_6XWQer9mF8RkWgmMBBicEZQwvy7jK4US3Hdp5uqe25fYV72y8sMwxWeLsv0dIYB5vHx5Xn_cBph3X2czzDcXmF5u4wwwP58gB0cp9MyPn8eTAcYYHy9nKbHabnZLtwzuhkiU8G6-5kQdETO6Amk8GRj6gjJkEB1xZaIEjLD5I5QUnaTlJYgDkdzQusICxXl0H5XSlfVaMcsS8ySbAFL4iLsozBD8uTs40wpUytzWO92cJjmTfEBhuP-NI_bpb-cRgSzZu_Ds5JcpNVB6puy9DYJ5SgTy23KZlNWpBTrw6JkKxXNVpgkmVNUXz4S4-CqkDZPDya0alexTCPW7K1LEKZ50IeRL__r_3okxc2I-oGE2cWooq26iGGpErVVpvByIq_-DXWLoqC2JmaEily__BeWSGZu9Ug5lyNiW4JCLBGj-J7tere-A6kFKzH2BAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACpWTy0oDQRBF_6XWQer9mF8RkWgmMBBicEZQwvy7jK4US3Hdp5uqe25fYV72y8sMwxWeLsv0dIYB5vHx5Xn_cBph3X2czzDcXmF5u4wwwP58gB0cp9MyPn8eTAcYYHy9nKbHabnZLtwzuhkiU8G6-5kQdETO6Amk8GRj6gjJkEB1xZaIEjLD5I5QUnaTlJYgDkdzQusICxXl0H5XSlfVaMcsS8ySbAFL4iLsozBD8uTs40wpUytzWO92cJjmTfEBhuP-NI_bpb-cRgSzZu_Ds5JcpNVB6puy9DYJ5SgTy23KZlNWpBTrw6JkKxXNVpgkmVNUXz4S4-CqkDZPDya0alexTCPW7K1LEKZ50IeRL__r_3okxc2I-oGE2cWooq26iGGpErVVpvByIq_-DXWLoqC2JmaEily__BeWSGZu9Ug5lyNiW4JCLBGj-J7tere-A6kFKzH2BAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            '(15—30)% increased Stack size of Simulacrum Splinters found in Map',
            'Delirium Fog in Map lasts (6—12) additional seconds before dissipating',
            'Delirium Fog in Map dissipates (30—20)% slower',
            'Delirium Fog in Map applies (15—30)% increased Deliriousness to Players',
            'Delirium Monsters in Map have (15—30)% increased Pack Size',
            'Delirium Fog in Map spawns (15—30)% increased Fracturing Mirrors',
            'Slaying Rare Monsters in Map pauses the Delirium Mirror Timer for (3—5) seconds',
            'Delirium Encounters in Map are (15—30)% more likely to spawn Unique Bosses',
            'Delirium Fog in Map spawns (12—26)% increased Mirror Shards'
        ]
    },
    {
        id: 'ritual',
        name: 'Ritual',
        tradeType: 'Ritual Tablet',
        category: 'content',
        icon: './images/PrecursorTabletRitual.webp',
        accent: '#ef4444',
        accentRgb: '239, 68, 68',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2T20oDUQxF_-U8F8k9O_MrIlJ1hIGixU5BKf13GX01gj5nnUOydnIZp3W_nk9juozX47q8voxpnObH89v-4TCP6-6rfhrT7WWsH8d5TGP_8jR243k5rPPbd2F5GtOY34-H5XFZb7YH90LhTiRc47r7mVAKIkH2BHEGxIU7QpGaZGHUElnK7gTpCGOTcIW2BEsGeTB5R3iamqT1szLCzLJtsxyEUrSAg6WYehXuxAFBrxNabl4e43q3MX_KMzNFDH0WgQKHahsFW2xxIVoLJlmujq3DZkoxYqj3ohjiZWpow1KwB2f1i8fqklKV2rqMFCavdhQHnMXQJ67JBI_kf6TBXikRvUkRCLmktSZZzaFe1ZrcvkBE65GFUrOsvZvSlGJF3wMph1n8dhdZDOP-tEy44MqgzePd9RMOR4tH0QQAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2T20oDUQxF_-U8F8k9O_MrIlJ1hIGixU5BKf13GX01gj5nnUOydnIZp3W_nk9juozX47q8voxpnObH89v-4TCP6-6rfhrT7WWsH8d5TGP_8jR243k5rPPbd2F5GtOY34-H5XFZb7YH90LhTiRc47r7mVAKIkH2BHEGxIU7QpGaZGHUElnK7gTpCGOTcIW2BEsGeTB5R3iamqT1szLCzLJtsxyEUrSAg6WYehXuxAFBrxNabl4e43q3MX_KMzNFDH0WgQKHahsFW2xxIVoLJlmujq3DZkoxYqj3ohjiZWpow1KwB2f1i8fqklKV2rqMFCavdhQHnMXQJ67JBI_kf6TBXikRvUkRCLmktSZZzaFe1ZrcvkBE65GFUrOsvZvSlGJF3wMph1n8dhdZDOP-tEy44MqgzePd9RMOR4tH0QQAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            'Monsters Sacrificed at Ritual Altars in Map grant (18—30)% increased Tribute',
            'Rerolling Favours at Ritual Altars in Map costs (30—20)% reduced Tribute',
            'Deferring Favours at Ritual Altars in Map costs (30—20)% reduced Tribute',
            'Favours Deferred at Ritual Altars in Map reappear (25—40)% sooner',
            'Ritual Altars in Map allow rerolling Favours (1—3) additional times',
            'Favours Rerolled at Ritual Altars in Map have (3—6)% chance to cost no Tribute',
            'Revived Monsters from Ritual Altars in Map have (35—70)% increased chance to be Magic',
            'Revived Monsters from Ritual Altars in Map have (25—40)% increased chance to be Rare',
            'Ritual Favours in Map have (35—70)% increased chance to be Omens'
        ]
    },
    {
        id: 'abyss',
        name: 'Abyss',
        tradeType: 'Abyss Tablet',
        category: 'content',
        icon: './images/PrecursorTabletAbyss.webp',
        accent: '#84cc16',
        accentRgb: '132, 204, 22',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Uy0rEQBBF_6XWQer9yK_IIONMhMCgg8mAMuTfJbq1Frru03Drnuq-w7Ie19sC4x3eruv89gojLNPp9n58vkywDd_nC4yPd1g_rxOMcHw9wwAv82Wd3n8O5jOMMH1cL_NpXh_2C0-MbobIVLANvxOCjsgZPYEUnmxMHSEZEqiu2BJRQmaY3BFKym6S0hLE4WhOaB1hoaIc2s9K6aoabcyyxCzJFrAkLsK-CjMkT86-zpQytTKH7bAzf_IZEcyavQvPSnKRVgWp77rS2xaUo0ws94TNlKxIKdYXRclWKpqtLEkyp6h-8UiMg6tC2i49mNCqHcUyjVizNy5BmOZB_7BRqi5I1OdTkUS1diPd1dE1-5UN5hQS7J-WFlJGadujsrkJJba2OAvFzKs1zpHFmqptUgpCRgxR2A4DnOdl_7rOML4cL8u0HbYvnQhN6OQEAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Uy0rEQBBF_6XWQer9yK_IIONMhMCgg8mAMuTfJbq1Frru03Drnuq-w7Ie19sC4x3eruv89gojLNPp9n58vkywDd_nC4yPd1g_rxOMcHw9wwAv82Wd3n8O5jOMMH1cL_NpXh_2C0-MbobIVLANvxOCjsgZPYEUnmxMHSEZEqiu2BJRQmaY3BFKym6S0hLE4WhOaB1hoaIc2s9K6aoabcyyxCzJFrAkLsK-CjMkT86-zpQytTKH7bAzf_IZEcyavQvPSnKRVgWp77rS2xaUo0ws94TNlKxIKdYXRclWKpqtLEkyp6h-8UiMg6tC2i49mNCqHcUyjVizNy5BmOZB_7BRqi5I1OdTkUS1diPd1dE1-5UN5hQS7J-WFlJGadujsrkJJba2OAvFzKs1zpHFmqptUgpCRgxR2A4DnOdl_7rOML4cL8u0HbYvnQhN6OQEAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            'Abysses in Map spawn (20—30)% increased Monsters',
            '(2—3) additional Rare Monsters are spawned from Abysses in Map',
            'Abyssal Monsters have (8—12)% increased Effectiveness for each closed Pit, up to 100%',
            'Abysses in Map have (10—20)% increased chance to lead to an Abyssal Depths',
            'Map contains 1 additional Abysses',
            'Abyss Pits in Map are twice as likely to have Rewards',
            'Map has (20—40)% chance to contain four additional Abysses',
            '(20—30)% increased chance for Abyssal monsters in Map to have Abyssal Modifiers',
            '(20—30)% increased chance for Desecrated Currency from Abysses in Map'
        ]
    },
    {
        id: 'temple',
        name: 'Temple',
        tradeType: 'Temple Tablet',
        category: 'content',
        icon: './images/PrecursorTabletIncursion.webp',
        accent: '#f97316',
        accentRgb: '249, 115, 22',
        baseUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Uy0rEQBBF_6XWQer9yK_IIONMhMCgg8mAMuTfJbq1Frqu082te5q-w7Ie19sC4x3eruv89gojLNPp9n58vkywDd_zBcbHO6yf1wlGOL6eYYCX-bJO7z-D-QwjTB_Xy3ya14f9wBOjmyEyFWzD74SgI3JGTyCFJxtTR0iGBKortkSUkBkmd4SSspuktARxOJoTWkdYqCiH9rtSuqpGG7MsMUuyBSyJi7CvwgzJk7OvM6VMrcxhO-zMn3xGBLNm78KzklykVUHqu670tgXlKBPLPWGzJStSivVFUbKVimYrS5LMKap_eCTGwVUhbZceTGjVrmKZRqzZG5cgTPOgf9jIQlQsbXsisYqwyl6XsFdK75NKMUKzv0JKgovE2xhspCqlzLAdBjjPy_6rnGF8OV6WaTtsX1K3I5h_BAAA',
        modsUrl: 'https://pathofexile2.com/trade/search/poe2/Conquerors%20of%20Wraeclast/H4sIAAAAAAAACp2Uy0rEQBBF_6XWQer9yK_IIONMhMCgg8mAMuTfJbq1Frqu082te5q-w7Ie19sC4x3eruv89gojLNPp9n58vkywDd_zBcbHO6yf1wlGOL6eYYCX-bJO7z-D-QwjTB_Xy3ya14f9wBOjmyEyFWzD74SgI3JGTyCFJxtTR0iGBKortkSUkBkmd4SSspuktARxOJoTWkdYqCiH9rtSuqpGG7MsMUuyBSyJi7CvwgzJk7OvM6VMrcxhO-zMn3xGBLNm78KzklykVUHqu670tgXlKBPLPWGzJStSivVFUbKVimYrS5LMKap_eCTGwVUhbZceTGjVrmKZRqzZG5cgTPOgf9jIQlQsbXsisYqwyl6XsFdK75NKMUKzv0JKgovE2xhspCqlzLAdBjjPy_6rnGF8OV6WaTtsX1K3I5h_BAAA',
        prefixes: SHARED_PREFIXES,
        suffixes: [
            ...SHARED_SUFFIXES,
            '(10—30)% increased Pack Size for Monsters around Vaal Beacons in Map',
            '1 extra packs of Monsters around Vaal Beacons in Map',
            '(25—50)% increased chance Vaal Beacons summon additional Monsters in Map',
            '(5—10)% chance to gain an additional Crystal from Vaal Beacons in Map',
            '(10—25)% chance to add a Vaal Beacon Unique Monster to the Map',
            '(30—60)% increased chance Vaal Beacon Chests are Rare in Map'
        ]
    }
];

/* =========================================================
   4. Unique Tablets Data (10 Unique Tablets from PoE2DB)
   ========================================================= */
const UNIQUE_TABLETS = [
    {
        id: 'unique_the_grand_project',
        isUnique: true,
        name: 'The Grand Project',
        tradeType: 'Irradiated Tablet',
        baseShort: 'Irradiated',
        icon: './images/PrecursorTabletGenericUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '1 use remaining',
        implicit: 'Adds Irradiated to a Map',
        mods: [
            'Can only be applied to Precursor Tower Maps',
            'Completing the Tower makes all nearby Maps accessible'
        ]
    },
    {
        id: 'unique_visions_of_paradise',
        isUnique: true,
        name: 'Visions of Paradise',
        tradeType: 'Irradiated Tablet',
        baseShort: 'Irradiated',
        icon: './images/PrecursorTabletGenericUnique3.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '1 use remaining',
        implicit: 'Adds Irradiated to a Map',
        mods: [
            'If Map was not previously Irradiated, completing Map adds Irradiation instead'
        ]
    },
    {
        id: 'unique_mastered_domain',
        isUnique: true,
        name: 'Mastered Domain',
        tradeType: 'Irradiated Tablet',
        baseShort: 'Irradiated',
        icon: './images/PrecursorTabletMasteredDomain.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '1 use remaining',
        implicit: 'Adds Irradiated to a Map',
        mods: [
            'Map also counts as a Water Map'
        ]
    },
    {
        id: 'unique_anoint_in_blood',
        isUnique: true,
        name: 'Anoint in Blood',
        tradeType: 'Irradiated Tablet',
        baseShort: 'Irradiated',
        icon: './images/PrecursorTabletVampireUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '3 uses remaining',
        implicit: 'Adds Irradiated to a Map',
        mods: [
            'Cannot be applied to Hunting Grounds',
            'Map contains Xilozoma, the Maw-Beast and many packs of beasts infused with the elements'
        ]
    },
    {
        id: 'unique_season_of_the_hunt',
        isUnique: true,
        name: 'Season of the Hunt',
        tradeType: 'Overseer Tablet',
        baseShort: 'Overseer',
        icon: './images/PrecursorTabletOverseerUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '5 uses remaining',
        implicit: 'Empowers the Map Boss of a Map',
        mods: [
            'Map Bosses are Hunted by Azmeri Spirits'
        ]
    },
    {
        id: 'unique_cruel_hegemony',
        isUnique: true,
        name: 'Cruel Hegemony',
        tradeType: 'Overseer Tablet',
        baseShort: 'Overseer',
        icon: './images/PrecursorTabletOverseerUnique2.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '5 uses remaining',
        implicit: 'Empowers the Map Boss of a Map',
        mods: [
            'Map Bosses have 1 additional Modifiers'
        ]
    },
    {
        id: 'unique_wraeclast_besieged',
        isUnique: true,
        name: 'Wraeclast Besieged',
        tradeType: 'Breach Tablet',
        baseShort: 'Breach',
        icon: './images/PrecursorTabletBreachUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '5 uses remaining',
        implicit: 'Adds an Otherworldy Breach to a Map',
        mods: [
            'Breach Hives in Map have (2—5) additional waves of Hiveborn Monsters',
            'Breaches in Map have (20—-10)% reduced Pack Size',
            'Unstable Breaches in Map take 120 additional seconds to collapse after timer is filled',
            'Unstable Breaches in Map spawn (2—5) additional Rare Monsters when Stabilised'
        ]
    },
    {
        id: 'unique_clear_skies',
        isUnique: true,
        name: 'Clear Skies',
        tradeType: 'Delirium Tablet',
        baseShort: 'Delirium',
        icon: './images/PrecursorTabletDeliriumUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '5 uses remaining',
        implicit: 'Adds a Mirror of Delirium to a Map',
        mods: [
            'Delirium Fog in your Maps never dissipates',
            'Delirium Fog in Map applies (10—-10)% reduced Deliriousness to Players'
        ]
    },
    {
        id: 'unique_freedom_of_faith',
        isUnique: true,
        name: 'Freedom of Faith',
        tradeType: 'Ritual Tablet',
        baseShort: 'Ritual',
        icon: './images/PrecursorTabletRitualUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '5 uses remaining',
        implicit: 'Adds Ritual Altars to a Map',
        mods: [
            'Favours at Ritual Altars in Area costs (10—15)% increased Tribute',
            'Can Reroll Favours at Ritual Altars in your Maps twice as many times'
        ]
    },
    {
        id: 'unique_unforeseen_consequences',
        isUnique: true,
        name: 'Unforeseen Consequences',
        tradeType: 'Abyss Tablet',
        baseShort: 'Abyss',
        icon: './images/PrecursorTabletAbyssUnique1.webp',
        accent: '#f59e0b',
        accentRgb: '245, 158, 11',
        uses: '1 use remaining',
        implicit: 'Adds Abysses to a Map',
        mods: [
            'Map contains (14—18) additional Abysses',
            'Map is overrun by the Abyssal'
        ]
    }
];
