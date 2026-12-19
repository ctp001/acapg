import type { MucGiang } from "./types";

// Bài giảng Unit 1, 2 và 6, viết mới theo các chủ đề của AP Biology Course and Exam Description.
export const GIANG: Record<number, MucGiang[]> = {
  1: [
    {
      id: "1-1", chuDe: "1.1", tieuDe: "Water and Hydrogen Bonding",
      doan: [
        "Oxygen is more electronegative than hydrogen, so the electrons in each O–H bond spend more time near oxygen. The result is a [[polar covalent bond]] and a bent molecule with a partial negative end and two partial positive ends. Neighboring water molecules attract through [[hydrogen bonds]], weak individually but strong in vast numbers.",
        "Hydrogen bonding explains water's emergent properties: [[cohesion]] (water sticking to water, which gives surface tension and lets a column of water be pulled up a plant's xylem), [[adhesion]] (water sticking to other polar surfaces, as in capillary action), a high [[specific heat]] that buffers organisms and coastlines against temperature change, and its role as the solvent of life for ions and polar molecules.",
      ],
      khaiNiem: [
        { ten: "Hydrogen bond", giai: "Attraction between a partially positive hydrogen and a partially negative atom (often O or N) of another molecule or another part of the same molecule." },
        { ten: "Cohesion vs. adhesion", giai: "Cohesion: attraction between like molecules. Adhesion: attraction between unlike molecules." },
      ],
      le: [
        { tieuDe: "Mechanism", noiDung: "In transpiration, water evaporating from leaves pulls the continuous water column upward: cohesion holds the column together, adhesion to xylem walls resists gravity." },
      ],
    },
    {
      id: "1-2", chuDe: "1.2", tieuDe: "Elements of Life",
      doan: [
        "Living matter is built mostly from carbon, hydrogen, oxygen and nitrogen, with phosphorus and sulfur in smaller amounts. Organisms must take these in from the environment: [[nitrogen]] is needed for proteins and nucleic acids, and [[phosphorus]] for nucleic acids, ATP and phospholipids.",
        "Carbon can form four covalent bonds, so it builds chains, branches and rings: the backbones of every biological macromolecule. Matter cycles through ecosystems while energy flows through them, a link to the ecology of Unit 8.",
      ],
      khaiNiem: [
        { ten: "Nitrogen", giai: "Found in amino acids (amino group) and in the bases of nucleotides." },
        { ten: "Phosphorus", giai: "Found in phosphate groups of nucleotides, ATP and phospholipids; not found in amino acids." },
      ],
      le: [
        { tieuDe: "Exam tip", noiDung: "A tracer experiment using radioactive ³²P labels DNA but not protein; ³⁵S labels protein (cysteine and methionine) but not DNA. This is the logic of the Hershey–Chase experiment." },
      ],
    },
    {
      id: "1-3", chuDe: "1.3–1.4", tieuDe: "Macromolecules: Building and Breaking",
      doan: [
        "Carbohydrates, proteins and nucleic acids are [[polymers]] built from repeating [[monomers]]. Cells join monomers by [[dehydration synthesis]], which removes a water molecule for each new covalent bond, and break polymers by [[hydrolysis]], which adds water back.",
        "Each class has a characteristic linkage: glycosidic bonds between sugars, peptide bonds between amino acids, phosphodiester bonds between nucleotides, and ester bonds joining fatty acids to glycerol in fats. Lipids are not true polymers but are assembled the same way.",
      ],
      khaiNiem: [
        { ten: "Dehydration synthesis", giai: "Covalent bond formed between monomers with release of H₂O." },
        { ten: "Hydrolysis", giai: "Covalent bond broken by adding H₂O; how digestion releases monomers." },
      ],
      le: [
        { tieuDe: "Count the water", noiDung: "Joining n monomers into one linear chain releases n − 1 water molecules.", congThuc: "n monomers → polymer + (n − 1) H₂O" },
      ],
    },
    {
      id: "1-5", chuDe: "1.5", tieuDe: "Structure and Function of Macromolecules",
      doan: [
        "A protein's function depends on its shape. The [[primary structure]] is the amino acid sequence; [[secondary structure]] (α-helices, β-pleated sheets) comes from hydrogen bonds along the backbone; [[tertiary structure]] comes from interactions among R groups, such as hydrophobic clustering, ionic bonds and disulfide bridges; [[quaternary structure]] is the association of several polypeptides.",
        "Changing one amino acid can change folding and function, as in sickle-cell hemoglobin. Heat, pH and salt can [[denature]] a protein by disrupting the weak interactions that hold its shape. Carbohydrate structure also sets function: starch and glycogen store glucose, while cellulose's β-linkages make rigid fibers most animals cannot digest.",
      ],
      khaiNiem: [
        { ten: "R group", giai: "The side chain that gives each amino acid its chemical properties: nonpolar, polar, acidic or basic." },
        { ten: "Denaturation", giai: "Loss of a protein's three-dimensional shape and function, often without breaking peptide bonds." },
      ],
      le: [
        { tieuDe: "Mechanism", noiDung: "In water, nonpolar R groups cluster in the protein's interior while polar and charged R groups face outward: the hydrophobic effect drives tertiary folding." },
      ],
    },
    {
      id: "1-6", chuDe: "1.6", tieuDe: "Nucleic Acids",
      doan: [
        "DNA and RNA are polymers of [[nucleotides]], each a five-carbon sugar, a phosphate group and a nitrogenous base. Phosphodiester bonds link the 3′ carbon of one sugar to the 5′ phosphate of the next, giving each strand [[directionality]] from a 5′ end to a 3′ end.",
        "DNA is a double helix of two [[antiparallel]] strands held together by hydrogen bonds between [[complementary base pairs]]: adenine with thymine, and guanine with cytosine. RNA is usually single-stranded, uses ribose instead of deoxyribose, and uracil instead of thymine.",
      ],
      khaiNiem: [
        { ten: "Purines and pyrimidines", giai: "Purines (A, G) have two rings; pyrimidines (C, T, U) have one. A purine always pairs with a pyrimidine, keeping the helix width constant." },
      ],
      le: [
        { tieuDe: "Chargaff's rule", noiDung: "In double-stranded DNA, %A = %T and %G = %C. If a sample is 30% adenine, it is also 30% thymine, leaving 20% each for G and C.", congThuc: "%A + %T + %G + %C = 100" },
      ],
    },
  ],
  2: [
    {
      id: "2-1", chuDe: "2.1–2.2", tieuDe: "Subcellular Components",
      doan: [
        "[[Ribosomes]], made of rRNA and protein, synthesize proteins in every cell. In eukaryotes, the [[rough endoplasmic reticulum]] carries ribosomes and makes proteins for membranes and secretion; the smooth ER makes lipids and detoxifies. The [[Golgi complex]] modifies, sorts and packages proteins into vesicles.",
        "[[Mitochondria]] carry out cellular respiration across a folded inner membrane, and [[chloroplasts]] carry out photosynthesis in thylakoid membranes. Lysosomes hold hydrolytic enzymes, and the plant cell's large central vacuole stores water and keeps the cell turgid.",
      ],
      khaiNiem: [
        { ten: "Endomembrane system", giai: "Nuclear envelope, ER, Golgi, lysosomes, vacuoles and vesicles, connected by membrane flow." },
      ],
      le: [
        { tieuDe: "Structure fits function", noiDung: "The folds of the inner mitochondrial membrane (cristae) and the stacked thylakoids both increase membrane surface area for the proteins of electron transport." },
      ],
    },
    {
      id: "2-3", chuDe: "2.3", tieuDe: "Cell Size",
      doan: [
        "As a cell grows, its volume increases faster than its surface area. Because everything the cell exchanges must cross its surface, a smaller [[surface area-to-volume ratio]] makes exchange less efficient. This limits cell size and favors small cells, elongated shapes, and folded membranes.",
        "The same logic applies to organisms: root hairs, the villi of the small intestine, and the alveoli of the lungs all increase surface area for exchange.",
      ],
      khaiNiem: [
        { ten: "SA:V ratio", giai: "Surface area divided by volume; it falls as a cell of the same shape gets larger." },
      ],
      le: [
        { tieuDe: "Equation sheet", noiDung: "A cube with side 1 has SA:V = 6:1; with side 3, SA = 54 and V = 27, so SA:V = 2:1.", congThuc: "Cube: SA = 6s², V = s³" },
      ],
    },
    {
      id: "2-4", chuDe: "2.4–2.5", tieuDe: "Membranes and Permeability",
      doan: [
        "The [[fluid mosaic model]] describes the plasma membrane as a phospholipid bilayer with proteins embedded in or attached to it. Phospholipids have hydrophilic phosphate heads facing water and [[hydrophobic]] fatty acid tails facing each other. Cholesterol in animal cells moderates fluidity across temperatures.",
        "The bilayer is [[selectively permeable]]: small nonpolar molecules such as O₂ and CO₂ pass freely, while ions and large polar molecules need transport proteins. Plant cells also have a cell wall of cellulose that resists expansion.",
      ],
      khaiNiem: [
        { ten: "Integral vs. peripheral proteins", giai: "Integral proteins span or insert into the bilayer; peripheral proteins sit on its surface." },
      ],
      le: [
        { tieuDe: "Mechanism", noiDung: "Unsaturated fatty acid tails have kinks that keep phospholipids from packing tightly, so membranes rich in them stay fluid at low temperature." },
      ],
    },
    {
      id: "2-6", chuDe: "2.6–2.7, 2.9", tieuDe: "Membrane Transport",
      doan: [
        "[[Passive transport]] moves substances down their concentration gradient without using cellular energy: simple diffusion through the bilayer, and [[facilitated diffusion]] through channel or carrier proteins, such as aquaporins for water. [[Active transport]] moves substances against their gradient using energy, usually ATP, as in the sodium-potassium pump, which moves three Na⁺ out and two K⁺ in.",
        "Large particles cross by bulk transport: endocytosis brings material in by folding the membrane inward, and exocytosis fuses vesicles with the membrane to release their contents.",
      ],
      khaiNiem: [
        { ten: "Electrochemical gradient", giai: "The combined concentration and charge difference across a membrane; the Na⁺/K⁺ pump helps maintain it." },
      ],
      le: [
        { tieuDe: "Data tip", noiDung: "If adding an ATP-synthesis inhibitor stops uptake of a solute, the transport is active; if uptake levels off as concentration rises, carrier proteins are saturated." },
      ],
    },
    {
      id: "2-8", chuDe: "2.8", tieuDe: "Tonicity, Osmoregulation and Water Potential",
      doan: [
        "[[Osmosis]] is the diffusion of water across a selectively permeable membrane. In a [[hypertonic]] solution a cell loses water; in a [[hypotonic]] solution it gains water; in an [[isotonic]] solution there is no net movement. Animal cells can burst in hypotonic solutions, while plant cells become turgid because the wall pushes back.",
        "[[Water potential]] (Ψ) predicts the direction of water movement: water moves from higher to lower water potential. Adding solute lowers solute potential, so it lowers water potential.",
      ],
      khaiNiem: [
        { ten: "Water potential", giai: "Ψ = ΨP + ΨS, in bars or megapascals; pure water at atmospheric pressure has Ψ = 0." },
      ],
      le: [
        { tieuDe: "Equation sheet", noiDung: "Solute potential depends on ionization constant i (1 for sucrose, 2 for NaCl), molar concentration C, R = 0.0831 L·bar/(mol·K), and Kelvin temperature T. In an open container ΨP = 0.", congThuc: "ΨS = −iCRT" },
        { tieuDe: "Worked number", noiDung: "0.2 M sucrose at 22 °C: ΨS = −(1)(0.2)(0.0831)(295) ≈ −4.9 bars." },
      ],
    },
    {
      id: "2-10", chuDe: "2.10–2.11", tieuDe: "Compartmentalization and Its Origins",
      doan: [
        "Internal membranes let eukaryotic cells keep incompatible reactions apart and concentrate enzymes where they are needed. Prokaryotes lack membrane-bound organelles but still carry out complex reactions on their plasma membrane.",
        "The [[endosymbiotic theory]] holds that mitochondria and chloroplasts descend from free-living prokaryotes engulfed by an ancestral cell. Evidence: both have double membranes, their own circular DNA, ribosomes resembling bacterial ribosomes, and they divide by a process similar to binary fission.",
      ],
      khaiNiem: [
        { ten: "Endosymbiosis", giai: "One organism living inside another; the origin of mitochondria and chloroplasts." },
      ],
    },
  ],
  6: [
    {
      id: "6-1", chuDe: "6.1", tieuDe: "DNA and RNA Structure",
      doan: [
        "Genetic information is stored in the sequence of bases. Prokaryotes usually carry one circular chromosome plus small [[plasmids]]; eukaryotes have multiple linear chromosomes packaged with histone proteins.",
        "Three main RNAs carry out expression: [[mRNA]] carries the message, [[tRNA]] brings amino acids, and [[rRNA]] forms the core of the ribosome.",
      ],
      khaiNiem: [
        { ten: "Plasmid", giai: "A small circular DNA molecule separate from the chromosome, often carrying genes such as antibiotic resistance." },
      ],
    },
    {
      id: "6-2", chuDe: "6.2", tieuDe: "Replication",
      doan: [
        "DNA replication is [[semiconservative]]: each new double helix keeps one parental strand. [[Helicase]] unwinds the helix, topoisomerase relieves the twisting ahead of the fork, and [[primase]] lays down a short RNA primer.",
        "[[DNA polymerase]] adds nucleotides only to a free 3′ end, so new strands grow 5′ to 3′. The [[leading strand]] is made continuously toward the fork; the [[lagging strand]] is made in Okazaki fragments away from it, which [[ligase]] joins.",
      ],
      khaiNiem: [
        { ten: "Semiconservative", giai: "Each daughter molecule has one old strand and one new strand; shown by Meselson and Stahl with ¹⁵N and ¹⁴N." },
      ],
      le: [
        { tieuDe: "Mechanism", noiDung: "After one round in ¹⁴N, all DNA has intermediate density; after two rounds, half is intermediate and half light. No heavy band remains." },
      ],
    },
    {
      id: "6-3", chuDe: "6.3", tieuDe: "Transcription and RNA Processing",
      doan: [
        "[[RNA polymerase]] binds the promoter and builds mRNA 5′ to 3′, reading the template strand 3′ to 5′. The mRNA matches the coding (non-template) strand, with U in place of T.",
        "In eukaryotes the primary transcript is processed: a [[5′ cap]] and a [[poly-A tail]] are added, and [[introns]] are removed by splicing. [[Alternative splicing]] joins exons in different combinations, so one gene can code for several proteins.",
      ],
      khaiNiem: [
        { ten: "Template strand", giai: "The DNA strand read by RNA polymerase; the mRNA is complementary to it." },
      ],
      le: [
        { tieuDe: "Practice", noiDung: "Template 3′-TACGGA-5′ is transcribed into mRNA 5′-AUGCCU-3′." },
      ],
    },
    {
      id: "6-4", chuDe: "6.4", tieuDe: "Translation",
      doan: [
        "Ribosomes read mRNA in [[codons]] of three bases. Translation begins at the start codon AUG (methionine). Each [[tRNA]] carries an anticodon that pairs with a codon and delivers the matching amino acid; the ribosome forms peptide bonds and moves along the mRNA until it reaches a stop codon.",
        "The [[genetic code]] is nearly universal and redundant: most amino acids have several codons. In prokaryotes, translation can begin while transcription is still under way because there is no nucleus separating them.",
      ],
      khaiNiem: [
        { ten: "Codon and anticodon", giai: "Codon: three mRNA bases. Anticodon: the complementary three bases on tRNA." },
      ],
      le: [
        { tieuDe: "Exam tip", noiDung: "Redundancy explains silent mutations: a base change that yields a codon for the same amino acid leaves the protein unchanged." },
      ],
    },
    {
      id: "6-5", chuDe: "6.5–6.6", tieuDe: "Regulation of Gene Expression",
      doan: [
        "In bacteria, genes are often grouped into [[operons]] under one promoter and operator. In the [[lac operon]], a repressor blocks transcription until lactose (as allolactose) binds and releases it: an [[inducible]] system. In the trp operon, tryptophan activates the repressor, shutting the genes off: a repressible system.",
        "Eukaryotes regulate at many levels: [[transcription factors]] binding enhancers and promoters, chromatin packing (acetylated histones loosen DNA, methylated DNA is often silenced), RNA processing, and protein modification. Different cell types express different sets of genes from the same genome, producing [[cell specialization]].",
      ],
      khaiNiem: [
        { ten: "Operator", giai: "DNA segment where a repressor binds to block RNA polymerase." },
      ],
      le: [
        { tieuDe: "Mechanism", noiDung: "A mutation that prevents the lac repressor from binding the operator gives constant (constitutive) expression, with or without lactose." },
      ],
    },
    {
      id: "6-7", chuDe: "6.7", tieuDe: "Mutations",
      doan: [
        "A [[mutation]] is a change in DNA sequence. A [[substitution]] can be silent, [[missense]] (a different amino acid) or [[nonsense]] (an early stop codon). Insertions or deletions not in multiples of three cause [[frameshift]] mutations that change every codon downstream.",
        "Mutations are random with respect to need; natural selection then acts on the variation they create. In bacteria, plasmid exchange and transformation also spread new genes.",
      ],
      khaiNiem: [
        { ten: "Frameshift", giai: "Insertion or deletion that shifts the reading frame, usually producing a nonfunctional protein." },
      ],
    },
    {
      id: "6-8", chuDe: "6.8", tieuDe: "Biotechnology",
      doan: [
        "[[Gel electrophoresis]] separates DNA fragments by size: DNA is negatively charged and moves toward the positive electrode, and smaller fragments travel farther. [[PCR]] amplifies a target sequence through repeated cycles of denaturation, primer annealing and extension by a heat-stable polymerase.",
        "Restriction enzymes cut DNA at specific sequences, and ligase joins fragments into plasmids for [[bacterial transformation]]. Sequencing reads the order of bases, which supports diagnosis, forensics and comparisons between species.",
      ],
      khaiNiem: [
        { ten: "PCR doubling", giai: "Each cycle roughly doubles the target: after n cycles, one copy becomes about 2ⁿ copies." },
      ],
      le: [
        { tieuDe: "Read a gel", noiDung: "Compare bands with the DNA ladder: a band level with the 500 bp marker is a fragment of about 500 base pairs." },
      ],
    },
  ],
};
