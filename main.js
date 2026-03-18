const elements = [
    {
        symbol: "H", name: "Hydrogen", number: 1, mass: 1.008, category: "nonmetal", period: 1, group: 1,
        ie: 1312, en: 2.20, ea: 72.8, ar: 37, mp: -259.16, bp: -252.87,
        config: "1s¹", oxidation: [1, -1], density: 0.09
    },
    {
        symbol: "He", name: "Helium", number: 2, mass: 4.003, category: "noble-gas", period: 1, group: 18,
        ie: 2372, en: null, ea: 0, ar: 32, mp: -272.20, bp: -268.93,
        config: "1s²", oxidation: [0], density: 0.18
    },
    {
        symbol: "Li", name: "Lithium", number: 3, mass: 6.941, category: "alkali-metal", period: 2, group: 1,
        ie: 520, en: 0.98, ea: 59.6, ar: 152, mp: 180.54, bp: 1342,
        config: "[He] 2s¹", oxidation: [1], density: 0.53
    },
    {
        symbol: "Be", name: "Beryllium", number: 4, mass: 9.012, category: "alkaline-earth", period: 2, group: 2,
        ie: 899, en: 1.57, ea: 0, ar: 112, mp: 1287, bp: 2470,
        config: "[He] 2s²", oxidation: [2], density: 1.85
    },
    {
        symbol: "B", name: "Boron", number: 5, mass: 10.81, category: "metalloid", period: 2, group: 13,
        ie: 801, en: 2.04, ea: 26.7, ar: 82, mp: 2075, bp: 4000,
        config: "[He] 2s² 2p¹", oxidation: [3], density: 2.34
    },
    {
        symbol: "C", name: "Carbon", number: 6, mass: 12.01, category: "nonmetal", period: 2, group: 14,
        ie: 1086, en: 2.55, ea: 153.9, ar: 77, mp: 3550, bp: 4827,
        config: "[He] 2s² 2p²", oxidation: [4, 2, -4], density: 2.26
    },
    {
        symbol: "N", name: "Nitrogen", number: 7, mass: 14.01, category: "nonmetal", period: 2, group: 15,
        ie: 1402, en: 3.04, ea: 7, ar: 75, mp: -210.00, bp: -195.79,
        config: "[He] 2s² 2p³", oxidation: [5, 4, 3, 2, -3], density: 1.25
    },
    {
        symbol: "O", name: "Oxygen", number: 8, mass: 16.00, category: "nonmetal", period: 2, group: 16,
        ie: 1314, en: 3.44, ea: 141, ar: 73, mp: -218.79, bp: -182.96,
        config: "[He] 2s² 2p⁴", oxidation: [-2], density: 1.43
    },
    {
        symbol: "F", name: "Fluorine", number: 9, mass: 19.00, category: "halogen", period: 2, group: 17,
        ie: 1681, en: 3.98, ea: 328, ar: 71, mp: -219.62, bp: -188.12,
        config: "[He] 2s² 2p⁵", oxidation: [-1], density: 1.70
    },
    {
        symbol: "Ne", name: "Neon", number: 10, mass: 20.18, category: "noble-gas", period: 2, group: 18,
        ie: 2081, en: null, ea: 0, ar: 69, mp: -248.59, bp: -246.08,
        config: "[He] 2s² 2p⁶", oxidation: [0], density: 0.90
    },
    {
        symbol: "Na", name: "Sodium", number: 11, mass: 22.99, category: "alkali-metal", period: 3, group: 1,
        ie: 496, en: 0.93, ea: 52.8, ar: 186, mp: 97.72, bp: 883,
        config: "[Ne] 3s¹", oxidation: [1], density: 0.97
    },
    {
        symbol: "Mg", name: "Magnesium", number: 12, mass: 24.31, category: "alkaline-earth", period: 3, group: 2,
        ie: 738, en: 1.31, ea: 0, ar: 160, mp: 650, bp: 1090,
        config: "[Ne] 3s²", oxidation: [2], density: 1.74
    },
    {
        symbol: "Al", name: "Aluminum", number: 13, mass: 26.98, category: "post-transition", period: 3, group: 13,
        ie: 578, en: 1.61, ea: 42.5, ar: 143, mp: 660.32, bp: 2519,
        config: "[Ne] 3s² 3p¹", oxidation: [3], density: 2.70
    },
    {
        symbol: "Si", name: "Silicon", number: 14, mass: 28.09, category: "metalloid", period: 3, group: 14,
        ie: 787, en: 1.90, ea: 133.6, ar: 118, mp: 1414, bp: 3265,
        config: "[Ne] 3s² 3p²", oxidation: [4, -4], density: 2.33
    },
    {
        symbol: "P", name: "Phosphorus", number: 15, mass: 30.97, category: "nonmetal", period: 3, group: 15,
        ie: 1012, en: 2.19, ea: 72, ar: 110, mp: 44.15, bp: 280.5,
        config: "[Ne] 3s² 3p³", oxidation: [5, 3, -3], density: 1.82
    },
    {
        symbol: "S", name: "Sulfur", number: 16, mass: 32.07, category: "nonmetal", period: 3, group: 16,
        ie: 1000, en: 2.58, ea: 200, ar: 104, mp: 115.21, bp: 444.6,
        config: "[Ne] 3s² 3p⁴", oxidation: [6, 4, -2], density: 2.07
    },
    {
        symbol: "Cl", name: "Chlorine", number: 17, mass: 35.45, category: "halogen", period: 3, group: 17,
        ie: 1251, en: 3.16, ea: 349, ar: 99, mp: -101.5, bp: -34.04,
        config: "[Ne] 3s² 3p⁵", oxidation: [7, 5, 3, 1, -1], density: 3.21
    },
    {
        symbol: "Ar", name: "Argon", number: 18, mass: 39.95, category: "noble-gas", period: 3, group: 18,
        ie: 1521, en: null, ea: 0, ar: 97, mp: -189.35, bp: -185.85,
        config: "[Ne] 3s² 3p⁶", oxidation: [0], density: 1.78
    },
    {
        symbol: "K", name: "Potassium", number: 19, mass: 39.10, category: "alkali-metal", period: 4, group: 1,
        ie: 419, en: 0.82, ea: 48.4, ar: 227, mp: 63.38, bp: 759,
        config: "[Ar] 4s¹", oxidation: [1], density: 0.86
    },
    {
        symbol: "Ca", name: "Calcium", number: 20, mass: 40.08, category: "alkaline-earth", period: 4, group: 2,
        ie: 590, en: 1.00, ea: 2.37, ar: 197, mp: 842, bp: 1484,
        config: "[Ar] 4s²", oxidation: [2], density: 1.55
    },
    {
        symbol: "Sc", name: "Scandium", number: 21, mass: 44.96, category: "transition-metal", period: 4, group: 3,
        ie: 633, en: 1.36, ea: 18, ar: 162, mp: 1541, bp: 2836,
        config: "[Ar] 3d¹ 4s²", oxidation: [3], density: 2.99
    },
    {
        symbol: "Ti", name: "Titanium", number: 22, mass: 47.87, category: "transition-metal", period: 4, group: 4,
        ie: 658, en: 1.54, ea: 7.6, ar: 147, mp: 1668, bp: 3287,
        config: "[Ar] 3d² 4s²", oxidation: [4, 3, 2], density: 4.51
    },
    {
        symbol: "V", name: "Vanadium", number: 23, mass: 50.94, category: "transition-metal", period: 4, group: 5,
        ie: 650, en: 1.63, ea: 50.6, ar: 134, mp: 1910, bp: 3407,
        config: "[Ar] 3d³ 4s²", oxidation: [5, 4, 3, 2], density: 6.11
    },
    {
        symbol: "Cr", name: "Chromium", number: 24, mass: 52.00, category: "transition-metal", period: 4, group: 6,
        ie: 653, en: 1.66, ea: 64.3, ar: 128, mp: 1907, bp: 2671,
        config: "[Ar] 3d⁵ 4s¹", oxidation: [6, 3, 2], density: 7.19
    },
    {
        symbol: "Mn", name: "Manganese", number: 25, mass: 54.94, category: "transition-metal", period: 4, group: 7,
        ie: 717, en: 1.55, ea: 0, ar: 127, mp: 1246, bp: 2061,
        config: "[Ar] 3d⁵ 4s²", oxidation: [7, 4, 2], density: 7.43
    },
    {
        symbol: "Fe", name: "Iron", number: 26, mass: 55.85, category: "transition-metal", period: 4, group: 8,
        ie: 763, en: 1.83, ea: 15.7, ar: 126, mp: 1538, bp: 2862,
        config: "[Ar] 3d⁶ 4s²", oxidation: [3, 2], density: 7.87
    },
    {
        symbol: "Co", name: "Cobalt", number: 27, mass: 58.93, category: "transition-metal", period: 4, group: 9,
        ie: 760, en: 1.88, ea: 63.7, ar: 125, mp: 1495, bp: 2927,
        config: "[Ar] 3d⁷ 4s²", oxidation: [3, 2], density: 8.90
    },
    {
        symbol: "Ni", name: "Nickel", number: 28, mass: 58.69, category: "transition-metal", period: 4, group: 10,
        ie: 737, en: 1.91, ea: 112, ar: 124, mp: 1455, bp: 2913,
        config: "[Ar] 3d⁸ 4s²", oxidation: [2], density: 8.91
    },
    {
        symbol: "Cu", name: "Copper", number: 29, mass: 63.55, category: "transition-metal", period: 4, group: 11,
        ie: 746, en: 1.90, ea: 118, ar: 128, mp: 1084.62, bp: 2562,
        config: "[Ar] 3d¹⁰ 4s¹", oxidation: [2, 1], density: 8.96
    },
    {
        symbol: "Zn", name: "Zinc", number: 30, mass: 65.39, category: "transition-metal", period: 4, group: 12,
        ie: 906, en: 1.65, ea: 0, ar: 134, mp: 419.53, bp: 907,
        config: "[Ar] 3d¹⁰ 4s²", oxidation: [2], density: 7.13
    },
    {
        symbol: "Ga", name: "Gallium", number: 31, mass: 69.72, category: "post-transition", period: 4, group: 13,
        ie: 579, en: 1.81, ea: 28.9, ar: 135, mp: 29.76, bp: 2204,
        config: "[Ar] 3d¹⁰ 4s² 4p¹", oxidation: [3], density: 5.91
    },
    {
        symbol: "Ge", name: "Germanium", number: 32, mass: 72.64, category: "metalloid", period: 4, group: 14,
        ie: 762, en: 2.01, ea: 119, ar: 122, mp: 938.25, bp: 2833,
        config: "[Ar] 3d¹⁰ 4s² 4p²", oxidation: [4, 2], density: 5.32
    },
    {
        symbol: "As", name: "Arsenic", number: 33, mass: 74.92, category: "metalloid", period: 4, group: 15,
        ie: 947, en: 2.18, ea: 78, ar: 121, mp: 817, bp: 614,
        config: "[Ar] 3d¹⁰ 4s² 4p³", oxidation: [5, 3, -3], density: 5.73
    },
    {
        symbol: "Se", name: "Selenium", number: 34, mass: 78.96, category: "nonmetal", period: 4, group: 16,
        ie: 941, en: 2.55, ea: 195, ar: 119, mp: 221, bp: 685,
        config: "[Ar] 3d¹⁰ 4s² 4p⁴", oxidation: [6, 4, -2], density: 4.81
    },
    {
        symbol: "Br", name: "Bromine", number: 35, mass: 79.90, category: "halogen", period: 4, group: 17,
        ie: 1140, en: 2.96, ea: 324.6, ar: 114, mp: -7.2, bp: 58.8,
        config: "[Ar] 3d¹⁰ 4s² 4p⁵", oxidation: [5, 3, 1, -1], density: 3.12
    },
    {
        symbol: "Kr", name: "Krypton", number: 36, mass: 83.80, category: "noble-gas", period: 4, group: 18,
        ie: 1351, en: 3.00, ea: 0, ar: 110, mp: -157.36, bp: -153.22,
        config: "[Ar] 3d¹⁰ 4s² 4p⁶", oxidation: [0], density: 3.75
    },
    {
        symbol: "Rb", name: "Rubidium", number: 37, mass: 85.47, category: "alkali-metal", period: 5, group: 1,
        ie: 403, en: 0.82, ea: 46.9, ar: 248, mp: 39.31, bp: 688,
        config: "[Kr] 5s¹", oxidation: [1], density: 1.53
    },
    {
        symbol: "Sr", name: "Strontium", number: 38, mass: 87.62, category: "alkaline-earth", period: 5, group: 2,
        ie: 550, en: 0.95, ea: 5.03, ar: 215, mp: 777, bp: 1382,
        config: "[Kr] 5s²", oxidation: [2], density: 2.64
    },
    {
        symbol: "Y", name: "Yttrium", number: 39, mass: 88.91, category: "transition-metal", period: 5, group: 3,
        ie: 600, en: 1.22, ea: 29.6, ar: 180, mp: 1526, bp: 3345,
        config: "[Kr] 4d¹ 5s²", oxidation: [3], density: 4.47
    },
    {
        symbol: "Zr", name: "Zirconium", number: 40, mass: 91.22, category: "transition-metal", period: 5, group: 4,
        ie: 640, en: 1.33, ea: 41.1, ar: 160, mp: 1855, bp: 4409,
        config: "[Kr] 4d² 5s²", oxidation: [4], density: 6.51
    },
    {
        symbol: "Nb", name: "Niobium", number: 41, mass: 92.91, category: "transition-metal", period: 5, group: 5,
        ie: 652, en: 1.6, ea: 86.1, ar: 146, mp: 2477, bp: 4744,
        config: "[Kr] 4d⁴ 5s¹", oxidation: [5, 3], density: 8.57
    },
    {
        symbol: "Mo", name: "Molybdenum", number: 42, mass: 95.94, category: "transition-metal", period: 5, group: 6,
        ie: 684, en: 2.16, ea: 71.9, ar: 139, mp: 2623, bp: 4639,
        config: "[Kr] 4d⁵ 5s¹", oxidation: [6, 4], density: 10.22
    },
    {
        symbol: "Tc", name: "Technetium", number: 43, mass: 98, category: "transition-metal", period: 5, group: 7,
        ie: 702, en: 1.9, ea: 53, ar: 136, mp: 2157, bp: 4265,
        config: "[Kr] 4d⁵ 5s²", oxidation: [7, 4], density: 11.5
    },
    {
        symbol: "Ru", name: "Ruthenium", number: 44, mass: 101.07, category: "transition-metal", period: 5, group: 8,
        ie: 710, en: 2.2, ea: 101.3, ar: 134, mp: 2334, bp: 4150,
        config: "[Kr] 4d⁷ 5s¹", oxidation: [4, 3], density: 12.37
    },
    {
        symbol: "Rh", name: "Rhodium", number: 45, mass: 102.91, category: "transition-metal", period: 5, group: 9,
        ie: 720, en: 2.28, ea: 110, ar: 134, mp: 1964, bp: 3695,
        config: "[Kr] 4d⁸ 5s¹", oxidation: [3], density: 12.41
    },
    {
        symbol: "Pd", name: "Palladium", number: 46, mass: 106.42, category: "transition-metal", period: 5, group: 10,
        ie: 804, en: 2.20, ea: 54.2, ar: 137, mp: 1554.9, bp: 2963,
        config: "[Kr] 4d¹⁰", oxidation: [2, 4], density: 12.02
    },
    {
        symbol: "Ag", name: "Silver", number: 47, mass: 107.87, category: "transition-metal", period: 5, group: 11,
        ie: 731, en: 1.93, ea: 125.6, ar: 144, mp: 961.78, bp: 2162,
        config: "[Kr] 4d¹⁰ 5s¹", oxidation: [1], density: 10.49
    },
    {
        symbol: "Cd", name: "Cadmium", number: 48, mass: 112.41, category: "transition-metal", period: 5, group: 12,
        ie: 868, en: 1.69, ea: 0, ar: 151, mp: 321.07, bp: 767,
        config: "[Kr] 4d¹⁰ 5s²", oxidation: [2], density: 8.65
    },
    {
        symbol: "In", name: "Indium", number: 49, mass: 114.82, category: "post-transition", period: 5, group: 13,
        ie: 558, en: 1.78, ea: 28.9, ar: 167, mp: 156.60, bp: 2072,
        config: "[Kr] 4d¹⁰ 5s² 5p¹", oxidation: [3], density: 7.31
    },
    {
        symbol: "Sn", name: "Tin", number: 50, mass: 118.71, category: "post-transition", period: 5, group: 14,
        ie: 709, en: 1.96, ea: 107.3, ar: 162, mp: 231.93, bp: 2602,
        config: "[Kr] 4d¹⁰ 5s² 5p²", oxidation: [4, 2], density: 7.31
    },
    {
        symbol: "Sb", name: "Antimony", number: 51, mass: 121.76, category: "metalloid", period: 5, group: 15,
        ie: 834, en: 2.05, ea: 103.2, ar: 159, mp: 630.63, bp: 1587,
        config: "[Kr] 4d¹⁰ 5s² 5p³", oxidation: [5, 3, -3], density: 6.68
    },
    {
        symbol: "Te", name: "Tellurium", number: 52, mass: 127.60, category: "metalloid", period: 5, group: 16,
        ie: 869, en: 2.1, ea: 190.2, ar: 142, mp: 449.51, bp: 988,
        config: "[Kr] 4d¹⁰ 5s² 5p⁴", oxidation: [6, 4, -2], density: 6.24
    },
    {
        symbol: "I", name: "Iodine", number: 53, mass: 126.90, category: "halogen", period: 5, group: 17,
        ie: 1008, en: 2.66, ea: 295.2, ar: 133, mp: 113.7, bp: 184.3,
        config: "[Kr] 4d¹⁰ 5s² 5p⁵", oxidation: [7, 5, 1, -1], density: 4.93
    },
    {
        symbol: "Xe", name: "Xenon", number: 54, mass: 131.29, category: "noble-gas", period: 5, group: 18,
        ie: 1170, en: 2.60, ea: 0, ar: 130, mp: -111.7, bp: -108.0,
        config: "[Kr] 4d¹⁰ 5s² 5p⁶", oxidation: [0], density: 5.89
    },
    {
        symbol: "Cs", name: "Cesium", number: 55, mass: 132.91, category: "alkali-metal", period: 6, group: 1,
        ie: 376, en: 0.79, ea: 45.5, ar: 265, mp: 28.44, bp: 671, config: "[Xe] 6s¹", oxidation: [1], density: 1.87
    },
    {
        symbol: "Ba", name: "Barium", number: 56, mass: 137.33, category: "alkaline-earth", period: 6, group: 2,
        ie: 503, en: 0.89, ea: 13.95, ar: 222, mp: 727, bp: 1845, config: "[Xe] 6s²", oxidation: [2], density: 3.51
    },
    {
        symbol: "La", name: "Lanthanum", number: 57, mass: 138.91, category: "lanthanide", period: 6, group: 3,
        ie: 538, en: 1.10, ea: 48, ar: 187, mp: 920, bp: 3464, config: "[Xe] 5d¹ 6s²", oxidation: [3], density: 6.15
    },
    {
        symbol: "Ce", name: "Cerium", number: 58, mass: 140.12, category: "lanthanide", period: 6, group: null,
        ie: 534, en: 1.12, ea: 50, ar: 182, mp: 798, bp: 3443, config: "[Xe] 4f¹ 5d¹ 6s²", oxidation: [4, 3], density: 6.77
    },
    {
        symbol: "Pr", name: "Praseodymium", number: 59, mass: 140.91, category: "lanthanide", period: 6, group: null,
        ie: 527, en: 1.13, ea: 50, ar: 182, mp: 931, bp: 3520, config: "[Xe] 4f³ 6s²", oxidation: [4, 3], density: 6.77
    },
    {
        symbol: "Nd", name: "Neodymium", number: 60, mass: 144.24, category: "lanthanide", period: 6, group: null,
        ie: 533, en: 1.14, ea: 50, ar: 181, mp: 1021, bp: 3074, config: "[Xe] 4f⁴ 6s²", oxidation: [3], density: 7.01
    },
    {
        symbol: "Pm", name: "Promethium", number: 61, mass: 145, category: "lanthanide", period: 6, group: null,
        ie: 540, en: 1.13, ea: 50, ar: 183, mp: 1042, bp: 3000, config: "[Xe] 4f⁵ 6s²", oxidation: [3], density: 7.26
    },
    {
        symbol: "Sm", name: "Samarium", number: 62, mass: 150.36, category: "lanthanide", period: 6, group: null,
        ie: 545, en: 1.17, ea: 50, ar: 180, mp: 1074, bp: 1794, config: "[Xe] 4f⁶ 6s²", oxidation: [3, 2], density: 7.52
    },
    {
        symbol: "Eu", name: "Europium", number: 63, mass: 151.96, category: "lanthanide", period: 6, group: null,
        ie: 547, en: 1.20, ea: 50, ar: 180, mp: 822, bp: 1529, config: "[Xe] 4f⁷ 6s²", oxidation: [3, 2], density: 5.24
    },
    {
        symbol: "Gd", name: "Gadolinium", number: 64, mass: 157.25, category: "lanthanide", period: 6, group: null,
        ie: 593, en: 1.20, ea: 50, ar: 180, mp: 1313, bp: 3273, config: "[Xe] 4f⁷ 5d¹ 6s²", oxidation: [3], density: 7.90
    },
    {
        symbol: "Tb", name: "Terbium", number: 65, mass: 158.93, category: "lanthanide", period: 6, group: null,
        ie: 566, en: 1.20, ea: 50, ar: 177, mp: 1356, bp: 3230, config: "[Xe] 4f⁹ 6s²", oxidation: [4, 3], density: 8.23
    },
    {
        symbol: "Dy", name: "Dysprosium", number: 66, mass: 162.50, category: "lanthanide", period: 6, group: null,
        ie: 573, en: 1.22, ea: 50, ar: 178, mp: 1412, bp: 2567, config: "[Xe] 4f¹⁰ 6s²", oxidation: [3], density: 8.55
    },
    {
        symbol: "Ho", name: "Holmium", number: 67, mass: 164.93, category: "lanthanide", period: 6, group: null,
        ie: 581, en: 1.23, ea: 50, ar: 176, mp: 1474, bp: 2700, config: "[Xe] 4f¹¹ 6s²", oxidation: [3], density: 8.80
    },
    {
        symbol: "Er", name: "Erbium", number: 68, mass: 167.26, category: "lanthanide", period: 6, group: null,
        ie: 589, en: 1.24, ea: 50, ar: 176, mp: 1529, bp: 2868, config: "[Xe] 4f¹² 6s²", oxidation: [3], density: 9.07
    },
    {
        symbol: "Tm", name: "Thulium", number: 69, mass: 168.93, category: "lanthanide", period: 6, group: null,
        ie: 597, en: 1.25, ea: 50, ar: 176, mp: 1545, bp: 1950, config: "[Xe] 4f¹³ 6s²", oxidation: [3, 2], density: 9.32
    },
    {
        symbol: "Yb", name: "Ytterbium", number: 70, mass: 173.05, category: "lanthanide", period: 6, group: null,
        ie: 603, en: 1.10, ea: 50, ar: 176, mp: 819, bp: 1196, config: "[Xe] 4f¹⁴ 6s²", oxidation: [3, 2], density: 6.90
    },
    {
        symbol: "Lu", name: "Lutetium", number: 71, mass: 174.97, category: "lanthanide", period: 6, group: null,
        ie: 524, en: 1.27, ea: 50, ar: 174, mp: 1663, bp: 3402, config: "[Xe] 4f¹⁴ 5d¹ 6s²", oxidation: [3], density: 9.84
    },
    {
        symbol: "Hf", name: "Hafnium", number: 72, mass: 178.49, category: "transition-metal", period: 6, group: 4,
        ie: 659, en: 1.3, ea: 0, ar: 159, mp: 2233, bp: 4603, config: "[Xe] 4f¹⁴ 5d² 6s²", oxidation: [4], density: 13.31
    },
    {
        symbol: "Ta", name: "Tantalum", number: 73, mass: 180.95, category: "transition-metal", period: 6, group: 5,
        ie: 761, en: 1.5, ea: 31, ar: 146, mp: 3017, bp: 5458, config: "[Xe] 4f¹⁴ 5d³ 6s²", oxidation: [5], density: 16.65
    },
    {
        symbol: "W", name: "Tungsten", number: 74, mass: 183.84, category: "transition-metal", period: 6, group: 6,
        ie: 770, en: 2.36, ea: 78.6, ar: 139, mp: 3422, bp: 5555, config: "[Xe] 4f¹⁴ 5d⁴ 6s²", oxidation: [6, 4], density: 19.25
    },
    {
        symbol: "Re", name: "Rhenium", number: 75, mass: 186.21, category: "transition-metal", period: 6, group: 7,
        ie: 760, en: 1.9, ea: 14.5, ar: 137, mp: 3186, bp: 5596, config: "[Xe] 4f¹⁴ 5d⁵ 6s²", oxidation: [7, 4], density: 21.02
    },
    {
        symbol: "Os", name: "Osmium", number: 76, mass: 190.23, category: "transition-metal", period: 6, group: 8,
        ie: 840, en: 2.2, ea: 106.1, ar: 135, mp: 3033, bp: 5012, config: "[Xe] 4f¹⁴ 5d⁶ 6s²", oxidation: [4, 3], density: 22.59
    },
    {
        symbol: "Ir", name: "Iridium", number: 77, mass: 192.22, category: "transition-metal", period: 6, group: 9,
        ie: 880, en: 2.20, ea: 151, ar: 136, mp: 2446, bp: 4428, config: "[Xe] 4f¹⁴ 5d⁷ 6s²", oxidation: [4, 3], density: 22.56
    },
    {
        symbol: "Pt", name: "Platinum", number: 78, mass: 195.08, category: "transition-metal", period: 6, group: 10,
        ie: 870, en: 2.28, ea: 205.3, ar: 139, mp: 1768.3, bp: 3825, config: "[Xe] 4f¹⁴ 5d⁹ 6s¹", oxidation: [4, 2], density: 21.45
    },
    {
        symbol: "Au", name: "Gold", number: 79, mass: 196.97, category: "transition-metal", period: 6, group: 11,
        ie: 890, en: 2.54, ea: 222.8, ar: 144, mp: 1064.18, bp: 2856, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", oxidation: [3, 1], density: 19.3
    },
    {
        symbol: "Hg", name: "Mercury", number: 80, mass: 200.59, category: "transition-metal", period: 6, group: 12,
        ie: 1007, en: 2.00, ea: 0, ar: 151, mp: -38.83, bp: 356.73, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s²", oxidation: [2, 1], density: 13.53
    },
    {
        symbol: "Tl", name: "Thallium", number: 81, mass: 204.38, category: "post-transition", period: 6, group: 13,
        ie: 589, en: 1.62, ea: 19.2, ar: 170, mp: 304, bp: 1473, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", oxidation: [3, 1], density: 11.85
    },
    {
        symbol: "Pb", name: "Lead", number: 82, mass: 207.2, category: "post-transition", period: 6, group: 14,
        ie: 716, en: 2.33, ea: 35.1, ar: 175, mp: 327.46, bp: 1749, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", oxidation: [4, 2], density: 11.34
    },
    {
        symbol: "Bi", name: "Bismuth", number: 83, mass: 208.98, category: "post-transition", period: 6, group: 15,
        ie: 703, en: 2.02, ea: 91.2, ar: 160, mp: 271.3, bp: 1564, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", oxidation: [5, 3], density: 9.78
    },
    {
        symbol: "Po", name: "Polonium", number: 84, mass: 209, category: "metalloid", period: 6, group: 16,
        ie: 812, en: 2.0, ea: 183.3, ar: 190, mp: 254, bp: 962, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", oxidation: [4, 2, -2], density: 9.32
    },
    {
        symbol: "At", name: "Astatine", number: 85, mass: 210, category: "halogen", period: 6, group: 17,
        ie: 920, en: 2.2, ea: 270.1, ar: null, mp: 302, bp: 337, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", oxidation: [7, 5, 1, -1], density: 7
    },
    {
        symbol: "Rn", name: "Radon", number: 86, mass: 222, category: "noble-gas", period: 6, group: 18,
        ie: 1037, en: null, ea: 0, ar: 220, mp: -71, bp: -61.7, config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", oxidation: [0], density: 9.73
    },
    {
        symbol: "Fr", name: "Francium", number: 87, mass: 223, category: "alkali-metal", period: 7, group: 1,
        ie: 380, en: 0.7, ea: 46.89, ar: 270, mp: 27, bp: 677, config: "[Rn] 7s¹", oxidation: [1], density: 1.87
    },
    {
        symbol: "Ra", name: "Radium", number: 88, mass: 226, category: "alkaline-earth", period: 7, group: 2,
        ie: 509, en: 0.9, ea: 9.65, ar: 220, mp: 696, bp: 1737, config: "[Rn] 7s²", oxidation: [2], density: 5.5
    },
    {
        symbol: "Ac", name: "Actinium", number: 89, mass: 227, category: "actinide", period: 7, group: 3,
        ie: 499, en: 1.1, ea: 33.77, ar: 195, mp: 1050, bp: 3200, config: "[Rn] 6d¹ 7s²", oxidation: [3], density: 10.07
    },
    {
        symbol: "Th", name: "Thorium", number: 90, mass: 232.04, category: "actinide", period: 7, group: null,
        ie: 587, en: 1.3, ea: null, ar: 179, mp: 1750, bp: 4788, config: "[Rn] 6d² 7s²", oxidation: [4], density: 11.72
    },
    {
        symbol: "Pa", name: "Protactinium", number: 91, mass: 231.04, category: "actinide", period: 7, group: null,
        ie: 568, en: 1.5, ea: null, ar: 163, mp: 1572, bp: 4027, config: "[Rn] 5f² 6d¹ 7s²", oxidation: [5, 4], density: 15.37
    },
    {
        symbol: "U", name: "Uranium", number: 92, mass: 238.03, category: "actinide", period: 7, group: null,
        ie: 598, en: 1.38, ea: null, ar: 156, mp: 1135, bp: 4131, config: "[Rn] 5f³ 6d¹ 7s²", oxidation: [6, 5, 4, 3], density: 18.95
    },
    {
        symbol: "Np", name: "Neptunium", number: 93, mass: 237, category: "actinide", period: 7, group: null,
        ie: 605, en: 1.36, ea: null, ar: 155, mp: 644, bp: 4000, config: "[Rn] 5f⁴ 6d¹ 7s²", oxidation: [6, 5, 4, 3], density: 20.25
    },
    {
        symbol: "Pu", name: "Plutonium", number: 94, mass: 244, category: "actinide", period: 7, group: null,
        ie: 585, en: 1.28, ea: null, ar: 159, mp: 640, bp: 3228, config: "[Rn] 5f⁶ 7s²", oxidation: [6, 5, 4, 3], density: 19.84
    },
    {
        symbol: "Am", name: "Americium", number: 95, mass: 243, category: "actinide", period: 7, group: null,
        ie: 578, en: 1.3, ea: null, ar: 173, mp: 1176, bp: 2011, config: "[Rn] 5f⁷ 7s²", oxidation: [6, 5, 4, 3], density: 13.69
    },
    {
        symbol: "Cm", name: "Curium", number: 96, mass: 247, category: "actinide", period: 7, group: null,
        ie: 581, en: 1.3, ea: null, ar: 174, mp: 1345, bp: 3110, config: "[Rn] 5f⁷ 6d¹ 7s²", oxidation: [4, 3], density: 13.51
    },
    {
        symbol: "Bk", name: "Berkelium", number: 97, mass: 247, category: "actinide", period: 7, group: null,
        ie: 601, en: 1.3, ea: null, ar: 170, mp: 1050, bp: 2627, config: "[Rn] 5f⁹ 7s²", oxidation: [4, 3], density: 14.79
    },
    {
        symbol: "Cf", name: "Californium", number: 98, mass: 251, category: "actinide", period: 7, group: null,
        ie: 608, en: 1.3, ea: null, ar: 169, mp: 900, bp: 1470, config: "[Rn] 5f¹⁰ 7s²", oxidation: [4, 3], density: 15.1
    },
    {
        symbol: "Es", name: "Einsteinium", number: 99, mass: 252, category: "actinide", period: 7, group: null,
        ie: 619, en: 1.3, ea: null, ar: 168, mp: 860, bp: 996, config: "[Rn] 5f¹¹ 7s²", oxidation: [3], density: 8.84
    },
    {
        symbol: "Fm", name: "Fermium", number: 100, mass: 257, category: "actinide", period: 7, group: null,
        ie: 627, en: 1.3, ea: null, ar: 167, mp: 1527, bp: null, config: "[Rn] 5f¹² 7s²", oxidation: [3], density: null
    },
    {
        symbol: "Md", name: "Mendelevium", number: 101, mass: 258, category: "actinide", period: 7, group: null,
        ie: 635, en: 1.3, ea: null, ar: 166, mp: 827, bp: null, config: "[Rn] 5f¹³ 7s²", oxidation: [3, 2], density: null
    },
    {
        symbol: "No", name: "Nobelium", number: 102, mass: 259, category: "actinide", period: 7, group: null,
        ie: 642, en: 1.3, ea: null, ar: 165, mp: 827, bp: null, config: "[Rn] 5f¹⁴ 7s²", oxidation: [3, 2], density: null
    },
    {
        symbol: "Lr", name: "Lawrencium", number: 103, mass: 262, category: "actinide", period: 7, group: null,
        ie: 470, en: 1.3, ea: null, ar: 161, mp: 1627, bp: null, config: "[Rn] 5f¹⁴ 7s² 7p¹", oxidation: [3], density: null
    },
    {
        symbol: "Rf", name: "Rutherfordium", number: 104, mass: 267, category: "transition-metal", period: 7, group: 4,
        ie: 580, en: null, ea: null, ar: 157, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d² 7s²", oxidation: [4], density: 23.2
    },
    {
        symbol: "Db", name: "Dubnium", number: 105, mass: 268, category: "transition-metal", period: 7, group: 5,
        ie: null, en: null, ea: null, ar: 149, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d³ 7s²", oxidation: [5], density: 29.3
    },
    {
        symbol: "Sg", name: "Seaborgium", number: 106, mass: 269, category: "transition-metal", period: 7, group: 6,
        ie: null, en: null, ea: null, ar: 143, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁴ 7s²", oxidation: [6], density: 35
    },
    {
        symbol: "Bh", name: "Bohrium", number: 107, mass: 270, category: "transition-metal", period: 7, group: 7,
        ie: null, en: null, ea: null, ar: 141, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁵ 7s²", oxidation: [7], density: 37.1
    },
    {
        symbol: "Hs", name: "Hassium", number: 108, mass: 277, category: "transition-metal", period: 7, group: 8,
        ie: null, en: null, ea: null, ar: 134, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁶ 7s²", oxidation: [8], density: 40.7
    },
    {
        symbol: "Mt", name: "Meitnerium", number: 109, mass: 278, category: "transition-metal", period: 7, group: 9,
        ie: null, en: null, ea: null, ar: 129, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁷ 7s²", oxidation: [3], density: 37.4
    },
    {
        symbol: "Ds", name: "Darmstadtium", number: 110, mass: 281, category: "transition-metal", period: 7, group: 10,
        ie: null, en: null, ea: null, ar: 128, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁸ 7s²", oxidation: [2], density: 34.8
    },
    {
        symbol: "Rg", name: "Roentgenium", number: 111, mass: 282, category: "transition-metal", period: 7, group: 11,
        ie: null, en: null, ea: null, ar: 121, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d⁹ 7s²", oxidation: [3, 1], density: 28.7
    },
    {
        symbol: "Cn", name: "Copernicium", number: 112, mass: 285, category: "transition-metal", period: 7, group: 12,
        ie: null, en: null, ea: null, ar: 122, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s²", oxidation: [2], density: 23.7
    },
    {
        symbol: "Nh", name: "Nihonium", number: 113, mass: 286, category: "post-transition", period: 7, group: 13,
        ie: null, en: null, ea: null, ar: 136, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", oxidation: [3, 1], density: 16
    },
    {
        symbol: "Fl", name: "Flerovium", number: 114, mass: 289, category: "post-transition", period: 7, group: 14,
        ie: null, en: null, ea: null, ar: 143, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", oxidation: [4, 2], density: 14
    },
    {
        symbol: "Mc", name: "Moscovium", number: 115, mass: 290, category: "post-transition", period: 7, group: 15,
        ie: null, en: null, ea: null, ar: 162, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", oxidation: [3, 1], density: 13.5
    },
    {
        symbol: "Lv", name: "Livermorium", number: 116, mass: 293, category: "post-transition", period: 7, group: 16,
        ie: null, en: null, ea: null, ar: 175, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", oxidation: [4, 2, -2], density: 12.9
    },
    {
        symbol: "Ts", name: "Tennessine", number: 117, mass: 294, category: "halogen", period: 7, group: 17,
        ie: null, en: null, ea: null, ar: 165, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", oxidation: [5, 3, 1, -1], density: 7.2
    },
    {
        symbol: "Og", name: "Oganesson", number: 118, mass: 294, category: "noble-gas", period: 7, group: 18,
        ie: null, en: null, ea: null, ar: 157, mp: null, bp: null, config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", oxidation: [0], density: 5
    },
];

