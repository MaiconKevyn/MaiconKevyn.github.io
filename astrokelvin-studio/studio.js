const $ = s => document.querySelector(s);
const english = {
  era:'Contains modified Copernicus Climate Change Service information 2017. Neither the European Commission nor ECMWF is responsible for any use that may be made of this information.',
  before:'Previous', after:'Next',
  gallery:'Simulations', model:'Physics', credits:'Credits', eyebrow:'Astrophysics lab',
  intro:'Explore the Codex plugin’s 13 simulation skills, from planetary orbits to colliding black holes.',
  watch:'Watch simulation',how:'How it works',limit:'What the model leaves out',file:'Open MP4',
  proof:'What do the data confirm?',
  stats:'We held back the final part of each supernova light curve and compared V2 with a baseline that repeats the last known magnitude.',
  result:'13 of 24 scenarios',
  compare:'V2 had lower error in those 13 cases. Across all 285 held-out measurements, the baseline did better at 0.829 versus 0.865 mag. This test evaluates V2 brightness. Gas structure and images in V3 and V4 need separate tests.',
  access:'The gallery is public. The plugin and datasets remain private. All films are silent. Some have on-screen text in Portuguese.',
  original:'Simulations by Kevyn em Kelvin. The institutions credited here supplied data and do not endorse this project.',
  textures:'Earth V2 clouds, Saturn and its rings adapted from',
  changes:'. We changed projection, lighting, colour, opacity and motion.',
  sources:'Sources and licences by scene', back:'Back to top ↑'
};
const scenes = [
  {
    "id": "binary15",
    "skill": "Black Holes · V15",
    "seconds": 24,
    "pt": [
      "Campo magnético global",
      "Como muda a luz do disco?",
      "Três órbitas até a fusão",
      "Pause aos 20 segundos e alterne entre V15 e V14. A trajetória SXS e a câmera são as mesmas. Na V15, o campo magnético evolui em todo o disco. A luz emitida antes da formação do horizonte comum ainda chega à câmera.",
      "A geometria é aproximada. A malha e a emissão também mudaram. O brilho não mede diretamente o campo magnético. Cor e ganho são ilustrativos."
    ],
    "en": [
      "Global magnetic field",
      "How does the light from the disk change?",
      "Three orbits to merger",
      "Pause at 20 seconds and switch between V15 and V14. Both use the same SXS trajectory and camera. V15 evolves the magnetic field across the entire disk. Light emitted before the common horizon formed is still reaching the camera.",
      "The geometry is approximate. The mesh and emission model changed too. Brightness does not directly measure magnetic field strength. Colour and gain are illustrative."
    ]
  },
  {
    "id": "binary14",
    "skill": "Black Holes · V14",
    "seconds": 24,
    "pt": [
      "Três voltas até a fusão",
      "Por que ainda vemos dois buracos negros?",
      "Três órbitas e o remanescente",
      "Pause aos 20 segundos. O primeiro horizonte comum já aparece na simulação de referência, mas a luz que contornou o par chega depois. As trajetórias vêm do catálogo SXS.",
      "A geometria do espaço-tempo é aproximada. O plasma evolui em uma malha móvel e a turbulência é modelada localmente. As cores são atribuídas."
    ],
    "en": [
      "Three orbits to merger",
      "Why can we still see two black holes?",
      "Three orbits and the remnant",
      "Pause at 20 seconds. The first common horizon has formed in the reference simulation, but light that travelled around the pair arrives later. The trajectories come from the SXS catalogue.",
      "The spacetime geometry is approximate. Plasma evolves on a moving mesh, and turbulence is modelled locally. Colours are assigned."
    ]
  },
  {
    "id": "binary13",
    "skill": "Black Holes · V13",
    "seconds": 13,
    "pt": [
      "Fusão orbital",
      "O que faz o plasma girar?",
      "Dois buracos negros com momentos tangenciais opostos",
      "Observe como a emissão do plasma gira e se reorganiza durante a aproximação. A V13 calcula a dinâmica em três dimensões. A primeira superfície marginalmente aprisionada comum foi detectada em 10 M no tempo da simulação.",
      "A câmera usa um único instante do gás por quadro para aproximar a propagação da luz. As cores e os filamentos são ilustrativos. Uma malha mais grossa deslocou a detecção para 10,5 M."
    ],
    "en": [
      "Orbiting black holes",
      "What makes the plasma swirl?",
      "Opposite tangential momenta",
      "Watch the glow of the plasma twist as the black holes approach. V13 evolves the system in three dimensions. The first common marginally trapped surface was detected at a coordinate time of 10 M.",
      "Light propagation is approximated using a single snapshot per frame. Colours and filaments are illustrative. On a coarser grid, the first detection shifted to 10.5 M."
    ]
  },
  {
    "id": "merger10",
    "skill": "Cinematic · V10",
    "seconds": 15,
    "pt": [
      "Fusão de galáxias",
      "Onde o gás se concentra?",
      "Um encontro com razão de massas de 0,86",
      "Observe as caudas de estrelas e as faixas escuras de poeira. A V10 ajusta a escala de cálculo do gás à concentração das partículas vizinhas. Regiões mais densas podem ser examinadas em escalas menores.",
      "O par é hipotético e o relógio usa unidades do modelo. As cores e a luminosidade são aproximadas."
    ],
    "en": [
      "Galaxy merger",
      "Where does gas collect?",
      "A pair with a mass ratio of 0.86",
      "Follow the stellar tails and dark dust lanes. V10 adjusts the gas smoothing scale to the local concentration of neighbouring particles. Denser regions can be examined at smaller scales.",
      "The pair is hypothetical and the clock uses model units. Colours and luminosities are approximate."
    ]
  },
  {
    "id": "clumps41",
    "skill": "Transients · V4.1",
    "seconds": 8,
    "pt": [
      "Filamentos de SN 2010jl",
      "Como surgem as dobras da casca?",
      "De 0,45 a 430 dias",
      "Acompanhe os arcos até 4,9 s, quando a supernova tem 175 dias no modelo. A V4.1 combina o crescimento de instabilidades de Rayleigh–Taylor com a largura de uma camada fria calculada em duas dimensões.",
      "As cores são atribuídas, o tempo é comprimido e a posição dos filamentos é hipotética. O alargamento local entra como uma estimativa estatística."
    ],
    "en": [
      "Filaments of SN 2010jl",
      "What makes the shell fold?",
      "From 0.45 to 430 days",
      "Follow the arcs to 4.9 s, when the model reaches day 175. V4.1 combines Rayleigh–Taylor growth with the width of a cold layer calculated in two dimensions.",
      "Colours are assigned, time is compressed and filament positions are hypothetical. The local broadening is a statistical estimate."
    ]
  },
  {
    "id": "clumps",
    "skill": "Transients · V4",
    "seconds": 8,
    "pt": [
      "Arcos na supernova",
      "Como nascem os arcos luminosos?",
      "SN 2010jl · 0,45 a 430 dias no modelo",
      "Olhe acima e abaixo da faixa central. À esquerda, a V3+ acrescenta textura à imagem. À direita, a V4 calcula como os trechos da casca que encontram gás mais denso desaceleram. As dobras se sobrepõem na projeção e formam arcos claros.",
      "A distribuição dos grumos é hipotética. O cálculo divide a casca em setores sem pressão lateral. As observações não resolvem esses arcos individuais."
    ],
    "en": [
      "Supernova arcs",
      "What creates the bright arcs?",
      "SN 2010jl · Model days 0.45 to 430",
      "Look above and below the central band. V3+ on the left adds texture to the image. On the right, V4 calculates how parts of the shell slow down as they sweep up denser gas. Overlapping folds appear as bright arcs in projection.",
      "The clump distribution is hypothetical. The model divides a thin shell into sectors with no lateral pressure. Observations cannot resolve these individual arcs."
    ]
  },
  {
    "id": "earth",
    "seconds": 8,
    "pt": [
      "Terra",
      "Como a atmosfera desenha o limbo?",
      "Terra V2 · 5,8 horas simuladas",
      "Na borda do planeta, a luz atravessa um caminho maior na atmosfera. A cena combina espalhamento, camadas de nuvens e reflexos do oceano com a geometria solar de 1º de junho de 2017.",
      "Os ventos são prescritos. Os mapas reúnem observações de épocas distintas. A cena não reconstrói a meteorologia desse dia."
    ],
    "en": [
      "Earth",
      "What lights up Earth’s limb?",
      "Earth V2 · 5.8 simulated hours",
      "At the edge of the planet, light travels farther through the atmosphere. The scene combines scattering, layered clouds and ocean reflections with solar geometry for 1 June 2017.",
      "Winds are prescribed. The maps combine observations from different dates, so this is not a reconstruction of the weather that day."
    ],
    "skill": "Planets · V2"
  },
  {
    "id": "collision",
    "skill": "Black Holes · V12",
    "seconds": 13,
    "pt": [
      "Colisão frontal",
      "Quando surge um horizonte comum?",
      "Dois buracos negros sem rotação",
      "Acompanhe o plasma entre os dois centros. No primeiro corte com um horizonte aparente comum, o relógio da simulação marca 4,1 M. As massas iniciais são iguais.",
      "As cores representam o plasma em um corte pelo eixo de simetria. O instante depende das coordenadas e da resolução. Uma câmera distante veria outra imagem."
    ],
    "en": [
      "Head-on collision",
      "When does a common horizon appear?",
      "Two black holes with zero spin",
      "Follow the plasma between the two centres. The first snapshot with a common apparent horizon occurs at a simulation time of 4.1 M. Both holes start with equal masses.",
      "Colours encode plasma on a slice through the symmetry axis. Timing depends on coordinates and resolution. A distant camera would see a different image."
    ]
  },
  {
    "id": "kerr",
    "seconds": 5,
    "pt": [
      "Disco de acreção",
      "Por que vemos o outro lado do disco?",
      "Kerr · spin 0,62",
      "A gravidade desvia os raios de luz. Parte da luz que sai do lado mais distante do disco chega à câmera por cima e por baixo da sombra. Observe como esses arcos mudam quando a câmera sobe.",
      "O modelo usa um único buraco negro, turbulência magnetohidrodinâmica local e uma estrutura global prescrita. As cores são ilustrativas."
    ],
    "en": [
      "Accretion disk",
      "Why can we see the far side of the disk?",
      "Kerr · spin 0.62",
      "Gravity bends light. Some rays from the far side of the disk reach the camera above and below the shadow. Watch the arcs change as the camera rises.",
      "The model uses one black hole, local magnetohydrodynamic turbulence and a prescribed global disk structure. The colours are illustrative."
    ],
    "skill": "Black Holes · V6"
  },
  {
    "id": "merger9",
    "skill": "Cinematic · V9",
    "seconds": 15,
    "pt": [
      "Caudas de maré",
      "O que estica os braços das galáxias?",
      "Duas galáxias com razão de massas de 0,86",
      "Observe as caudas de estrelas que se formam durante a passagem. A atração gravitacional varia entre o lado próximo e o distante de cada disco. A V9 refina a malha onde a poeira se concentra.",
      "O par é hipotético. A dinâmica usa unidades adimensionais e as cores ilustram o efeito da poeira sobre a luz."
    ],
    "en": [
      "Tidal tails",
      "What stretches the spiral arms?",
      "Two galaxies with a mass ratio of 0.86",
      "Watch the stellar tails form during the close pass. The near and far sides of each disk feel different gravitational pulls. V9 refines the grid where dust concentrates.",
      "The pair is hypothetical. The dynamics use dimensionless units and the colours illustrate how dust affects the light."
    ]
  },
  {
    "id": "infrared10",
    "skill": "Cinematic · V10",
    "seconds": 15,
    "pt": [
      "Poeira no infravermelho",
      "O que a poeira faz com a luz?",
      "A fusão da V10 em falsa cor",
      "A poeira absorve luz e volta a emitir no infravermelho. Compare este filme com o da mesma fusão em luz visível. A câmera e o relógio acompanham o mesmo encontro.",
      "O modelo agrupa a emissão em bandas. A cor atribuída a cada faixa permite ver diferenças que o olho humano não perceberia."
    ],
    "en": [
      "Infrared dust",
      "Where does absorbed light go?",
      "The V10 encounter in false colour",
      "Dust absorbs light and emits in the infrared. Compare this film with the visible view of the same merger. The camera and timeline follow the same encounter.",
      "The model groups emission into bands. Assigned colours reveal differences that human eyes would miss."
    ]
  },
  {
    "id": "bands",
    "skill": "Transients · V3",
    "seconds": 8,
    "pt": [
      "Uma explosão em quatro bandas",
      "Como muda a luz da supernova?",
      "Tipo IIn inspirado em SN 2010jl",
      "Compare as colunas da esquerda para a direita. Elas mostram ultravioleta, luz visível e duas bandas do infravermelho próximo. A linha central calcula como a luz atravessa o gás em instantes diferentes.",
      "A primeira linha usa a V2 como referência. A última acrescenta filamentos ilustrativos. As cores são atribuídas e a exposição e a escala mudam ao longo do filme."
    ],
    "en": [
      "Four views of an explosion",
      "How does the light change across bands?",
      "Type IIn inspired by SN 2010jl",
      "Read the columns left to right for ultraviolet, visible light and two near-infrared bands. The middle row models light passing through the gas at different times.",
      "The top row shows V2 for comparison. The bottom row adds illustrative filaments. Colours are assigned, and the exposure and scale vary over time."
    ]
  },
  {
    "id": "filters",
    "skill": "Transients · V4",
    "seconds": 8,
    "pt": [
      "Uma casca em quatro cores",
      "Os arcos mudam com o filtro?",
      "F275W, V, J e Ks",
      "Siga uma coluna de cima para baixo. A primeira linha mostra o transporte da luz na V3. A segunda acrescenta textura. Na última, a V4 calcula a forma da casca em um vento irregular. Da esquerda para a direita, passamos do ultravioleta ao infravermelho próximo.",
      "As cores identificam os filtros. A exposição varia ao longo do filme. Compare formas, não o brilho absoluto."
    ],
    "en": [
      "One shell in four colours",
      "Do the arcs change with the filter?",
      "F275W, V, J and Ks",
      "Follow one column down. The top row shows light transport in V3. The middle row adds texture. The bottom row shows V4 calculating the shell’s shape in a clumpy wind. From left to right the filters run from ultraviolet to near infrared.",
      "Each filter has an assigned colour. Exposure varies over time. Use these images to compare shapes, not absolute brightness."
    ]
  },
  {
    "id": "dust",
    "skill": "Transients · V3",
    "seconds": 8,
    "pt": [
      "O eco da poeira",
      "Por que o infravermelho chega depois?",
      "Um cinturão de poeira ao redor de SN 2010jl",
      "A luz da explosão aquece a poeira, que volta a emitir no infravermelho. Compare a luz direta com a curva combinada na banda Ks. O caminho mais longo atrasa o eco.",
      "O intervalo de 23 a 93 dias depende da geometria escolhida. A posição do cinturão é uma hipótese do modelo."
    ],
    "en": [
      "An infrared echo",
      "Why does the infrared signal arrive later?",
      "A dust belt around SN 2010jl",
      "Light from the explosion heats the dust, which radiates in the infrared. Compare direct light with the combined curve in the Ks band. The longer path delays the echo.",
      "The delay of 23 to 93 days depends on the chosen geometry. The dust belt’s position is a model assumption."
    ]
  },
  {
    "id": "remnant",
    "skill": "Transients · V3",
    "seconds": 14,
    "pt": [
      "Depois da supernova",
      "Por que o choque brilha em arcos?",
      "Um remanescente em rádio e raios X",
      "Compare a linha superior da V2 com a inferior da V3. A frente de choque tem o mesmo raio nas duas. Na V3, o ângulo do campo magnético altera a emissão de rádio e os elétrons e prótons têm temperaturas distintas.",
      "Este ensaio do laboratório parte de uma expansão esférica idealizada. As cores indicam intensidade em bandas diferentes."
    ],
    "en": [
      "Supernova remnant",
      "Why does the shock glow in arcs?",
      "Radio and X-ray views of a remnant",
      "Compare V2 on top with V3 below. Both have the same shock radius. In V3 the magnetic field angle changes radio emission, while electrons and protons have different temperatures. The right column combines the two bands.",
      "This lab experiment uses an idealised spherical expansion. Colours indicate intensity in different bands."
    ]
  },
  {
    "id": "io8",
    "skill": "Volcanoes · V8",
    "seconds": 6,
    "pt": [
      "Poeira sobre Io",
      "Onde a poeira volta a tocar o solo?",
      "24 minutos em 6 segundos",
      "Siga a pluma branca. O modelo acompanha 48 mil partículas sob a gravidade de Io e marca em vermelho onde elas voltam à superfície. Grãos lançados em direções diferentes formam um anel de depósitos.",
      "A cor mostra concentração. A erupção é hipotética e o cálculo ignora o gás, o arrasto e a rotação de Io."
    ],
    "en": [
      "Dust over Io",
      "Where does the dust land?",
      "24 minutes in 6 seconds",
      "Follow the white plume. The model tracks 48,000 particles under the gravity of Io and marks their landing sites in red. Grains launched in different directions form a ring of deposits.",
      "Colour shows concentration. This hypothetical eruption omits gas, drag and the rotation of Io."
    ]
  },
  {
    "id": "io7",
    "skill": "Volcanoes · V7",
    "seconds": 6,
    "pt": [
      "Fontes de lava em Io",
      "Para onde vão as gotas?",
      "Gravidade de 1,796 m/s²",
      "Acompanhe os dois jatos contra o céu escuro. As gotas que retornam ao lago perturbam a superfície e lançam novos respingos. A V7 acompanha o volume de lava que sai e volta.",
      "O cenário é hipotético. A cor das cristas sugere depósitos de enxofre, mas não determina sua composição."
    ],
    "en": [
      "Lava fountains on Io",
      "Where do the droplets land?",
      "Gravity of 1.796 m/s²",
      "Track the two jets against the dark sky. Drops falling into the lake disturb the surface and send up more spray. V7 tracks the volume of lava leaving and returning to the lake.",
      "The setting is hypothetical. Ridge colours suggest sulphur deposits but cannot establish their composition."
    ]
  },
  {
    "id": "comet3",
    "skill": "Comets · V3",
    "seconds": 5,
    "pt": [
      "Pulso no plasma em 3D",
      "Como o vento solar contorna o cometa?",
      "133 minutos em cinco segundos",
      "Compare o mesmo pulso na V2 à esquerda e no corte central da V3 à direita. A linha superior mostra íons cometários e a inferior, a intensidade do campo magnético. Na V3, o plasma pode sair do plano da imagem.",
      "O cometa é hipotético. As cores indicam grandezas diferentes em cada linha. Quatro espécies de íons compartilham o escoamento."
    ],
    "en": [
      "Pulse in the 3D plasma",
      "How does solar wind flow around a comet?",
      "133 minutes in five seconds",
      "Compare the same pulse in the planar V2 model on the left and the central slice of the V3 volume on the right. The top row shows cometary ions and the bottom row shows magnetic field strength. In V3, plasma can leave the image plane.",
      "This is a hypothetical comet. Colours encode different quantities in each row. Four ion species share one flow. On-screen labels are in Portuguese."
    ]
  },
  {
    "id": "comet",
    "skill": "Comets · V2",
    "seconds": 5,
    "pt": [
      "Duas caudas de um cometa",
      "Por que as caudas se separam?",
      "Um pulso de vento solar",
      "Observe a faixa azul de plasma e o leque de poeira. O vento solar perturba o gás ionizado. Os grãos seguem trajetórias que dependem da gravidade e da pressão da luz.",
      "A V2 calcula o plasma em um plano. As cores são ilustrativas. Nos testes com os cometas Erasmus e Halley, a largura da cauda e a intensidade do campo magnético ficaram acima dos valores observados, respectivamente."
    ],
    "en": [
      "Two comet tails",
      "Why do the tails diverge?",
      "A pulse of solar wind",
      "Follow the blue plasma trail and the fan of dust. The solar wind disturbs ionised gas. Gravity and radiation pressure shape the paths of the dust grains.",
      "V2 models plasma in a plane. Colours are illustrative. The model overestimated the tail width for comet Erasmus and the magnetic field strength for Halley."
    ]
  },
  {
    "id": "tower",
    "skill": "Planets · V8",
    "seconds": 12,
    "pt": [
      "Nuvens sobre Bornéu",
      "O que faz a nuvem crescer?",
      "Convecção com perfil atmosférico do ERA5",
      "Acompanhe a borda iluminada da nuvem. Parcelas de ar úmido sobem, esfriam e formam gotículas. Nove pulsos de aquecimento alimentam a coluna do modelo.",
      "Os pulsos foram escolhidos para o ensaio. A animação explora um mecanismo e não prevê a chuva em Bornéu."
    ],
    "en": [
      "Clouds over Borneo",
      "What makes the cloud grow?",
      "Convection using an ERA5 atmospheric profile",
      "Watch the sunlit edge of the cloud. Moist air parcels rise, cool and form droplets. Nine heating pulses feed the model column.",
      "The pulses are experimental inputs. The animation explores a mechanism and cannot forecast rain over Borneo."
    ]
  },
  {
    "id": "lunar",
    "skill": "Planets · V6",
    "seconds": 33,
    "pt": [
      "Impacto na Lua",
      "Como se desfaz um asteroide?",
      "Diâmetro de 20 m · Velocidade de 3,377 km/s",
      "A câmera acompanha a aproximação, desacelera para mostrar a ruptura e se afasta para seguir o material ejetado. O contato ocorre aos 13,9 s do filme. O último quadro representa 78 s após o impacto.",
      "O corpo é hipotético. A vista orbital usa mapas lunares da NASA. O terreno de perto é sintético. A escala de tempo varia."
    ],
    "en": [
      "Lunar impact",
      "How does an asteroid break apart?",
      "20 m diameter · Speed of 3.377 km/s",
      "The camera follows the approach, slows to show breakup and pulls back to track ejecta. Contact occurs 13.9 seconds into the film. The last frame represents 78 seconds after impact.",
      "The object is hypothetical. The orbital view uses NASA lunar maps. The close-up terrain is synthetic. Time scaling varies."
    ]
  },
  {
    "id": "crater",
    "skill": "Planets · V5 / V6",
    "seconds": 22,
    "pt": [
      "Ruptura em detalhe",
      "Por que aparecem mais fragmentos?",
      "Duas versões na mesma escala de tempo",
      "Compare V5 à esquerda e V6 à direita. A nova versão acompanha o choque por 50 milissegundos. Com o tempo adicional, mais material se solta do projétil.",
      "A proporção depende do critério de separação e da duração. Aos mesmos 20 ms a fração livre cai de 18,64% para 17,87%."
    ],
    "en": [
      "Breakup in detail",
      "Why are there more fragments?",
      "Two versions at matching times",
      "Compare V5 on the left and V6 on the right. The newer version follows the shock for 50 milliseconds. More material detaches from the projectile over the extra time.",
      "The fraction depends on the separation criterion and duration. At the same 20 ms mark the free fraction falls from 18.64% to 17.87%."
    ]
  },
  {
    "id": "rings",
    "seconds": 8,
    "pt": [
      "Anéis de Saturno",
      "Por que um trecho dos anéis escurece?",
      "Saturno · 2,7 horas simuladas",
      "A luz solar deixa de alcançar uma parte dos anéis quando o planeta se coloca no caminho. Observe também as faixas de sombra que os próprios anéis projetam sobre Saturno.",
      "O modelo aproxima a profundidade óptica por faixa. Não acompanha as partículas individuais nem os anéis mais difusos."
    ],
    "en": [
      "Saturn’s rings",
      "Why does part of the ring system go dark?",
      "Saturn · 2.7 simulated hours",
      "Part of the ring system falls into shadow where Saturn blocks the sunlight. Look for the narrow shadows the rings themselves cast onto the planet.",
      "The model approximates optical depth by band. It omits individual particles and the faintest rings."
    ],
    "skill": "Planets"
  },
  {
    "id": "bns",
    "skill": "Stars",
    "seconds": 12,
    "pt": [
      "Estrelas de nêutrons",
      "Onde surge a ponte de matéria?",
      "Fusão de uma binária compacta",
      "Siga os dois núcleos até a faixa de matéria que os une. O plano usa cortes de densidade equatorial de uma simulação publicada pelo Einstein Toolkit.",
      "As cristas ilustram a fase orbital com atraso visual. A cor é atribuída. O filme não mede a amplitude das ondas gravitacionais."
    ],
    "en": [
      "Neutron stars",
      "Where does the bridge form?",
      "A compact binary merger",
      "Follow the two cores until a ribbon of matter connects them. This view uses equatorial density slices from a simulation published by the Einstein Toolkit.",
      "The wave crests illustrate orbital phase with a visual delay. Colours are assigned. The film does not measure gravitational wave amplitude."
    ]
  },
  {
    "id": "stars",
    "skill": "Stars",
    "seconds": 10,
    "pt": [
      "Eclipse estelar",
      "Por que o centro importa tanto?",
      "Duas estrelas em órbita",
      "Pause aos cinco segundos. A estrela menor encobre o centro mais luminoso da companheira. O brilho total cai a 56,01% do valor fora do eclipse, contra 60,89% no cálculo com discos uniformes.",
      "A órbita e as estrelas são hipotéticas. As curvas isolam o efeito do escurecimento do limbo."
    ],
    "en": [
      "Stellar eclipse",
      "Why does the centre matter so much?",
      "Two stars in orbit",
      "Pause at five seconds. The smaller star covers the brighter centre of its companion. Combined light dips to 56.01% of the out-of-eclipse level, compared with 60.89% for uniform disks.",
      "These are hypothetical stars and orbits. The two curves isolate the effect of limb darkening."
    ]
  },
  {
    "id": "halo",
    "skill": "Galaxies",
    "seconds": 8,
    "pt": [
      "Rotação e matéria escura",
      "O que muda quando há um halo?",
      "360 milhões de anos em oito segundos",
      "As estrelas começam nas mesmas posições. A 18 kpc do centro, a velocidade circular passa de 108 km/s no painel esquerdo para 196 km/s com o halo de matéria escura, à direita.",
      "As partículas seguem órbitas circulares em potenciais fixos. Não há interação gravitacional entre elas."
    ],
    "en": [
      "Dark matter and rotation",
      "What changes when we add a halo?",
      "360 million years in eight seconds",
      "Stars start at identical positions. At 18 kpc from the centre, circular speed increases from 108 km/s on the left to 196 km/s with the dark matter halo on the right.",
      "Particles follow circular orbits in fixed potentials. They do not exert gravity on one another."
    ]
  },
  {
    "id": "orbits",
    "skill": "Orbits",
    "seconds": 10,
    "pt": [
      "Áreas iguais de Kepler",
      "Por que o planeta acelera?",
      "36,53 dias por setor",
      "Compare o arco curto longe da estrela com o arco longo perto dela. A linha que une os dois corpos varre a mesma área nos dois intervalos, embora a velocidade mude de 15,82 a 56,08 km/s.",
      "O exemplo usa dois corpos isolados e uma órbita elíptica hipotética."
    ],
    "en": [
      "Kepler’s equal areas",
      "Why does the planet speed up?",
      "36.53 days per sector",
      "Compare the short arc far from the star with the long arc close to it. The line joining the bodies sweeps out equal areas in equal times as speed varies from 15.82 to 56.08 km/s.",
      "The example uses two isolated bodies and a hypothetical elliptical orbit."
    ]
  },
  {
    "id": "core",
    "skill": "Core",
    "seconds": 9,
    "pt": [
      "A órbita de Mercúrio",
      "Um círculo basta para prever a posição?",
      "88 dias de comparação com o JPL Horizons",
      "O círculo e a elipse começam na mesma direção. A diferença angular máxima em relação à efeméride chega a 44,73° no círculo e a cerca de 0,002° na elipse.",
      "A comparação é heliocêntrica e cobre uma órbita. O erro de longo prazo exige outro teste."
    ],
    "en": [
      "Mercury’s orbit",
      "Can a circle predict Mercury’s position?",
      "88 days compared with JPL Horizons",
      "Both models start in the same direction. The maximum angular difference from the ephemeris reaches 44.73° for the circle and about 0.002° for the ellipse.",
      "The comparison uses a Sun-centred frame and spans one orbit. Long-term error requires a separate test."
    ]
  },
  {
    "id": "shock",
    "skill": "Hydrodynamics",
    "seconds": 8,
    "pt": [
      "Tubo de choque",
      "O que acontece quando a barreira se rompe?",
      "A pressão inicial é dez vezes maior à esquerda",
      "A rarefação avança à esquerda. À direita, a frente de choque ultrapassa a descontinuidade de contato. Compare os perfis de densidade com a solução exata do problema de Sod.",
      "O gás ideal evolui em uma dimensão. As partículas coloridas ajudam a acompanhar o movimento."
    ],
    "en": [
      "Shock tube",
      "What happens when the barrier breaks?",
      "Initial pressure is ten times higher on the left",
      "A rarefaction travels left. On the right, the shock outruns the contact discontinuity. Compare the density profiles with the exact solution to Sod’s shock tube problem.",
      "This is a one-dimensional ideal gas. Coloured particles help visualise motion."
    ]
  },
  {
    "id": "test",
    "skill": "Validation",
    "seconds": 8,
    "pt": [
      "O teste de NGC 2403",
      "O halo prevê a rotação externa?",
      "52 pontos no ajuste e 21 no teste",
      "Os pontos brancos vêm do SPARC. Nos raios externos, a raiz do erro quadrático médio cai de 75,46 para 8,56 km/s quando o modelo inclui um halo logarítmico.",
      "O modelo ainda subestima a velocidade nos 21 pontos externos. Os resíduos mostram onde a hipótese falha."
    ],
    "en": [
      "Testing NGC 2403",
      "Can a halo predict outer rotation?",
      "52 points for fitting and 21 for testing",
      "White points come from SPARC. In the shaded region, adding a logarithmic halo lowers the root mean square velocity error from 75.46 to 8.56 km/s.",
      "The model still underestimates speed at all 21 outer points. The residuals show where the hypothesis fails."
    ]
  },
  {
    "id": "lens",
    "skill": "Diagrams",
    "seconds": 13,
    "pt": [
      "As cinco imagens de Refsdal",
      "Como uma explosão aparece várias vezes?",
      "Um atraso de cerca de 376 dias",
      "A lente gravitacional cria caminhos diferentes até a Terra. Observe a imagem SX aparecer cerca de um ano depois de S1. O relógio acelera para mostrar a espera.",
      "As posições e os atrasos vêm de Kelly e colaboradores. Os trajetos são esquemáticos e as imagens são desenhadas."
    ],
    "en": [
      "Refsdal’s five images",
      "How can one explosion appear several times?",
      "A delay of about 376 days",
      "Gravitational lensing creates several light paths to Earth. Watch image SX appear about a year after S1. The clock speeds up to show the wait.",
      "Positions and delays come from Kelly and colleagues. The light paths are schematic and the images are drawn."
    ]
  },
  {
    "id": "camadas",
    "skill": "Transients · V2",
    "seconds": 14,
    "pt": [
      "Do núcleo à explosão",
      "O que acontece antes do clarão?",
      "Supernova do tipo II-P",
      "Observe o núcleo se contrair e acompanhe a frente de choque até a superfície. Após o clarão, a câmera recua e revela a expansão das camadas de gás.",
      "O corte inicial é esquemático. O relógio acelera, e as cores e o brilho foram adaptados para mostrar a estrutura."
    ],
    "en": [
      "From core to explosion",
      "What happens before the flash?",
      "Type II-P supernova",
      "Watch the core contract and follow the shock front to the surface. After the flash, the camera pulls back to reveal expanding layers of gas.",
      "The opening cutaway is schematic. Time accelerates. Colour and brightness are adjusted to reveal structure."
    ]
  },
  {
    "id": "ejecta",
    "skill": "Transients · V2",
    "seconds": 8,
    "pt": [
      "Ejeção de uma II-P",
      "Como se expandem as camadas da estrela?",
      "Gás em uma malha de 72 × 72 × 72 células",
      "Siga a borda externa do material ejetado. A câmera recua à medida que a nuvem cresce e o relógio acelera. A V2 calcula a evolução do gás em três dimensões e aproxima a emissão de luz.",
      "O filme começa após a explosão. A cor e a exposição são ilustrativas. O tamanho na tela não mede o raio físico."
    ],
    "en": [
      "Type II-P ejecta",
      "How do the stellar layers expand?",
      "Gas on a 72 × 72 × 72 grid",
      "Follow the outer edge of the ejecta. The camera pulls back as the cloud grows and time speeds up. V2 evolves the gas in three dimensions and approximates light emission.",
      "The film starts after the explosion. Colour and exposure are illustrative. Apparent size on screen cannot measure the physical radius."
    ]
  },
  {
    "id": "io",
    "skill": "Volcanoes · V4",
    "seconds": 4,
    "pt": [
      "Lava em Io",
      "Onde caem as gotas de lava?",
      "Uma erupção sob a gravidade de Io",
      "Siga os fragmentos que deixam a fissura e voltam ao solo. A simulação acompanha o volume e a queda do material enquanto Júpiter aparece ao fundo.",
      "O terreno e a fissura são sintéticos. A cena explora uma erupção possível em Io."
    ],
    "en": [
      "Lava on Io",
      "Where does the lava fall?",
      "An eruption under Io’s gravity",
      "Follow the fragments as they rise from the fissure and fall back to the ground. The simulation tracks their volume and descent with Jupiter in the background.",
      "The terrain and fissure are synthetic. The scene explores one possible eruption on Io."
    ]
  },
  {
    "id": "sn",
    "seconds": 6,
    "pt": [
      "Supernovas Ia e II-P",
      "Duas explosões, dois relógios",
      "SN 2011fe · Ia  /  SN 1999em · II-P",
      "À esquerda, o modelo termonuclear avança até o dia 90. À direita, o modelo de colapso do núcleo chega ao dia 165. A sequência acelera o tempo e mostra como o material ejetado se expande.",
      "Um modelo de uma zona estima a evolução global. Os filamentos são ilustrativos. As câmeras usam escalas diferentes, então o tamanho na tela não compara os raios físicos."
    ],
    "en": [
      "Ia and II-P supernovae",
      "Two explosions, two clocks",
      "SN 2011fe · Ia  /  SN 1999em · II-P",
      "On the left, the thermonuclear model runs to day 90. On the right, the core-collapse model reaches day 165. Time speeds up as the ejected material expands.",
      "A one-zone model estimates global evolution. Filaments are illustrative. The cameras use different scales, so the apparent sizes cannot be used to compare physical radii."
    ],
    "skill": "Transients · V1"
  }
];
const url = new URL(location.href);
const preferred = url.searchParams.get('lang');
let lang = ['pt','en'].includes(preferred) ? preferred : navigator.language.startsWith('pt') ? 'pt' : 'en';
const request = url.searchParams.get('scene');
const active = request === 'merger' ? 'merger10' : request;
let index = Math.max(0, scenes.findIndex(s => s.id === active));
const labels = [...document.querySelectorAll('[data-t]')].map(el => [el, el.textContent]);
const player = $('#hero'), film = $('#film'), dialog = $('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !reduced.matches, visible = true;
const buttons = scenes.map(({id,seconds}, i) => {
  const b = document.createElement('button');
  b.className = 'film';
  b.innerHTML = '<span class="pic"><img alt="" src="media/gallery.webp?v=eef963ba8a85" style="left:-'+(i%4*100)+'%;top:-'+(Math.floor(i/4)*100)+'%"><small>0:'+String(seconds).padStart(2,'0')+'</small></span><b></b>';
  const tag = document.createElement('span');
  tag.className = 'module';
  tag.textContent = scenes[i].skill;
  b.append(tag);
  b.dataset.scene = id;
  b.setAttribute('aria-haspopup','dialog');
  b.onclick = () => { select(i); openFilm(); };
  $('.strip').append(b);
  return b;
});
function toggleLabel(){
  const paused = player.paused;
  $('#toggle use').setAttribute('href',paused ? '#play':'#pause');
  $('#toggle').setAttribute('aria-label',lang==='pt' ? (paused?'Reproduzir prévia':'Pausar prévia') : (paused?'Play preview':'Pause preview'));
}
function show(){
  const scene = scenes[index], info = scene[lang];
  document.documentElement.lang = lang==='pt'?'pt-BR':'en';
  labels.forEach(([el,pt]) => el.textContent = lang==='pt'? pt : english[el.dataset.t]);
  ['pt','en'].forEach(id=>$('#'+id).setAttribute('aria-pressed', lang===id));
  buttons.forEach((b,i)=>{
    b.querySelector('b').textContent = scenes[i][lang][0];
    b.setAttribute('aria-pressed',i===index);
  });
  $('.hero').dataset.scene = scene.id;
  $('.hero').classList.toggle('chart', !['binary15','binary14','binary13','collision','merger10','infrared10','merger9','kerr','earth','rings','io','sn'].includes(scene.id));
  $('#caption').title=scene.skill;
  ['caption','question','metric','explain','limits'].forEach((id,i)=>$('#'+id).textContent=info[i]);
  $('#clipNo').textContent = String(index+1).padStart(2,'0')+' / '+scenes.length;
  $('#direct').href = 'media/'+scene.id+'.mp4';
  $('#prev').setAttribute('aria-label',lang==='pt'?'Cena anterior':'Previous scene');
  $('#next').setAttribute('aria-label',lang==='pt'?'Próxima cena':'Next scene');
  $('#exit').setAttribute('aria-label',lang==='pt'?'Fechar':'Close');
  toggleLabel();
}
function updateURL(){
  url.searchParams.set('lang',lang);
  url.searchParams.set('scene',scenes[index].id);
  url.hash = location.hash;
  history.replaceState(null,'',url);
}
function preview(){
  if(playing && visible && !document.hidden && !dialog.open) player.play().catch(toggleLabel);
  else player.pause();
}
function select(i,initial=false){
  index=(i+scenes.length)%scenes.length;
  const id=scenes[index].id;
  if(player.getAttribute('src')!=='media/'+id+'.mp4'){
    player.poster='media/'+id+'.jpg';
    player.src='media/'+id+'.mp4';
    player.load();
  }
  show();
  if(!initial) updateURL();
  preview();
}
$('#next').onclick = ()=>step(1);
$('#prev').onclick = ()=>step(-1);
for(const id of ['pt','en']) $('#'+id).onclick=()=>{lang=id;show();updateURL()};
$('#toggle').onclick=()=>{playing=player.paused;preview()};
player.onpause=player.onplay=toggleLabel;
player.ontimeupdate=()=>$('#progress').style.transform='scaleX('+(player.currentTime/player.duration||0)+')';
document.addEventListener('visibilitychange',preview);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;preview()}).observe(player);
reduced.addEventListener('change',()=>{playing=!reduced.matches;preview()});
$('#watch').onclick=()=>openFilm();
const views = {
  binary15:['binary14','Ver a V14','See V14'],
  binary14:['binary15','Ver a V15','See V15'],
  merger10:['infrared10','Ver no infravermelho','Switch to infrared'],
  infrared10:['merger10','Ver em luz visível','Switch to visible light'],
  clumps:['filters','Ver os quatro filtros','See all four filters'],
  filters:['clumps','Ver os arcos em detalhe','See the arcs up close']
};
const switchView = $('#switchView');
switchView.onclick = () => {
  const next = views[scenes[index].id][0];
  const time = film.currentTime, resume = !film.paused;
  select(scenes.findIndex(scene => scene.id === next));
  openFilm(time, resume);
};
function openFilm(offset = 0, resume = true){
  const view = views[scenes[index].id];
  switchView.hidden = !view;
  if (view) switchView.textContent = view[lang === 'pt' ? 1 : 2] +
    (lang === 'pt' ? ' no mesmo instante' : ' at the same time');
  const info=scenes[index][lang];
  player.pause();
  $('#modalTitle').textContent=info[0]+' · '+info[2];
  $('#desc').textContent=info[3]+' '+info[4];
  film.poster=player.poster;
  film.preload='auto';
  film.onloadedmetadata = () => {
    if(offset) film.currentTime = Math.min(offset,film.duration-0.04);
  };
  film.src=player.src;
  $('#source').href=player.src;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  film.setAttribute('aria-label',info[0]);
  if(resume) film.play().catch(()=>{});
};
function step(delta){
  select(index+delta);
  openFilm();
}
$('#before').onclick=()=>step(-1);
$('#after').onclick=()=>step(1);
$('#exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{film.onloadedmetadata=null;film.pause();film.removeAttribute('src');film.load();preview()};
for(let i=0;i<24;i++) $('.scale').append(document.createElement('i'));
const sky=$('canvas'), ctx=sky.getContext('2d');
sky.width=1800;sky.height=1050;
let seed=91;
function random(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<960;i++){
  const r=random()**6;
  ctx.fillStyle='rgba(212,210,255,'+(.08+r*.6)+')';
  ctx.beginPath();ctx.arc(random()*1800,random()*1050,.42+r*1.05,0,Math.PI*2);ctx.fill();
}
select(index,true);
