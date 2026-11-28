import { Fact } from '@/types/fact';

// Mission classifications reviewed 28 November 2026. Active includes spacecraft
// travelling to their targets. Upcoming dates are estimates, not guarantees.
// Sources are grouped with the facts they support so future reviews are easy.
export const spaceMissionsFacts: Fact[] = [
  // https://www.nasa.gov/history/sputnik/sputorig.html
  { text: 'The Soviet Union launched Sputnik 1 on 4 October 1957. The first artificial satellite to orbit Earth was about the size of a beach ball, but its radio signals announced the beginning of the Space Age.', area: 'historic' },
  // https://nssdc.gsfc.nasa.gov/planetary/chronology.html
  { text: 'On 12 April 1961, Vostok 1 carried Yuri Gagarin into Earth orbit. The Soviet mission made him the first human to travel into space.', area: 'historic' },
  // https://www.nasa.gov/mission/apollo-11/
  { text: 'Apollo 11 launched on 16 July 1969 and landed Neil Armstrong and Buzz Aldrin on the Moon on 20 July. Michael Collins remained in lunar orbit, ready for the journey home.', area: 'historic' },
  // https://science.nasa.gov/mission/cassini/
  { text: 'Cassini-Huygens launched in 1997 to explore Saturn, its rings, and its moons. The international mission combined a NASA orbiter with an ESA probe, turning one launch into two very different journeys of discovery.', area: 'historic' },
  { text: 'The Huygens probe landed on Saturn\'s moon Titan on 14 January 2005. It became the first spacecraft to land on a world in the outer Solar System, revealing a landscape shaped by flowing liquid methane.', area: 'historic' },
  { text: 'Cassini ended its Saturn mission on 15 September 2017 by deliberately entering the planet\'s atmosphere. This protected moons such as Enceladus and Titan from possible contamination by the spacecraft.', area: 'historic' },
  // https://science.nasa.gov/mission/rosetta-philae/
  { text: 'ESA\'s Rosetta launched in 2004 and reached comet 67P in 2014. Its Philae lander made the first soft landing on a comet, while Rosetta followed the comet around the Sun to study how it changed.', area: 'historic' },

  // https://science.nasa.gov/mission/europa-clipper/
  // https://science.nasa.gov/mission/europa-clipper/mission-faq/
  { text: 'NASA\'s Europa Clipper launched on 14 October 2024 and is travelling to Jupiter, with arrival planned for 2030. Its goal is to investigate whether the icy moon Europa has environments that could support life.', area: 'active' },
  { text: 'Europa Clipper will orbit Jupiter rather than Europa itself. Its planned 49 close flybys let it examine the moon while limiting the time it spends in the most intense parts of Jupiter\'s radiation environment.', area: 'active' },
  { text: 'Europa Clipper is designed to investigate habitability, rather than directly detect living organisms. Its instruments will study Europa\'s ice shell, possible ocean, chemistry, and geology to help scientists judge whether suitable conditions exist.', area: 'active' },
  // https://www.esa.int/Science_Exploration/Space_Science/Juice/Juice_factsheet
  { text: 'ESA\'s Juice mission launched on 14 April 2023 and is travelling to Jupiter, with arrival planned for July 2031. It will investigate three icy moons: Ganymede, Callisto, and Europa.', area: 'active' },
  { text: 'Juice is designed to become the first spacecraft to orbit a moon of another planet. Its eventual destination is Ganymede, where it will investigate the moon\'s interior, surface, and magnetic environment.', area: 'active' },
  // https://science.nasa.gov/mission/webb/
  { text: 'The James Webb Space Telescope launched on 25 December 2021 as a NASA, ESA, and Canadian Space Agency mission. Its infrared observations help astronomers study early galaxies, forming stars, and the atmospheres of distant planets.', area: 'active' },
  { text: 'Unlike Hubble, the James Webb Space Telescope does not circle Earth in a low orbit. It operates around the Sun-Earth L2 region, roughly 1.5 million kilometres from Earth, where its sunshield helps keep its instruments cold.', area: 'active' },
  // https://science.nasa.gov/mission/psyche/
  { text: 'NASA\'s Psyche spacecraft launched on 13 October 2023 to investigate a metal-rich asteroid also named Psyche. Studying this unusual world could help scientists understand how the interiors of rocky planets formed.', area: 'active' },

  // https://science.nasa.gov/mission/dragonfly/
  { text: 'NASA\'s Dragonfly is a planned rotorcraft mission to Saturn\'s moon Titan. As of November 2026, launch is targeted no earlier than July 2028 and arrival is expected in late 2034; both dates remain estimates.', area: 'upcoming' },
  { text: 'Dragonfly is designed to fly between research sites on Titan rather than drive like a Mars rover. Its eight rotors will let it sample different landscapes and investigate the chemistry that can precede the emergence of life.', area: 'upcoming' },
  { text: 'Dragonfly will investigate Titan\'s habitability and prebiotic chemistry, rather than directly search for living organisms. Comparing materials from different sites could reveal how complex organic chemistry develops on an icy world.', area: 'upcoming' },
  // https://www.esa.int/Science_Exploration/Space_Science/LISA/LISA_factsheet
  // https://science.nasa.gov/mission/lisa/
  { text: 'LISA, the Laser Interferometer Space Antenna, is an ESA-led mission with NASA participation. As of November 2026, launch is planned for around 2035 to study gravitational waves from space; that date is an estimate.', area: 'upcoming' },
  { text: 'LISA will use three spacecraft arranged in a huge triangle, with sides about 2.5 million kilometres long. Laser measurements between them will look for tiny changes caused by gravitational waves passing through space.', area: 'upcoming' },
  { text: 'LISA will study the Universe through gravitational waves rather than ordinary images. It is designed to detect low-frequency signals from sources such as merging massive black holes that ground-based detectors cannot observe in the same way.', area: 'upcoming' },
];