const radioactiveElements = [43, 61, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118];

function getElementState(element) {
    if (element.bp !== null && element.bp < 25) return 'gas';
    if (element.mp !== null && element.mp < 25) return 'liquid';
    return 'solid';
}

function getElementBlock(element) {
    if (element.group === 1 || element.group === 2) return 's';
    if (element.group >= 13 && element.group <= 18) return 'p';
    if (element.group >= 3 && element.group <= 12) return 'd';
    if (element.category === 'lanthanide' || element.category === 'actinide') return 'f';
    if (element.symbol === 'H') return 's';
    if (element.symbol === 'He') return 's';
    return 'p';
}

function createElementCell(element) {
    const div = document.createElement('div');
    const block = getElementBlock(element);
    const state = getElementState(element);
    const isRadioactive = radioactiveElements.includes(element.number);

    div.className = `element ${element.category} ${block}-block`;
    div.dataset.number = element.number;
    div.dataset.state = state;
    div.dataset.block = block;
    if (element.group) div.dataset.group = element.group;
    if (isRadioactive) div.dataset.radioactive = 'true';

    div.innerHTML = `
        <div class="atomic-number">${element.number}</div>
        <div class="symbol">${element.symbol}</div>
        <div class="name">${element.name}</div>
        <div class="mass">${element.mass}</div>
    `;

    div.addEventListener('click', () => showElementDetails(element));
    div.addEventListener('mouseenter', (e) => showTooltip(e, element));
    div.addEventListener('mouseleave', hideTooltip);

    return div;
}

