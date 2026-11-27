export interface Short {
  title: string;
  id: string;
  guest: string;
}

// All 22 Shorts from https://www.youtube.com/@Shortstaxmedia/shorts,
// IDs captured Nov 19, 2026, in page display order. Titles as shown.
export const shorts: Short[] = [
  { title: "Why are you really building games? | EFWSOT with Michael Rubinelli", id: "gmOeY7b0pvU", guest: "Michael Rubinelli" },
  { title: "EFWSOT with Walter Ianneo | Artists need to share their POV", id: "A7gTqRixzMI", guest: "Walter Ianneo" },
  { title: "Bringing solutions is what makes a leader. | EFWSOT with Christopher Bergstresser", id: "vw0UJiVPJiM", guest: "Christopher Bergstresser" },
  { title: "Lose your Gig? Keep Building | EFWSOT with Jay Brown", id: "wwEtHbAK6y0", guest: "Jay Brown" },
  { title: "Why Your Paper Resume Won't Get You Hired in Gaming | EFWSOT with Ben Cammarano", id: "p1wM-dcko5o", guest: "Ben Cammarano" },
  { title: "The \"Cerny Method\" of Building Indie Games | EFWSOT with Lyle Hall", id: "GQQtTLMsiVY", guest: "Lyle Hall" },
  { title: "The Golden Rule of Brand Building: Deposits vs. Withdrawals | EFWSOT with Glenn Chin", id: "n7GsWso8hyg", guest: "Glenn Chin" },
  { title: "\"If your work isn't what you love, then something isn't right.\" | EFWSOT with Marjorie Martin", id: "MLPEngM4P_k", guest: "Marjorie Martin" },
  { title: "AI is accelerating dev teams | EFWSOT with Andrea Benavides", id: "hsIyJqbuBog", guest: "Andrea Benavides" },
  { title: "What's Your Plus One? | EFWSOT with Barry Dorf", id: "5qUwkeSCmHE", guest: "Barry Dorf" },
  { title: "The best leaders aren't afraid of the hard conversations - EFWSOT with Jake Neri", id: "wD4coc0hfTo", guest: "Jake Neri" },
  { title: "'We are the identity of our developments, not the ego of them.' - EFWSOT with Matt Scibilia", id: "lAIKhOwEi4g", guest: "Matt Scibilia" },
  { title: "Before The Matrix there was Jordon in Flight...and Shaq Fu! - EFWSOT with Mark Day", id: "0yRPUEAsOGk", guest: "Mark Day" },
  { title: "Do you speak the language of your customers? - EFWSOT with Barry OReilly", id: "UCSGXKSooyk", guest: "Barry OReilly" },
  { title: "Early Access = Big Wins for Indie Developers - EFWSOT with Dan Wasson", id: "ZzJGZQZTrAg", guest: "Dan Wasson" },
  { title: "Sometimes the Common Enemy is You - EFWSOT with Barry OReilly", id: "sFw49vPYXck", guest: "Barry OReilly" },
  { title: "What Indie Devs Don't Know - EFWSOT with Adam Bellin", id: "yuZ0dxDo0O8", guest: "Adam Bellin" },
  { title: "Seamless Videogame Transitions = Brain-Approved Storytelling - EFWSOT with Adam Bellin", id: "JrF1_JB5PfU", guest: "Adam Bellin" },
  { title: "South Park Jesus vs Santa on Tiger Woods '99? Oops - EFWSOT with Adam Bellin", id: "FxtXmGlc_Kk", guest: "Adam Bellin" },
  { title: "Stop Waiting for AI to be 100% Perfect - EFSWOT with Andrew Walker", id: "ZfVteH88uJA", guest: "Andrew Walker" },
  { title: "How to Build a 3D Engine from a Book - EFWSOT with Adam Bellin", id: "-JFiZ5hXBRc", guest: "Adam Bellin" },
  { title: "Move Past Either/Or Thinking - EFWSOT with Rob Martyn", id: "HTir_DEXD4U", guest: "Rob Martyn" },
];

export const shortThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;
