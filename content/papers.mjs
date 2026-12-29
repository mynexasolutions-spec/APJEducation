// Demo question sets written for the client preview. They are NOT official papers.
// Line format: question | correct option | wrong | wrong | wrong
// scripts/build-pdfs.mjs shuffles the options (always the same way) and builds the PDFs.

export const papers = [
  {
    exam: "upsc-cse",
    paper: "Prelims: General Studies I",
    marksEach: 2,
    minutes: 10,
    years: {
      2026: `
Which Article of the Constitution of India guarantees the right to constitutional remedies? | Article 32 | Article 19 | Article 21 | Article 226
The Tropic of Cancer does NOT pass through which of these states? | Odisha | Gujarat | Jharkhand | Tripura
The repo rate is the rate at which | the RBI lends short-term funds to commercial banks | commercial banks lend to the public | the RBI borrows from the Government | banks lend to one another overnight
Who founded the Satyashodhak Samaj in 1873? | Jyotirao Phule | B. R. Ambedkar | Raja Ram Mohan Roy | Narayana Guru
The Ramsar Convention is concerned with the conservation of | wetlands | deserts | coral reefs only | alpine forests
The Harappan site of Dholavira is located in | Gujarat | Rajasthan | Haryana | Punjab`,
      2025: `
A Money Bill is defined under which Article of the Constitution? | Article 110 | Article 108 | Article 112 | Article 123
Which of these rivers flows west through a rift valley? | Narmada | Godavari | Mahanadi | Krishna
The Goods and Services Tax was introduced through which Constitutional Amendment? | 101st | 97th | 99th | 103rd
The Permanent Settlement of Bengal (1793) was introduced by | Lord Cornwallis | Lord Wellesley | Lord Dalhousie | Warren Hastings
Which of the following is NOT a greenhouse gas? | Argon | Methane | Nitrous oxide | Water vapour
Fundamental Duties were added to the Constitution by the | 42nd Amendment | 44th Amendment | 52nd Amendment | 73rd Amendment`,
      2024: `
The Directive Principles of State Policy were inspired by the constitution of | Ireland | the United States | Canada | Australia
The hot and dry summer wind of the northern plains of India is called | Loo | Chinook | Mistral | Kalbaisakhi
Fiscal deficit equals total expenditure minus | total receipts excluding borrowings | total receipts including borrowings | revenue receipts only | tax receipts only
The Dandi March of 1930 began from | Sabarmati Ashram | Sevagram Ashram | Champaran | Bardoli
Kaziranga National Park is best known for the | one-horned rhinoceros | Asiatic lion | snow leopard | hangul
Who presided over the first session of the Indian National Congress in 1885? | W. C. Bonnerjee | Dadabhai Naoroji | A. O. Hume | Badruddin Tyabji`,
    },
  },
  {
    exam: "neet-ug",
    paper: "Physics, Chemistry and Biology",
    marksEach: 4,
    minutes: 10,
    years: {
      2026: `
Most ATP in a eukaryotic cell is produced by aerobic respiration in the | mitochondria | ribosomes | Golgi apparatus | lysosomes
Red blood cells of which group can be given to almost any recipient? | O negative | AB positive | A positive | B negative
The dimensional formula of force is | [M L T⁻²] | [M L² T⁻²] | [M L T⁻¹] | [M L⁻¹ T⁻²]
The pH of a 0.001 M HCl solution at 25 °C is | 3 | 1 | 2 | 11
The structural and functional unit of the kidney is the | nephron | neuron | alveolus | villus
The hybridisation of carbon in methane is | sp³ | sp² | sp | sp³d`,
      2025: `
A body is dropped from rest. The distance it falls in 2 s is (g = 10 m/s²) | 20 m | 10 m | 40 m | 5 m
The number of chromosomes in a normal human gamete is | 23 | 46 | 22 | 44
How many moles of water are present in 36 g of water? | 2 | 1 | 3 | 18
Which hormone lowers the blood glucose level? | Insulin | Glucagon | Adrenaline | Cortisol
The reaction centre of Photosystem II is | P680 | P700 | P450 | P720
The focal length of a lens of power +2 D is | 50 cm | 20 cm | 100 cm | 2 cm`,
      2024: `
In DNA, adenine pairs with | thymine | guanine | cytosine | uracil
The oxidation state of Mn in KMnO₄ is | +7 | +6 | +5 | +4
Resistors of 3 Ω and 6 Ω in parallel have an equivalent resistance of | 2 Ω | 9 Ω | 4.5 Ω | 0.5 Ω
Double fertilisation is a characteristic feature of | angiosperms | gymnosperms | pteridophytes | bryophytes
Which element has the highest electronegativity? | Fluorine | Oxygen | Chlorine | Nitrogen
Scurvy is caused by a deficiency of | vitamin C | vitamin A | vitamin D | vitamin K`,
    },
  },
  {
    exam: "jee-main",
    paper: "Paper 1: B.E. / B.Tech.",
    marksEach: 4,
    minutes: 15,
    years: {
      2026: `
The derivative of x² sin x is | 2x sin x + x² cos x | 2x cos x | x² cos x − 2x sin x | 2x sin x − x² cos x
If α and β are the roots of x² − 5x + 6 = 0, then α² + β² equals | 13 | 25 | 12 | 37
The limit of (sin 3x)/x as x → 0 is | 3 | 1 | 1/3 | 0
Neglecting air resistance, the range of a projectile on level ground is maximum at | 45° | 30° | 60° | 90°
The number of σ bonds in ethene (C₂H₄) is | 5 | 6 | 4 | 1
The work done in moving a 2 C charge through a potential difference of 5 V is | 10 J | 2.5 J | 7 J | 0.4 J`,
      2025: `
The value of the integral of 3x² from x = 0 to x = 1 is | 1 | 3 | 1/3 | 6
The determinant of the matrix with rows (2, 3) and (1, 4) is | 5 | 11 | 8 | −5
The modulus of the complex number 3 + 4i is | 5 | 7 | 25 | 1
If the length of a simple pendulum is made four times, its time period becomes | twice | four times | half | sixteen times
A first-order reaction has a half-life of 10 min. The fraction left after 30 min is | 1/8 | 1/3 | 1/4 | 1/16
The de Broglie wavelength of a particle of momentum p is | h/p | p/h | hp | h/p²`,
      2024: `
In how many ways can the letters of the word EXAM be arranged? | 24 | 12 | 16 | 256
The slope of the line 2x + 3y = 6 is | −2/3 | 2/3 | 3/2 | −3/2
The sum of the first 10 terms of the AP 2, 5, 8, … is | 155 | 145 | 165 | 290
Escape speed (vₑ) and orbital speed close to the surface (vₒ) are related as | vₑ = √2 vₒ | vₑ = 2 vₒ | vₑ = vₒ | vₑ = vₒ/√2
The shape of the NH₃ molecule is | trigonal pyramidal | trigonal planar | tetrahedral | T-shaped
Two 2 µF capacitors in series have an equivalent capacitance of | 1 µF | 4 µF | 2 µF | 0.5 µF`,
    },
  },
  {
    exam: "ssc-cgl",
    paper: "Tier I: Combined Paper",
    marksEach: 2,
    minutes: 6,
    years: {
      2026: `
An article bought for ₹400 is sold for ₹460. The profit per cent is | 15% | 13% | 60% | 12.5%
Choose the word closest in meaning to ABUNDANT. | Plentiful | Scarce | Heavy | Ancient
Find the next number: 2, 6, 12, 20, 30, ? | 42 | 40 | 44 | 36
The capital of Chandragupta Maurya's empire was | Pataliputra | Ujjain | Taxila | Kannauj
The average of 12, 15, 18, 21 and 24 is | 18 | 17 | 19 | 20
Find the odd one out: 27, 64, 125, 144 | 144 | 27 | 64 | 125`,
      2025: `
A can finish a job in 10 days and B in 15 days. Working together they need | 6 days | 5 days | 12.5 days | 25 days
Choose the word opposite in meaning to EXPAND. | Contract | Extend | Enlarge | Explain
If A = 1, B = 2 and so on, and CAT = 24, then DOG = ? | 26 | 24 | 27 | 28
The SI unit of pressure is the | pascal | newton | joule | watt
The simple interest on ₹5,000 at 8% per year for 3 years is | ₹1,200 | ₹400 | ₹1,250 | ₹1,500
Which is the largest planet of the Solar System? | Jupiter | Saturn | Neptune | Earth`,
      2024: `
A 150 m long train crosses a pole in 10 seconds. Its speed is | 54 km/h | 15 km/h | 60 km/h | 45 km/h
One word for a person who knows many languages: | Polyglot | Linguaphile | Orator | Bibliophile
Two numbers are in the ratio 3 : 5 and their sum is 64. The larger number is | 40 | 24 | 32 | 48
Pointing to a boy, Rita says, "He is the son of my father's only son." The boy is Rita's | nephew | brother | son | cousin
In which year was the Quit India Movement launched? | 1942 | 1930 | 1920 | 1947
The sum of the interior angles of a pentagon is | 540° | 360° | 720° | 450°`,
    },
  },
  {
    exam: "ibps-po",
    paper: "Prelims: Combined Paper",
    marksEach: 1,
    minutes: 6,
    years: {
      2026: `
30% of 250 + 25 = ? | 100 | 82.5 | 75 | 105
The compound interest on ₹10,000 at 10% per year for 2 years, compounded yearly, is | ₹2,100 | ₹2,000 | ₹1,000 | ₹2,200
All pens are books. Some books are bags. Which conclusion definitely follows? | Some books are pens | Some pens are bags | All books are pens | No pen is a bag
Banks in India maintain the Cash Reserve Ratio (CRR) with the | RBI | SBI | SEBI | NABARD
Neither of the students ____ present yesterday. | was | were | are | have
Find the next number: 5, 11, 23, 47, ? | 95 | 94 | 71 | 93`,
      2025: `
The ratio of boys to girls in a class of 56 is 4 : 3. The number of girls is | 24 | 32 | 28 | 21
NEFT stands for | National Electronic Funds Transfer | National Easy Funds Transaction | Net Electronic Finance Transfer | New Electronic Funds Transfer
Ravi walks 3 km north and then 4 km east. How far is he from the start? | 5 km | 7 km | 1 km | 12 km
Choose the word closest in meaning to PRUDENT. | Wise | Proud | Careless | Rude
A pipe fills a tank in 6 hours and another empties it in 12 hours. With both open, the tank fills in | 12 hours | 4 hours | 6 hours | 18 hours
The headquarters of the Reserve Bank of India is in | Mumbai | New Delhi | Kolkata | Chennai`,
      2024: `
√144 + 7² = ? | 61 | 26 | 49 | 193
Seven people sit in a row and P is third from the left. How many sit to the right of P? | 4 | 3 | 5 | 2
How many characters does an IFSC have? | 11 | 9 | 10 | 12
An item marked ₹800 is sold at a 15% discount. The selling price is | ₹680 | ₹785 | ₹720 | ₹650
One card is drawn from a pack of 52. The probability that it is a king is | 1/13 | 1/52 | 1/4 | 4/13
She has been working here ____ 2019. | since | for | from | by`,
    },
  },
  {
    exam: "rrb-ntpc",
    paper: "CBT 1: Combined Paper",
    marksEach: 1,
    minutes: 6,
    years: {
      2026: `
The LCM of 12 and 18 is | 36 | 6 | 72 | 216
India's first passenger train (1853) ran between Bombay and | Thane | Pune | Surat | Kalyan
A speed of 72 km/h is equal to | 20 m/s | 25 m/s | 12 m/s | 36 m/s
The chemical formula of baking soda is | NaHCO₃ | Na₂CO₃ | NaOH | NaCl
Book is to Author as Statue is to | Sculptor | Museum | Painter | Stone
25% of 25% of 1600 is | 100 | 400 | 200 | 50`,
      2025: `
The HCF of 36 and 48 is | 12 | 6 | 24 | 144
The National Rail Museum is located in | New Delhi | Mumbai | Chennai | Howrah
The SI unit of electric current is the | ampere | volt | ohm | coulomb
Find the next letter: A, C, F, J, ? | O | N | P | M
The perimeter of a square with an area of 64 cm² is | 32 cm | 16 cm | 64 cm | 24 cm
Who wrote the National Anthem of India? | Rabindranath Tagore | Bankim Chandra Chatterjee | Muhammad Iqbal | Sarojini Naidu`,
      2024: `
15² − 14² = ? | 29 | 1 | 27 | 31
Trains 100 m and 140 m long run towards each other at 40 km/h and 32 km/h. They cross each other in | 12 s | 10 s | 15 s | 24 s
Which planet is nearest to the Sun? | Mercury | Venus | Mars | Earth
If South-East is called North, then North-East will be called | West | East | South | North-West
The median of 3, 7, 9, 12 and 15 is | 9 | 7 | 12 | 9.2
Deficiency of iron in the diet commonly causes | anaemia | goitre | rickets | night blindness`,
    },
  },
  {
    exam: "nda",
    paper: "Mathematics and General Ability",
    marksEach: 2.5,
    minutes: 8,
    years: {
      2026: `
The value of log₁₀ 1000 is | 3 | 10 | 100 | 2
The number of subsets of a set with 5 elements is | 32 | 25 | 10 | 31
The headquarters of the Indian Air Force is in | New Delhi | Bengaluru | Nagpur | Prayagraj
Rocket propulsion is best explained by | Newton's third law | Newton's first law | Archimedes' principle | Hooke's law
For every angle θ, sin²θ + cos²θ equals | 1 | 0 | 2 | tan²θ
Choose the word closest in meaning to VALIANT. | Brave | Timid | Violent | Weak`,
      2025: `
The distance between the points (0, 0) and (6, 8) is | 10 | 14 | 7 | 100
For x > 0, the derivative of ln x is | 1/x | x | eˣ | −1/x²
The National Defence Academy is located at | Khadakwasla | Dehradun | Ezhimala | Dundigal
Sound cannot travel through | vacuum | water | steel | air
The binary number 1011 is equal to the decimal number | 11 | 13 | 9 | 10
Choose the word opposite in meaning to VICTORY. | Defeat | Triumph | Success | Battle`,
      2024: `
The value of tan 45° is | 1 | 0 | √3 | 1/√3
A 2 × 3 matrix multiplied by a 3 × 4 matrix gives a matrix of order | 2 × 4 | 3 × 3 | 4 × 2 | 2 × 3
India's highest wartime gallantry award is the | Param Vir Chakra | Ashoka Chakra | Maha Vir Chakra | Vir Chakra
The acid present in vinegar is | acetic acid | citric acid | lactic acid | tartaric acid
Two dice are thrown. The probability that the total is 7 is | 1/6 | 1/12 | 7/36 | 1/36
The layer of the atmosphere closest to the Earth's surface is the | troposphere | stratosphere | mesosphere | thermosphere`,
    },
  },
  {
    exam: "ctet",
    paper: "Paper I: Classes I to V",
    marksEach: 1,
    minutes: 6,
    years: {
      2026: `
According to Piaget, children of about 7 to 11 years are in the | concrete operational stage | sensorimotor stage | preoperational stage | formal operational stage
The idea of the Zone of Proximal Development was given by | Vygotsky | Piaget | Skinner | Kohlberg
The main purpose of formative assessment is to | improve learning while teaching is going on | rank students at the end of the year | decide promotion to the next class | compare schools
A child writes 3/5 + 1/5 = 4/10. The error shows that the child | also added the denominators | cannot add whole numbers | multiplied the fractions | subtracted the fractions
The Right to Education Act, 2009 covers children aged | 6 to 14 years | 5 to 12 years | 3 to 18 years | 6 to 18 years
Inclusive education means that | all children learn together with the support they need | children with disabilities study in separate schools | only gifted children get extra help | all children are given the same task`,
      2025: `
The theory of multiple intelligences was proposed by | Howard Gardner | Alfred Binet | Charles Spearman | Jean Piaget
Kohlberg's theory explains the stages of | moral development | language development | motor development | physical growth
Dyslexia mainly affects a child's ability in | reading | hearing | running | drawing
Environmental Studies at the primary stage is best taught through | observation and activities | memorising definitions | long lectures | copying from the board
Which child is intrinsically motivated? | One who reads because she enjoys stories | One who reads to win a prize | One who reads to avoid scolding | One who reads for extra marks
The place value of 7 in 4,735 is | 700 | 7 | 70 | 7,000`,
      2024: `
In teaching, scaffolding means | temporary support that is slowly withdrawn | a permanent seating plan | a type of final examination | strict classroom discipline
Classical conditioning is associated with | Pavlov | Bruner | Bandura | Gardner
In a child-centred classroom, the teacher mainly acts as a | facilitator | dictator | silent observer | examiner
Dyscalculia is a difficulty related to | numbers and calculation | spelling | speech | eyesight
The National Curriculum Framework 2005 recommends | connecting knowledge to life outside school | learning by rote | more textbooks for every subject | one final test only
The idea of an inborn Language Acquisition Device was given by | Noam Chomsky | B. F. Skinner | Lev Vygotsky | John Dewey`,
    },
  },
];