let tooltipEl = null;

function showTooltip(e, element) {
    if (!tooltipEl) {
        tooltipEl = document.createElement('div');
        tooltipEl.className = 'element-tooltip';
        document.body.appendChild(tooltipEl);
    }

    const state = getElementState(element);
    const block = getElementBlock(element);
    const stateEmoji = state === 'gas' ? '💨' : state === 'liquid' ? '💧' : '🧱';

    tooltipEl.innerHTML = `
        <div class="tooltip-header">
            <div class="tooltip-symbol">${element.symbol}</div>
            <div>
                <div class="tooltip-name">${element.name}</div>
                <div class="tooltip-number">Z = ${element.number} • ${block.toUpperCase()}-block • ${stateEmoji} ${state}</div>
            </div>
        </div>
        <div class="tooltip-props">
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">Atomic Mass</span>
                <span class="tooltip-prop-value">${element.mass} u</span>
            </div>
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">Config</span>
                <span class="tooltip-prop-value" style="font-size:0.65rem;">${element.config}</span>
            </div>
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">Electronegativity</span>
                <span class="tooltip-prop-value">${element.en || 'N/A'}</span>
            </div>
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">Atomic Radius</span>
                <span class="tooltip-prop-value">${element.ar ? element.ar + ' pm' : 'N/A'}</span>
            </div>
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">1st IE</span>
                <span class="tooltip-prop-value">${element.ie ? element.ie + ' kJ/mol' : 'N/A'}</span>
            </div>
            <div class="tooltip-prop">
                <span class="tooltip-prop-label">Ox. States</span>
                <span class="tooltip-prop-value">${element.oxidation.map(o => o > 0 ? '+' + o : o).join(', ')}</span>
            </div>
        </div>
    `;

    const rect = e.target.getBoundingClientRect();
    let left = rect.right + 15;
    let top = rect.top;

    if (left + 240 > window.innerWidth) {
        left = rect.left - 240;
    }
    if (top + 200 > window.innerHeight) {
        top = window.innerHeight - 210;
    }

    tooltipEl.style.left = left + 'px';
    tooltipEl.style.top = top + 'px';
    tooltipEl.classList.add('visible');
}

