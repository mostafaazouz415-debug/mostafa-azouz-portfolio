// Site-wide facts agreed with Mostafa (see the portfolio-planning skill). Language-neutral data only.
export const site = {
  heroPhoto: {
    src: "/images/hero/mostafa-2026.webp",
    width: 787,
    height: 992,
  },
  // new name whenever the CV changes, so no browser serves a cached old copy (old path keeps the same file)
  cv: "/cv/Mostafa-Azouz-CV-2026.pdf",
  // contact details, all taken from the CV
  contact: {
    email: "mostafa.azouz415@gmail.com",
    phone: "+20 101 929 7612",
    phoneHref: "tel:+201019297612",
    whatsapp: "https://wa.me/201019297612",
    linkedin: "https://www.linkedin.com/in/mostafa-azouz",
    behance: "https://www.behance.net/mostafa-Azoz",
    github: "https://github.com/mostafaazouz415-debug",
    portfolio: "https://drive.google.com/drive/folders/11gZh3Z63KA8kdNpIyDKZE98cm4pLAgDg",
    github: "https://github.com/mostafaazouz415-debug",
    // contact form delivery: Web3Forms emails every submission to the address the access key was
    // created with. The key is public by design (it can only send to that address), so it lives in
    // the code and works on any host without extra setup.
    formEndpoint: "https://api.web3forms.com/submit",
    formKey: "f4147dcf-193d-47b2-9587-0edf0e98f738",
  },
} as const;
