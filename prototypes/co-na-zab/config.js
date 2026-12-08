// PROTOTYPE - NOT FOR PRODUCTION
// Question: Czy swipe'owanie prawdziwych lokali z miasta, przefiltrowanych pod towarzystwo i kolejkę, prowadzi do decyzji gdzie jemy szybciej i przyjemniej niż Google Maps?
// Date: 2026-12-07
// Every tuning value lives here, each with value, min, max and step. The app reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // simulated data (Google ratings, other users' reviews, queues) is seeded from this and the place id
  volume: { value: 0.4, min: 0, max: 1, step: 0.05 },

  // --- Search (OpenStreetMap) ---
  search_radius: { value: 2000, min: 300, max: 10000, step: 100 },   // metres: the distance slider's start, ends and step
  walk_speed: { value: 80, min: 40, max: 120, step: 5 },             // metres a minute on foot, for "ok. N min pieszo"
  walk_max: { value: 30, min: 5, max: 90, step: 5 },                 // minutes on foot past which the hint switches to car or transit
  ride_speed: { value: 350, min: 100, max: 1000, step: 25 },         // metres a minute by car or transit, in town
  loc_timeout: { value: 12, min: 3, max: 60, step: 1 },              // seconds to wait for the phone's location
  far_km: { value: 30, min: 2, max: 200, step: 1 },                  // farther than this from the city and distances count from its centre
  cache_move_m: { value: 300, min: 50, max: 3000, step: 50 },        // reuse saved places when you moved less than this
  max_places: { value: 400, min: 50, max: 1000, step: 25 },          // how many OSM objects Overpass may return
  deck_size: { value: 60, min: 10, max: 200, step: 5 },              // cards dealt per search, best scored first
  net_timeout: { value: 25, min: 5, max: 60, step: 1 },              // seconds one server may take before it counts as down
  mirror_stagger: { value: 4, min: 0, max: 15, step: 0.5 },          // seconds before the next Overpass mirror joins the race
  cache_days: { value: 7, min: 0, max: 60, step: 1 },                // a city's places are reused this long before a fresh search

  closing_soon: { value: 45, min: 0, max: 180, step: 5 },           // minutes before closing when a card warns "zamyka się za"
  auth_delay: { value: 0.7, min: 0, max: 3, step: 0.1 },             // seconds the demo sign-up and log-in pretend to talk to a server

  // --- Queue filter ---
  queue_limit: { value: 15, min: 0, max: 60, step: 1 },              // minutes; "nie chcę czekać" drops places whose usual wait is longer
  queue_popular_bonus: { value: 14, min: 0, max: 40, step: 1 },      // minutes added for chain/brand/very central places
  queue_center_radius: { value: 900, min: 100, max: 3000, step: 50 },// metres from the centre counted as "busy centre"

  // --- Company scoring (sam / randka / rodzina) ---
  company_match: { value: 3, min: 0, max: 10, step: 0.5 },           // score for a venue type the company promotes
  company_tag_bonus: { value: 2, min: 0, max: 10, step: 0.5 },       // per supporting OSM tag (outdoor_seating, highchair, wine...)
  craving_match: { value: 4, min: 0, max: 10, step: 0.5 },           // score for matching a chosen food icon
  shuffle: { value: 1.5, min: 0, max: 5, step: 0.1 },                // random spread so decks differ between searches

  // --- Swipe feel ---
  swipe_threshold: { value: 100, min: 40, max: 250, step: 5 },       // px of drag that counts as a decision
  swipe_tilt: { value: 0.06, min: 0, max: 0.2, step: 0.01 },         // degrees of tilt per px dragged
  fly_time: { value: 0.32, min: 0.1, max: 1, step: 0.02 },           // seconds for a card to leave the screen

  // --- Simulated ratings (stand-ins until Google Places and a server) ---
  google_min: { value: 3.7, min: 1, max: 5, step: 0.1 },             // lowest simulated Google rating
  google_max: { value: 4.8, min: 1, max: 5, step: 0.1 },             // highest simulated Google rating
  gembed_height: { value: 230, min: 150, max: 450, step: 10 },       // px height of the Google Maps frame on a card
  gembed_zoom: { value: 17, min: 12, max: 20, step: 1 },             // map zoom inside the Google frame
  sample_reviews: { value: 4, min: 0, max: 8, step: 1 },             // sample reviews from other users per place

  // --- Photos ---
  photo_max_px: { value: 720, min: 240, max: 1600, step: 40 },       // longest side of a stored meal photo
  photo_quality: { value: 0.72, min: 0.3, max: 0.95, step: 0.01 },   // JPEG quality of a stored meal photo
  photos_per_review: { value: 4, min: 1, max: 10, step: 1 },

  // --- Profile levels ---
  pts_match: { value: 1, min: 0, max: 10, step: 1 },
  pts_review: { value: 10, min: 0, max: 50, step: 1 },
  pts_photo: { value: 5, min: 0, max: 50, step: 1 },
  level_2: { value: 20, min: 1, max: 200, step: 1 },   // Odkrywca smaków
  level_3: { value: 60, min: 1, max: 500, step: 1 },   // Smakosz
  level_4: { value: 120, min: 1, max: 1000, step: 1 }, // Znawca smaków
  level_5: { value: 250, min: 1, max: 2000, step: 1 }, // Lokalny krytyk
};