function hideTooltip() {
    if (tooltipEl) {
        tooltipEl.classList.remove('visible');
    }
}

function generatePeriodicTable() {
    const table = document.getElementById('periodicTable');
    table.innerHTML = '';

    const layout = Array(7).fill().map(() => Array(18).fill(null));

    const lanthanides = elements.filter(e => e.number >= 58 && e.number <= 71);
    const actinides = elements.filter(e => e.number >= 90 && e.number <= 103);

    elements.forEach(element => {
        if (element.group !== null) {
            const row = element.period - 1;
            const col = element.group - 1;
            layout[row][col] = element;
        }
    });

    const groupLabelRow = document.createElement('div');
    groupLabelRow.className = 'period-label';
    groupLabelRow.style.visibility = 'hidden';
    table.appendChild(groupLabelRow);

    for (let g = 1; g <= 18; g++) {
        const groupLabel = document.createElement('div');
        groupLabel.className = 'group-label';
        groupLabel.textContent = g;
        table.appendChild(groupLabel);
    }

    layout.forEach((row, periodIndex) => {
        const periodLabel = document.createElement('div');
        periodLabel.className = 'period-label';
        periodLabel.textContent = periodIndex + 1;
        table.appendChild(periodLabel);

        row.forEach((element, groupIndex) => {
            if (element) {
                table.appendChild(createElementCell(element));
            } else {
                const div = document.createElement('div');
                div.className = 'spacer';
                table.appendChild(div);
            }
        });
    });

    const fBlockContainer = document.createElement('div');
    fBlockContainer.className = 'f-block-container';
    fBlockContainer.innerHTML = `
        <div class="f-block-connector"></div>
        <div class="f-block-series">
            <div class="f-series-label">
                <span class="series-number">6</span>
                <span class="series-name">Lanthanides</span>
                <span class="series-range">Ce-Lu (58-71)</span>
            </div>
            <div class="f-series-elements" id="lanthanideRow"></div>
        </div>
        <div class="f-block-series">
            <div class="f-series-label">
                <span class="series-number">7</span>
                <span class="series-name">Actinides</span>
                <span class="series-range">Th-Lr (90-103)</span>
            </div>
            <div class="f-series-elements" id="actinideRow"></div>
        </div>
    `;
    table.parentNode.insertBefore(fBlockContainer, table.nextSibling);

    const lanthanideRow = document.getElementById('lanthanideRow');
    lanthanides.forEach(element => {
        lanthanideRow.appendChild(createElementCell(element));
    });

    const actinideRow = document.getElementById('actinideRow');
    actinides.forEach(element => {
        actinideRow.appendChild(createElementCell(element));
    });

    addCategoryLegend();
}

function addCategoryLegend() {
    const existingLegend = document.getElementById('categoryLegend');
    if (existingLegend) existingLegend.remove();

    const legend = document.createElement('div');
    legend.id = 'categoryLegend';
    legend.className = 'category-legend';
    legend.innerHTML = `
        <div class="legend-section">
            <div class="legend-title">Element Categories</div>
            <div class="legend-items">
                <div class="legend-item"><span class="legend-color" style="background: var(--alkali);"></span>Alkali Metals</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--alkaline);"></span>Alkaline Earth</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--transition);"></span>Transition Metals</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--post-transition);"></span>Post-Transition</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--metalloid);"></span>Metalloids</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--nonmetal);"></span>Non-Metals</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--halogen);"></span>Halogens</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--noble);"></span>Noble Gases</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--lanthanide);"></span>Lanthanides</div>
                <div class="legend-item"><span class="legend-color" style="background: var(--actinide);"></span>Actinides</div>
            </div>
        </div>
        <div class="legend-section">
            <div class="legend-title">State at STP (25°C) & Block</div>
            <div class="legend-row">
                <div class="state-indicator"><span class="state-swatch solid"></span>Solid</div>
                <div class="state-indicator"><span class="state-swatch liquid"></span>Liquid (Hg, Br, Cs, Ga)</div>
                <div class="state-indicator"><span class="state-swatch gas"></span>Gas</div>
                <span style="color: var(--text-tertiary); margin: 0 10px;">|</span>
                <div class="block-indicator"><span class="block-swatch s-block"></span>s-block</div>
                <div class="block-indicator"><span class="block-swatch p-block"></span>p-block</div>
                <div class="block-indicator"><span class="block-swatch d-block"></span>d-block</div>
                <div class="block-indicator"><span class="block-swatch f-block"></span>f-block</div>
                <span style="color: var(--text-tertiary); margin: 0 10px;">|</span>
                <div class="state-indicator"><span style="opacity:0.5; font-size:0.8rem;">☢</span> Radioactive</div>
            </div>
        </div>
    `;

    const fBlockContainer = document.querySelector('.f-block-container');
    if (fBlockContainer) {
        fBlockContainer.parentNode.insertBefore(legend, fBlockContainer.nextSibling);
    }
}

function generateGroupSelector() {
    const selector = document.getElementById('groupSelector');
    selector.innerHTML = '';

    for (let i = 1; i <= 18; i++) {
        const btn = document.createElement('button');
        btn.className = 'group-btn';
        btn.textContent = i;
        btn.dataset.group = i;
        btn.addEventListener('click', () => showGroupAnalysis(i));
        selector.appendChild(btn);
    }
}

function showGroupAnalysis(groupNum) {
    document.querySelectorAll('.group-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-group="${groupNum}"]`).classList.add('active');

    document.querySelectorAll('.element').forEach(el => {
        if (parseInt(el.dataset.group) === groupNum) {
            el.classList.add('group-highlight');
        } else {
            el.classList.remove('group-highlight');
        }
    });

    const groupElements = elements.filter(e => e.group === groupNum);

    if (groupElements.length === 0) return;

    const panel = document.getElementById('groupAnalysisPanel');
    panel.classList.add('active');

    document.getElementById('groupTitle').textContent = `GROUP ${groupNum} ANALYSIS`;
    document.getElementById('groupSubtitle').textContent = `${groupElements.length} Elements`;

    const grid = document.getElementById('groupElementsGrid');
    grid.innerHTML = groupElements.map(el => `
        <div class="group-element-card" onclick="showElementDetails(elements.find(e => e.number === ${el.number}))">
            <div class="group-element-symbol">${el.symbol}</div>
            <div class="group-element-name">${el.name}</div>
            <div style="font-size: 0.75rem; color: var(--text-tertiary); margin-top: 5px;">Z = ${el.number}</div>
        </div>
    `).join('');

    const trendsDiv = document.getElementById('trendsComparison');
    const trends = [
        { label: 'Atomic Radius (pm)', prop: 'ar' },
        { label: 'Ionization Energy (kJ/mol)', prop: 'ie' },
        { label: 'Electronegativity', prop: 'en' },
        { label: 'Electron Affinity (kJ/mol)', prop: 'ea' },
        { label: 'Melting Point (°C)', prop: 'mp' }
    ];

    trendsDiv.innerHTML = trends.map(trend => `
        <div class="trend-card">
            <h4>${trend.label}</h4>
            <div class="trend-values">
                ${groupElements.map(el => `
                    <div class="trend-value-item">
                        <span class="trend-element">${el.symbol}</span>
                        <span class="trend-value">${el[trend.prop] !== null ? el[trend.prop] : 'N/A'}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    createGroupTrendChart(groupElements);

    if (hasGsap()) {
        const gsap = window.gsap;
        gsap.fromTo(panel, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power3.out' });
        gsap.fromTo('#groupElementsGrid .group-element-card', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.03, ease: 'power2.out' });
        gsap.fromTo('#trendsComparison .trend-card', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.04, ease: 'power2.out' });
    }

    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

let groupTrendChart = null;

function normalizeTrendValues(values) {
    const numeric = values.filter((value) => Number.isFinite(value));
    if (numeric.length === 0) {
        return values.map(() => null);
    }

    const min = Math.min(...numeric);
    const max = Math.max(...numeric);

    if (max === min) {
        return values.map((value) => (Number.isFinite(value) ? 50 : null));
    }

    return values.map((value) => {
        if (!Number.isFinite(value)) {
            return null;
        }

        return ((value - min) / (max - min)) * 100;
    });
}

function createGroupTrendChart(groupElements) {
    const ctx = document.getElementById('groupTrendChart').getContext('2d');

    if (groupTrendChart) {
        groupTrendChart.destroy();
    }

    const periods = groupElements.map(e => `P${e.period}`);

    const trendMetrics = [
        { label: 'Atomic Radius', prop: 'ar', unit: 'pm', color: '#e85d4a' },
        { label: 'Ionization Energy', prop: 'ie', unit: 'kJ/mol', color: '#c44536' },
        { label: 'Electronegativity', prop: 'en', unit: '', color: '#8a2f25' },
        { label: 'Electron Affinity', prop: 'ea', unit: 'kJ/mol', color: '#32a3a8' },
        { label: 'Melting Point', prop: 'mp', unit: '°C', color: '#d3a42f' }
    ];

    const datasets = trendMetrics.map((metric) => {
        const rawValues = groupElements.map((element) => {
            const value = element[metric.prop];
            return Number.isFinite(value) ? value : null;
        });

        return {
            label: metric.label,
            data: normalizeTrendValues(rawValues),
            rawValues,
            unit: metric.unit,
            borderColor: metric.color,
            backgroundColor: `${metric.color}33`,
            borderWidth: 2.2,
            pointRadius: 3,
            pointHoverRadius: 5,
            tension: 0.3,
            spanGaps: true
        };
    });

    groupTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: periods,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#e8e8e8',
                        font: {
                            family: 'Inter',
                            size: 12,
                            weight: 500
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        title(context) {
                            const pointIndex = context[0]?.dataIndex ?? 0;
                            const element = groupElements[pointIndex];
                            return element ? `${element.symbol} (Period ${element.period})` : 'Group Trend';
                        },
                        label(context) {
                            const raw = context.dataset.rawValues?.[context.dataIndex];
                            const rawText = raw === null || raw === undefined
                                ? 'N/A'
                                : `${raw}${context.dataset.unit ? ` ${context.dataset.unit}` : ''}`;
                            const normalized = Number.isFinite(context.parsed.y)
                                ? context.parsed.y.toFixed(1)
                                : 'N/A';
                            return `${context.dataset.label}: ${rawText} (norm ${normalized})`;
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Five Group Trends (Normalized Overlay)',
                    color: '#c44536',
                    font: {
                        family: 'Space Grotesk',
                        size: 18,
                        weight: '600'
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Period Down the Group',
                        color: '#b0b0b0',
                        font: {
                            family: 'Inter',
                            size: 13,
                            weight: 500
                        }
                    },
                    grid: {
                        color: '#2d2d2d'
                    },
                    ticks: {
                        color: '#b0b0b0',
                        font: {
                            family: 'Inter'
                        }
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Relative Value (0-100)',
                        color: '#e8e8e8',
                        font: {
                            family: 'Inter',
                            size: 11,
                            weight: 500
                        }
                    },
                    grid: {
                        color: '#2d2d2d'
                    },
                    ticks: {
                        color: '#e8e8e8',
                        font: {
                            family: 'Inter'
                        }
                    }
                }
            }
        }
    });
}

function getElectronCounts(config, atomicNumber) {
    const superMap = { '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁰': 0 };

    let normConfig = config.replace(/[¹²³⁴⁵⁶⁷⁸⁹⁰]/g, m => superMap[m]);

    const cores = {
        '[He]': [2],
        '[Ne]': [2, 8],
        '[Ar]': [2, 8, 8],
        '[Kr]': [2, 8, 18, 8],
        '[Xe]': [2, 8, 18, 18, 8],
        '[Rn]': [2, 8, 18, 32, 18, 8]
    };

    let shells = [];
    let remainingConfig = normConfig;

    for (let core in cores) {
        if (normConfig.includes(core)) {
            shells = [...cores[core]];
            remainingConfig = normConfig.replace(core, '').trim();
            break;
        }
    }

    if (shells.length === 0 && atomicNumber <= 2) {
        shells = [atomicNumber];
        return shells;
    }

    const regex = /(\d+)([spdf])(\d+)/g;
    let match;

    while ((match = regex.exec(remainingConfig)) !== null) {
        const principal = parseInt(match[1]);
        const count = parseInt(match[3]);

        while (shells.length < principal) {
            shells.push(0);
        }

        shells[principal - 1] += count;
    }

    return shells;
}

let animationId = null;

function drawAtom(canvas, shells) {
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let angle = 0;

    if (animationId) cancelAnimationFrame(animationId);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        angle += 0.01;

        ctx.beginPath();
        ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#d3455b';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#d3455b';
        ctx.fill();
        ctx.shadowBlur = 0;

        shells.forEach((count, index) => {
            const radius = 25 + (index * 18);

            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 1;
            ctx.stroke();

            const speed = 1 + (shells.length - index) * 0.2;
            const rotationOffset = angle * speed;

            for (let i = 0; i < count; i++) {
                const theta = (Math.PI * 2 * i / count) + rotationOffset + (index * 1.5);
                const ex = centerX + Math.cos(theta) * radius;
                const ey = centerY + Math.sin(theta) * radius;

                ctx.beginPath();
                ctx.arc(ex, ey, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#4876b3';
                ctx.fill();
            }
        });

        animationId = requestAnimationFrame(animate);
    }
    animate();
}

function ensureCriticalUiVisible() {
    document.querySelectorAll('header, .page-nav, .page-nav .nav-link, .controls, .quick-stats, .section-tabs, .tab-btn, .filter-chip, button, .nav-btn').forEach((el) => {
        if (!(el instanceof HTMLElement)) {
            return;
        }
        el.style.opacity = '1';
        el.style.visibility = 'visible';
    });
}

window.ensureCriticalUiVisible = ensureCriticalUiVisible;

function hasGsap() {
    return typeof window !== 'undefined'
        && typeof window.gsap !== 'undefined'
        && typeof window.gsap.timeline === 'function'
        && typeof window.gsap.fromTo === 'function';
}

function runPageIntroAnimations() {
    if (!hasGsap()) {
        ensureCriticalUiVisible();
        return;
    }

    if (runPageIntroAnimations.done) {
        return;
    }

    runPageIntroAnimations.done = true;

    try {
        const gsap = window.gsap;
        const timeline = gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: ensureCriticalUiVisible
        });

        timeline.fromTo('header', { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.56, clearProps: 'opacity,transform' });

        const navLinks = document.querySelectorAll('.page-nav .nav-link');
        if (navLinks.length > 0) {
            timeline.fromTo(navLinks, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.32, stagger: 0.06, clearProps: 'opacity,transform' }, '-=0.28');
        }

        const controls = document.querySelector('.controls');
        if (controls) {
            timeline.fromTo(controls, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.42, clearProps: 'opacity,transform' }, '-=0.2');
        }

        const quickStats = document.querySelector('.quick-stats');
        if (quickStats) {
            timeline.fromTo(quickStats, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.36, clearProps: 'opacity,transform' }, '-=0.25');
        }
    } catch (error) {
        console.warn('GSAP intro animation failed; restoring UI visibility.', error);
        ensureCriticalUiVisible();
    }
}

function animateElementPanel(panel) {
    if (!hasGsap() || !panel) {
        return;
    }

    const gsap = window.gsap;
    gsap.fromTo(panel, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' });

    const preview = panel.querySelector('.atom-preview-shell');
    if (preview) {
        gsap.fromTo(preview, { autoAlpha: 0, scale: 0.92, rotate: -3 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.42, ease: 'power2.out' });
    }

    const properties = panel.querySelectorAll('#propertyGrid .property');
    if (properties.length > 0) {
        gsap.fromTo(properties, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.018, ease: 'power2.out' });
    }
}

function animatePeriodicTableCells() {
    if (!hasGsap()) {
        return;
    }

    const cells = document.querySelectorAll('.element');
    if (cells.length === 0) {
        return;
    }

    window.gsap.fromTo(cells, { autoAlpha: 0, scale: 0.86 }, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.34,
        ease: 'power2.out',
        stagger: {
            each: 0.004,
            from: 'center'
        }
    });
}

function showElementDetails(element) {
    document.querySelectorAll('.element').forEach(el => el.classList.remove('active'));

    const elDiv = document.querySelector(`[data-number="${element.number}"]`);
    if (elDiv) elDiv.classList.add('active');

    const panel = document.getElementById('detailPanel');
    if (!panel) return;
    panel.classList.add('active');

    document.getElementById('detailSymbol').textContent = element.symbol;
    document.getElementById('detailName').textContent = element.name;
    document.getElementById('detailCategory').textContent = element.category.replace('-', ' ').toUpperCase();

    const previewContainer = document.getElementById('detailPreview');
    if (previewContainer) {
        previewContainer.innerHTML = '';

        const canvasContainer = document.createElement('div');
        canvasContainer.id = 'atom3DContainer';
        canvasContainer.className = 'atom-preview-shell';
        previewContainer.appendChild(canvasContainer);

        if (typeof init3DModel === 'function') {
            requestAnimationFrame(() => init3DModel(element, 'atom3DContainer'));
        } else {
            canvasContainer.innerHTML = '<p style="color:#666; text-align:center; padding-top:80px;">3D Model Loading...</p>';
        }
    }

    const propertyGrid = document.getElementById('propertyGrid');

    const isAnomalous = anomalousElements[element.symbol];

    const diagonalPartner = diagonalPairs.find(d => d.pair.includes(element.symbol));

    let stateAtSTP = 'Solid';
    if (element.bp !== null && element.bp < 25) stateAtSTP = 'Gas';
    else if (element.mp !== null && element.mp < 25) stateAtSTP = 'Liquid';

    const oxStatesFormatted = element.oxidation.map(ox => {
        const sign = ox > 0 ? '+' : '';
        return `<span class="ox-state">${sign}${ox}</span>`;
    }).join(', ');

    let anomalousHTML = '';
    if (isAnomalous) {
        anomalousHTML = `
        <div class="property anomalous-badge" style="grid-column: span 2; background: rgba(211, 69, 91, 0.1); border-left-color: #ff6b6b;">
            <div class="property-label" style="color: #ff6b6b;">⚠ Anomalous Behavior</div>
            <div class="property-value" style="font-size: 0.9rem; color: var(--text-secondary);">${isAnomalous}</div>
        </div>`;
    }

    let diagonalHTML = '';
    if (diagonalPartner) {
        const partner = diagonalPartner.pair.find(p => p !== element.symbol);
        diagonalHTML = `
        <div class="property diagonal-badge" style="grid-column: span 2; background: rgba(72, 118, 179, 0.1); border-left-color: #4876b3;">
            <div class="property-label" style="color: #4876b3;">↗ Diagonal Relationship with ${partner}</div>
            <div class="property-value" style="font-size: 0.9rem; color: var(--text-secondary);">${diagonalPartner.note}</div>
        </div>`;
    }

    propertyGrid.innerHTML = `
        ${anomalousHTML}
        ${diagonalHTML}
        <div class="property">
            <div class="property-label">Atomic Number (Z)</div>
            <div class="property-value">${element.number}</div>
        </div>
        <div class="property">
            <div class="property-label">Atomic Mass (u)</div>
            <div class="property-value">${element.mass}</div>
        </div>
        <div class="property">
            <div class="property-label">Period</div>
            <div class="property-value">${element.period}</div>
        </div>
        <div class="property">
            <div class="property-label">Group</div>
            <div class="property-value">${element.group || 'f-block'}</div>
        </div>
        <div class="property">
            <div class="property-label">Block</div>
            <div class="property-value">${getBlock(element)}</div>
        </div>
        <div class="property">
            <div class="property-label">State at STP</div>
            <div class="property-value">${stateAtSTP}</div>
        </div>
        <div class="property">
            <div class="property-label">Density</div>
            <div class="property-value">${element.density ? element.density + ' g/cm³' : 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">Atomic Radius</div>
            <div class="property-value">${element.ar ? element.ar + ' pm' : 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">1st Ionization Energy</div>
            <div class="property-value">${element.ie ? element.ie + ' kJ/mol' : 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">Electronegativity (Pauling)</div>
            <div class="property-value">${element.en || 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">Electron Affinity</div>
            <div class="property-value">${element.ea !== undefined && element.ea !== null ? element.ea + ' kJ/mol' : 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">Melting Point</div>
            <div class="property-value">${element.mp !== null ? element.mp + ' °C' : 'N/A'}</div>
        </div>
        <div class="property">
            <div class="property-label">Boiling Point</div>
            <div class="property-value">${element.bp !== null ? element.bp + ' °C' : 'N/A'}</div>
        </div>
        <div class="property" style="grid-column: span 2;">
            <div class="property-label">Electron Configuration</div>
            <div class="property-value" style="font-family:'JetBrains Mono'; font-size:1rem;">${element.config}</div>
        </div>
        <div class="property" style="grid-column: span 2">
            <div class="property-label">Oxidation States</div>
            <div class="property-value oxidation-states">${oxStatesFormatted}</div>
        </div>
    `;

    function getBlock(el) {
        if (el.group === 1 || el.group === 2) return 's-block';
        if (el.group >= 3 && el.group <= 12) return 'd-block';
        if (el.group >= 13 && el.group <= 18) return 'p-block';
        if (el.category === 'lanthanide' || el.category === 'actinide') return 'f-block';
        return 'Unknown';
    }

    animateElementPanel(panel);

    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

let scene = null;
let camera = null;
let renderer = null;
let controls3D = null;
let animationFrameId3D = null;
let active3DContainer = null;
let dynamicLight = null;
let nucleusGroup = null;
let nucleusAura = null;
let starField = null;
let orbitTracks = [];
let atomRadius = 8;
let renderClock = null;

function disposeMaterial(material) {
    if (!material) {
        return;
    }

    if (Array.isArray(material)) {
        material.forEach(disposeMaterial);
        return;
    }

    if (typeof material.dispose === 'function') {
        material.dispose();
    }
}

function disposeObject3D(root) {
    if (!root) {
        return;
    }

    root.traverse((obj) => {
        if (obj.geometry && typeof obj.geometry.dispose === 'function') {
            obj.geometry.dispose();
        }

        if (obj.material) {
            disposeMaterial(obj.material);
        }
    });
}

function clear3DModel() {
    if (animationFrameId3D) {
        cancelAnimationFrame(animationFrameId3D);
        animationFrameId3D = null;
    }

    if (controls3D) {
        controls3D.dispose();
        controls3D = null;
    }

    if (scene) {
        disposeObject3D(scene);
        while (scene.children.length > 0) {
            scene.remove(scene.children[0]);
        }
        scene = null;
    }

    if (renderer) {
        if (active3DContainer && renderer.domElement && active3DContainer.contains(renderer.domElement)) {
            active3DContainer.removeChild(renderer.domElement);
        }

        renderer.dispose();
        renderer = null;
    }

    camera = null;
    dynamicLight = null;
    nucleusGroup = null;
    nucleusAura = null;
    starField = null;
    orbitTracks = [];
    atomRadius = 8;
    active3DContainer = null;
    renderClock = null;
}

function init3DModel(element, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        return;
    }

    if (typeof THREE === 'undefined') {
        container.innerHTML = '<p style="color:#888; text-align:center; padding-top:80px;">3D preview unavailable</p>';
        return;
    }

    clear3DModel();
    active3DContainer = container;

    const width = Math.max(container.clientWidth, 220);
    const height = Math.max(container.clientHeight, 220);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 2000);

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    if ('outputEncoding' in renderer) {
        renderer.outputEncoding = THREE.sRGBEncoding;
    }
    container.appendChild(renderer.domElement);

    if (typeof THREE.OrbitControls === 'function') {
        controls3D = new THREE.OrbitControls(camera, renderer.domElement);
        controls3D.enableDamping = true;
        controls3D.dampingFactor = 0.05;
        controls3D.autoRotate = true;
        controls3D.autoRotateSpeed = 0.9;
        controls3D.enablePan = false;
        controls3D.minPolarAngle = 0.25;
        controls3D.maxPolarAngle = Math.PI - 0.25;
    }

    scene.add(new THREE.HemisphereLight(0xc4d8ff, 0x140b0d, 1.05));

    dynamicLight = new THREE.PointLight(0xffc0c9, 1.55, 240);
    dynamicLight.position.set(16, 10, 12);
    scene.add(dynamicLight);

    const rimLight = new THREE.DirectionalLight(0x7fb4ff, 0.8);
    rimLight.position.set(-18, 8, -12);
    scene.add(rimLight);

    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
        const radius = 70 + (Math.random() * 90);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        starPositions[(i * 3)] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[(i * 3) + 1] = radius * Math.cos(phi);
        starPositions[(i * 3) + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    const starsGeometry = new THREE.BufferGeometry();
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
        color: 0x9db8d6,
        size: 0.35,
        transparent: true,
        opacity: 0.35,
        sizeAttenuation: true
    });
    starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    const shells = getElectronCounts(element.config, element.number).filter((count) => count > 0);
    const shellCount = Math.max(shells.length, 1);

    const nucleusRadius = 0.95 + (shellCount * 0.12);
    const nucleonCount = Math.min(72, Math.max(14, Math.round(element.number * 0.45)));
    nucleusGroup = new THREE.Group();

    for (let i = 0; i < nucleonCount; i++) {
        const nucleonRadius = 0.16 + ((i % 3) * 0.012);
        const nucleonGeometry = new THREE.SphereGeometry(nucleonRadius, 12, 12);
        const nucleonMaterial = new THREE.MeshPhongMaterial({
            color: i % 2 === 0 ? 0xd3455b : 0x7a93ff,
            emissive: i % 2 === 0 ? 0x471018 : 0x1a2a52,
            shininess: 34
        });
        const nucleon = new THREE.Mesh(nucleonGeometry, nucleonMaterial);

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const radius = nucleusRadius * Math.cbrt(Math.random()) * 0.96;

        nucleon.position.set(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
        );

        nucleusGroup.add(nucleon);
    }

    scene.add(nucleusGroup);

    const auraGeometry = new THREE.SphereGeometry(nucleusRadius * 1.62, 24, 24);
    const auraMaterial = new THREE.MeshBasicMaterial({ color: 0xd3455b, transparent: true, opacity: 0.1 });
    nucleusAura = new THREE.Mesh(auraGeometry, auraMaterial);
    scene.add(nucleusAura);

    const shellBase = 3.2;
    const shellGap = shellCount > 5 ? 2.35 : 2.6;
    const orbitPalette = [0x4d5b73, 0x6a5279, 0x5a6f8f, 0x8a576f, 0x4c7f89];
    let maxTrackRadius = shellBase;

    orbitTracks = [];

    shells.forEach((count, shellIndex) => {
        const shellRadius = shellBase + (shellGap * shellIndex);
        const trackCount = Math.max(1, Math.ceil(count / 10));

        for (let trackIndex = 0; trackIndex < trackCount; trackIndex++) {
            const radiusOffset = (trackIndex - ((trackCount - 1) / 2)) * 0.5;
            const trackRadius = shellRadius + radiusOffset;
            maxTrackRadius = Math.max(maxTrackRadius, trackRadius);

            const ringGeometry = new THREE.TorusGeometry(trackRadius, 0.02, 10, 160);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: orbitPalette[(shellIndex + trackIndex) % orbitPalette.length],
                transparent: true,
                opacity: 0.32
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);

            const tiltX = ((shellIndex % 2 === 0 ? 1 : -1) * (0.18 + (trackIndex * 0.09))) + (shellIndex * 0.05);
            const tiltZ = (trackIndex * 0.16) + (shellIndex * 0.11);
            ring.rotation.x = (Math.PI / 2) + tiltX;
            ring.rotation.z = tiltZ;
            scene.add(ring);

            const orbitGroup = new THREE.Group();
            orbitGroup.rotation.copy(ring.rotation);
            scene.add(orbitGroup);

            const start = Math.floor((count * trackIndex) / trackCount);
            const end = Math.floor((count * (trackIndex + 1)) / trackCount);
            const electronsInTrack = Math.max(1, end - start);

            for (let i = 0; i < electronsInTrack; i++) {
                const electronAngle = (i / electronsInTrack) * Math.PI * 2;
                const electronRadius = electronsInTrack >= 12 ? 0.1 : electronsInTrack >= 8 ? 0.12 : 0.14;
                const electronGeometry = new THREE.SphereGeometry(electronRadius, 12, 12);
                const electronMaterial = new THREE.MeshPhongMaterial({
                    color: 0x85c3ff,
                    emissive: 0x1e4d80,
                    shininess: 55
                });
                const electron = new THREE.Mesh(electronGeometry, electronMaterial);
                electron.position.set(
                    Math.cos(electronAngle) * trackRadius,
                    0,
                    Math.sin(electronAngle) * trackRadius
                );
                orbitGroup.add(electron);
            }

            const direction = (shellIndex + trackIndex) % 2 === 0 ? 1 : -1;
            const speed = direction * (0.0022 + ((shellCount - shellIndex) * 0.00045) + (trackIndex * 0.00018));
            const wobble = 0.03 + (trackIndex * 0.01);
            orbitTracks.push({
                group: orbitGroup,
                speed,
                wobble,
                phase: Math.random() * Math.PI * 2
            });
        }
    });

    atomRadius = maxTrackRadius + 1.4;
    const cameraDistance = atomRadius * 2.85;
    camera.position.set(cameraDistance * 0.36, cameraDistance * 0.22, cameraDistance);
    camera.lookAt(0, 0, 0);

    if (controls3D) {
        controls3D.minDistance = atomRadius * 1.2;
        controls3D.maxDistance = atomRadius * 3.8;
        controls3D.target.set(0, 0, 0);
    }

    renderClock = new THREE.Clock();

    const animate3D = () => {
        if (!renderer || !scene || !camera || !active3DContainer || !document.body.contains(active3DContainer)) {
            clear3DModel();
            return;
        }

        animationFrameId3D = requestAnimationFrame(animate3D);

        const t = performance.now() * 0.001;
        const delta = renderClock ? renderClock.getDelta() : 0.016;

        if (controls3D) {
            controls3D.update();
        }

        if (nucleusGroup) {
            nucleusGroup.rotation.y += delta * 0.42;
            nucleusGroup.rotation.x = Math.sin(t * 0.55) * 0.08;
        }

        if (nucleusAura) {
            const auraScale = 1 + (Math.sin(t * 1.8) * 0.04);
            nucleusAura.scale.set(auraScale, auraScale, auraScale);
            nucleusAura.material.opacity = 0.08 + ((Math.sin(t * 2.4) + 1) * 0.02);
        }

        if (starField) {
            starField.rotation.y += delta * 0.015;
            starField.rotation.x = Math.sin(t * 0.2) * 0.04;
        }

        if (dynamicLight) {
            dynamicLight.position.x = Math.cos(t * 0.65) * (atomRadius + 5);
            dynamicLight.position.z = Math.sin(t * 0.65) * (atomRadius + 5);
            dynamicLight.position.y = 5 + (Math.sin(t * 1.1) * 2.2);
        }

        orbitTracks.forEach((track) => {
            track.group.rotation.y += track.speed;
            track.group.rotation.x += Math.sin((t * 0.9) + track.phase) * track.wobble * 0.002;
        });

        renderer.render(scene, camera);
    };

    animate3D();
}

document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

let trendChart = null;

function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    const trendType = document.getElementById('trendType').value;
    const trendView = document.getElementById('trendView').value;

    if (trendChart) {
        trendChart.destroy();
    }

    let datasets = [];
    let labels = [];

    if (trendView === 'period') {
        for (let period = 1; period <= 7; period++) {
            const periodElements = elements.filter(e => e.period === period);
            const data = periodElements.map(e => ({
                x: e.group,
                y: getPropertyValue(e, trendType)
            })).filter(d => d.y !== null);

            if (data.length > 0) {
                datasets.push({
                    label: `Period ${period}`,
                    data: data,
                    borderColor: getColorForPeriod(period),
                    backgroundColor: getColorForPeriod(period) + '40',
                    borderWidth: 2,
                    tension: 0.3
                });
            }
        }
        labels = Array.from({ length: 18 }, (_, i) => i + 1);
    } else {
        for (let group = 1; group <= 18; group++) {
            const groupElements = elements.filter(e => e.group === group);
            const data = groupElements.map(e => ({
                x: e.period,
                y: getPropertyValue(e, trendType)
            })).filter(d => d.y !== null);

            if (data.length > 0) {
                datasets.push({
                    label: `Group ${group}`,
                    data: data,
                    borderColor: getColorForGroup(group),
                    backgroundColor: getColorForGroup(group) + '40',
                    borderWidth: 2,
                    tension: 0.3
                });
            }
        }
        labels = Array.from({ length: 7 }, (_, i) => i + 1);
    }

    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'right',
                    labels: { color: '#e8e8e8', font: { family: 'Inter', size: 11, weight: 500 }, boxWidth: 15, padding: 10 }
                },
                title: {
                    display: true,
                    text: getPropertyLabel(trendType),
                    color: '#c44536',
                    font: { family: 'Space Grotesk', size: 16, weight: '600' }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: trendView === 'period' ? 'Group Number' : 'Period Number', color: '#b0b0b0' },
                    grid: { color: '#2d2d2d' },
                    ticks: { color: '#b0b0b0' }
                },
                y: {
                    title: { display: true, text: getPropertyLabel(trendType), color: '#b0b0b0' },
                    grid: { color: '#2d2d2d' },
                    ticks: { color: '#b0b0b0' }
                }
            }
        }
    });
}

function getPropertyValue(element, property) {
    const map = {
        'atomicRadius': element.ar,
        'ionizationEnergy': element.ie,
        'electronegativity': element.en,
        'electronAffinity': element.ea,
        'meltingPoint': element.mp,
        'boilingPoint': element.bp
    };
    return map[property];
}

function getPropertyLabel(property) {
    const map = {
        'atomicRadius': 'Atomic Radius (pm)',
        'ionizationEnergy': 'Ionization Energy (kJ/mol)',
        'electronegativity': 'Electronegativity',
        'electronAffinity': 'Electron Affinity (kJ/mol)',
        'meltingPoint': 'Melting Point (°C)',
        'boilingPoint': 'Boiling Point (°C)'
    };
    return map[property];
}

function getColorForPeriod(period) {
    const colors = ['#e85d4a', '#c44536', '#a64839', '#8a2f25', '#944034', '#bf5647', '#d96456'];
    return colors[period - 1];
}

function getColorForGroup(group) {
    const colors = ['#e85d4a', '#d96456', '#c44536', '#bf5647', '#b04c3d', '#a64839',
        '#9b4335', '#944034', '#8a2f25', '#7f3a2c', '#7a362d', '#6b3329',
        '#c44536', '#bf5647', '#a64839', '#944034', '#8a2f25', '#6b3329'];
    return colors[group - 1] || '#c44536';
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        document.querySelectorAll('.element').forEach(el => {
            if (category === 'all') {
                el.style.opacity = '1';
            } else {
                const isMatch =
                    (category === 'metals' && (el.classList.contains('alkali-metal') ||
                        el.classList.contains('alkaline-earth') ||
                        el.classList.contains('transition-metal') ||
                        el.classList.contains('post-transition'))) ||
                    (category === 'nonmetals' && (el.classList.contains('nonmetal') ||
                        el.classList.contains('halogen') ||
                        el.classList.contains('noble-gas'))) ||
                    (category === 'metalloids' && el.classList.contains('metalloid'));

                el.style.opacity = isMatch ? '1' : '0.2';
            }
        });
    });
});

const trendTypeSelect = document.getElementById('trendType');
const trendViewSelect = document.getElementById('trendView');

if (trendTypeSelect) {
    trendTypeSelect.addEventListener('change', createTrendChart);
}

if (trendViewSelect) {
    trendViewSelect.addEventListener('change', createTrendChart);
}

const searchInput = document.getElementById('elementSearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        if (!query) {
            document.querySelectorAll('.element').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = '';
            });
            return;
        }

        document.querySelectorAll('.element').forEach(el => {
            const elNum = parseInt(el.dataset.number);
            const elData = elements.find(elem => elem.number === elNum);

            if (!elData) {
                el.style.opacity = '0.1';
                return;
            }

            const matches =
                elData.symbol.toLowerCase().includes(query) ||
                elData.name.toLowerCase().includes(query) ||
                elData.number.toString() === query;

            if (matches) {
                el.style.opacity = '1';
                el.style.transform = 'scale(1.05)';
                el.style.zIndex = '5';
            } else {
                el.style.opacity = '0.1';
                el.style.transform = '';
                el.style.zIndex = '';
            }
        });
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        } else if (e.key === 'Enter') {
            const query = searchInput.value.toLowerCase().trim();
            if (query) {
                const match = elements.find(el =>
                    el.symbol.toLowerCase() === query ||
                    el.name.toLowerCase() === query ||
                    el.number.toString() === query
                );
                if (match) {
                    showElementDetails(match);
                }
            }
        }
    });
}

const diagonalPairs = [
    { pair: ['Li', 'Mg'], note: 'Similar ionic radii, form covalent compounds' },
    { pair: ['Be', 'Al'], note: 'Amphoteric oxides, form covalent compounds' },
    { pair: ['B', 'Si'], note: 'Form acidic oxides, semiconducting properties' }
];

const anomalousElements = {
    'H': 'Unique - can lose or gain 1 electron',
    'Li': 'Forms covalent compounds unlike other alkali metals',
    'Be': 'Highest charge density in Group 2, diagonal with Al',
    'B': 'Non-metal, electron deficient, diagonal with Si',
    'C': 'Catenation, pπ-pπ bonding, no d-orbitals',
    'N': 'High electronegativity, triple bond in N₂',
    'O': 'High electronegativity, only -2 state',
    'F': 'Most electronegative, no positive oxidation state'
};

const groupNames = {
    1: 'ALKALI METALS', 2: 'ALKALINE EARTH METALS', 3: 'SCANDIUM GROUP',
    4: 'TITANIUM GROUP', 5: 'VANADIUM GROUP', 6: 'CHROMIUM GROUP',
    7: 'MANGANESE GROUP', 8: 'IRON GROUP', 9: 'COBALT GROUP',
    10: 'NICKEL GROUP', 11: 'COINAGE METALS', 12: 'ZINC GROUP',
    13: 'BORON FAMILY', 14: 'CARBON FAMILY', 15: 'NITROGEN FAMILY',
    16: 'OXYGEN FAMILY', 17: 'HALOGENS', 18: 'NOBLE GASES'
};

const groupTrends = {
    1: '↓ Reactivity increases, Ionization energy decreases',
    2: '↓ Metallic character increases, Atomic radius increases',
    13: '↓ Metallic character increases (B→Tl)',
    14: '↓ Metallic character increases (C→Pb)',
    15: '↓ Metallic character increases (N→Bi)',
    16: '↓ Metallic character increases (O→Po)',
    17: '↓ Reactivity decreases, Electronegativity decreases',
    18: '↓ Boiling point increases, Atomic radius increases'
};

document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const period = btn.dataset.period;

        document.querySelectorAll('.element').forEach(el => {
            const elNum = parseInt(el.dataset.number);
            const elPeriod = elements.find(e => e.number == elNum)?.period;
            let shouldHighlight = false;

            if (period === 'all') {
                shouldHighlight = true;
            } else if (period === '3d') {
                shouldHighlight = elNum >= 21 && elNum <= 30;
            } else if (period === '4d') {
                shouldHighlight = elNum >= 39 && elNum <= 48;
            } else if (period === '5d') {
                shouldHighlight = elNum === 57 || (elNum >= 72 && elNum <= 80);
            } else {
                shouldHighlight = elPeriod == period;
            }

            if (shouldHighlight) {
                el.style.opacity = '1';
                el.style.transform = '';
            } else {
                el.style.opacity = '0.15';
                el.style.transform = 'scale(0.95)';
            }
        });
    });
});

const originalShowGroupAnalysis = showGroupAnalysis;
showGroupAnalysis = function (groupNum) {
    originalShowGroupAnalysis(groupNum);

    const quickOverview = document.getElementById('quickOverview');
    const groupElements = elements.filter(e => e.group === groupNum);

    if (groupElements.length > 0) {
        quickOverview.classList.add('active');

        document.getElementById('overviewLabel').textContent =
            `GROUP ${groupNum}: ${groupNames[groupNum] || 'ELEMENTS'}`;

        const chain = document.getElementById('elementChain');
        chain.innerHTML = groupElements.map((el, i) => `
            <span class="chain-element" onclick="showElementDetails(elements.find(e => e.number === ${el.number}))">${el.symbol}</span>
            ${i < groupElements.length - 1 ? '<span class="chain-arrow">→</span>' : ''}
        `).join('');

        document.getElementById('trendSummary').textContent =
            groupTrends[groupNum] || '↓ Properties vary systematically down the group';

        if (hasGsap()) {
            const gsap = window.gsap;
            gsap.fromTo(quickOverview, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power3.out' });
            gsap.fromTo('#elementChain .chain-element', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out' });
        }
    }
};

function showOxidationPanel() {
    const panel = document.getElementById('oxidationPanel');
    panel.classList.toggle('active');

    if (panel.classList.contains('active')) {
        const allOxStates = new Set();
        elements.forEach(el => {
            el.oxidation.forEach(ox => allOxStates.add(ox));
        });

        const sortedStates = Array.from(allOxStates).sort((a, b) => a - b);

        const chipsContainer = document.getElementById('oxidationChips');
        chipsContainer.innerHTML = sortedStates.map(ox => `
            <span class="oxidation-chip" data-ox="${ox}">${ox > 0 ? '+' + ox : ox}</span>
        `).join('');

        document.querySelectorAll('.oxidation-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                chip.classList.toggle('active');
                filterByOxidation();
            });
        });

        if (hasGsap()) {
            const gsap = window.gsap;
            gsap.fromTo(panel, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' });
            gsap.fromTo('#oxidationChips .oxidation-chip', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.016, ease: 'power1.out' });
        }
    }
}

function filterByOxidation() {
    const activeChips = document.querySelectorAll('.oxidation-chip.active');
    const selectedStates = Array.from(activeChips).map(c => parseInt(c.dataset.ox));

    const grid = document.getElementById('oxidationGrid');

    if (selectedStates.length === 0) {
        grid.innerHTML = '';
        document.querySelectorAll('.element').forEach(el => el.style.opacity = '1');
        return;
    }

    const matchingElements = elements.filter(el =>
        selectedStates.every(state => el.oxidation.includes(state))
    );

    document.querySelectorAll('.element').forEach(el => {
        const elData = elements.find(e => e.number == el.dataset.number);
        const matches = selectedStates.every(state => elData?.oxidation.includes(state));
        el.style.opacity = matches ? '1' : '0.15';
    });

    grid.innerHTML = matchingElements.map(el => `
        <div class="oxidation-element-card">
            <div class="symbol">${el.symbol}</div>
            <div class="name">${el.name}</div>
            <div class="ox-states">${el.oxidation.map(o => o > 0 ? '+' + o : o).join(', ')}</div>
        </div>
    `).join('');

    if (hasGsap()) {
        window.gsap.fromTo('#oxidationGrid .oxidation-element-card', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.26, stagger: 0.02, ease: 'power2.out' });
    }
}

let diagonalActive = false;
function toggleDiagonalRelationships() {
    const btn = document.getElementById('diagonalBtn');
    if (!btn) {
        return;
    }

    diagonalActive = !diagonalActive;

    if (diagonalActive) {
        btn.classList.add('active');

        diagonalPairs.forEach(pair => {
            pair.pair.forEach(symbol => {
                document.querySelectorAll('.element').forEach(elem => {
                    const symEl = elem.querySelector('.symbol');
                    if (symEl && pair.pair.includes(symEl.textContent)) {
                        elem.classList.add('diagonal-highlight');
                    }
                });
            });
        });

        document.querySelectorAll('.element:not(.diagonal-highlight)').forEach(el => {
            el.style.opacity = '0.3';
        });
    } else {
        btn.classList.remove('active');
        document.querySelectorAll('.element').forEach(el => {
            el.classList.remove('diagonal-highlight');
            el.style.opacity = '1';
        });
    }
}

let anomalousActive = false;
function toggleAnomalousElements() {
    const btn = document.getElementById('anomalousBtn');
    if (!btn) {
        return;
    }

    anomalousActive = !anomalousActive;
    const anomalousSymbols = Object.keys(anomalousElements);

    if (anomalousActive) {
        btn.classList.add('active');
        document.querySelectorAll('.element').forEach(elem => {
            const symEl = elem.querySelector('.symbol');
            if (symEl && anomalousSymbols.includes(symEl.textContent)) {
                elem.style.opacity = '1';
                elem.style.border = '2px solid #ff6b6b';
                elem.style.boxShadow = '0 0 15px rgba(255, 107, 107, 0.4)';
            } else {
                elem.style.opacity = '0.2';
            }
        });
    } else {
        btn.classList.remove('active');
        document.querySelectorAll('.element').forEach(el => {
            el.style.opacity = '1';
            el.style.border = '';
            el.style.boxShadow = '';
        });
    }
}

function closeDetailPanel() {
    const panel = document.getElementById('detailPanel');
    if (panel) {
        panel.classList.remove('active');
        clear3DModel();
        document.querySelectorAll('.element').forEach(el => el.classList.remove('active'));
    }
}

window.closeDetailPanel = closeDetailPanel;

if (document.getElementById('periodicTable')) {
    generatePeriodicTable();
    generateGroupSelector();
    createTrendChart();
    runPageIntroAnimations();
    animatePeriodicTableCells();

    const compareBtn = document.getElementById('compareMode');
    if (compareBtn) compareBtn.addEventListener('click', showOxidationPanel);

    const diagonalBtn = document.getElementById('diagonalBtn');
    if (diagonalBtn) diagonalBtn.addEventListener('click', toggleDiagonalRelationships);

    const anomalousBtn = document.getElementById('anomalousBtn');
    if (anomalousBtn) anomalousBtn.addEventListener('click', toggleAnomalousElements);
}

window.addEventListener('beforeunload', clear3DModel);
window.init3DModel = init3DModel;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureCriticalUiVisible, { once: true });
} else {
    ensureCriticalUiVisible();
}
window.addEventListener('pageshow', ensureCriticalUiVisible);

document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    switch (e.key.toLowerCase()) {
        case '/':
        case 's':
            const search = document.getElementById('elementSearch');
            if (search) {
                e.preventDefault();
                search.focus();
            }
            break;
        case 'd':
            toggleDiagonalRelationships();
            break;
        case 'a':
            toggleAnomalousElements();
            break;
        case 'escape':
            const panel = document.getElementById('detailPanel');
            if (panel) panel.classList.remove('active');
            clear3DModel();
            document.querySelectorAll('.element').forEach(el => {
                el.classList.remove('active', 'group-highlight', 'diagonal-highlight');
                el.style.opacity = '1';
                el.style.transform = '';
                el.style.border = '';
                el.style.boxShadow = '';
            });
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            const allBtn = document.querySelector('.period-btn[data-period="all"]');
            if (allBtn) allBtn.classList.add('active');
            diagonalActive = false;
            anomalousActive = false;
            document.getElementById('diagonalBtn')?.classList.remove('active');
            document.getElementById('anomalousBtn')?.classList.remove('active');
            break;
        case '1': case '2': case '3': case '4': case '5': case '6': case '7':
            if (!e.ctrlKey && !e.altKey) {
                const periodBtn = document.querySelector(`.period-btn[data-period="${e.key}"]`);
                if (periodBtn) periodBtn.click();
            }
            break;
    }
});

console.log('%c⌨️ Keyboard Shortcuts:', 'color: #d3455b; font-weight: bold; font-size: 14px');
console.log('%c  / or S - Search elements', 'color: #aaa');
console.log('%c  D - Toggle diagonal relationships', 'color: #aaa');
console.log('%c  A - Toggle anomalous elements', 'color: #aaa');
console.log('%c  1-7 - Filter by period', 'color: #aaa');
console.log('%c  Esc - Reset view', 'color: #aaa');
