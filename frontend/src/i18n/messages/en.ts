/**
 * Interface wording (buttons, labels, hints, messages), grouped by feature. Page content
 * (headings, body copy) lives in `src/constants/`. Functions build sentences with values in
 * them, so a translation can reorder words freely.
 */
export const en = {
  site: {
    announcementLabel: "Announcement",
    primaryNavLabel: "Primary",
    footerNavLabel: "Footer",
  },
  nav: {
    menu: "Menu",
    services: "Services",
  },
  search: {
    open: "Search",
    title: "Search services",
    inputLabel: "Search services",
    placeholder: "Search treatments, e.g. back, relax, pregnancy",
    close: "Close search",
    allServices: "All services",
    results: (count: number) => `${count} ${count === 1 ? "service" : "services"} found`,
    noResults: (query: string) => `No services match “${query}”.`,
    browseAll: "Browse all services",
  },
  servicesMenu: {
    filterLabel: "Filter services",
    listLabel: "Services",
    allListLabel: "All services",
    previous: "Previous services",
    next: "Next services",
  },
  gallery: {
    scrollLeft: "Scroll photos left",
    scrollRight: "Scroll photos right",
  },
  carousel: {
    next: "Next slide",
    position: (index: number, total: number) => `${index} of ${total}`,
  },
  video: {
    play: "Play video",
    pause: "Pause video",
  },
  booking: {
    duration: "Duration",
    minutes: (minutes: number) => `${minutes} min`,
    durationRange: (minutes: readonly number[]) => `${minutes.join(" / ")} min`,
    bookNow: "Book now",
    included: "What's included",
    cancellation: "Reschedule or cancel free of charge up to 24 hours before.",
    /** Under "Book now", which leaves the site for Restora's booking page. */
    onFresha: "Opens our booking page on Fresha, where you choose your time.",
  },
  links: {
    /** Read after the name of a link to another site (Fresha, WhatsApp). */
    newTab: "opens in a new tab",
  },
  price: {
    usually: "Usually",
    perPerson: "per person",
    /** For a length with no listed price; Fresha shows it during booking. */
    onRequest: "Price shown when you book",
  },
  steps: {
    previous: "Previous step",
    next: "Next step",
    position: (index: number, total: number) => `${index} of ${total}`,
  },
  reviews: {
    empty: "No reviews yet. Had this treatment with us? We would love to hear how it felt.",
    share: "Share your experience",
    summary: (average: number, count: number) =>
      `${average} out of 5 · ${count} ${count === 1 ? "review" : "reviews"}`,
    rated: (rating: number) => `Rated ${rating} out of 5`,
    seeAll: (count: number) => `${count} ${count === 1 ? "review" : "reviews"}`,
  },
  blog: {
    allPosts: "All posts",
    postsLabel: "Posts",
    readingTime: (minutes: number) => `${minutes} min read`,
    readPost: "Read the post",
    morePosts: "More from the blog",
  },
  comingSoon: {
    timerLabel: "Time until our website opens",
    opensOn: (date: string) => `Opening ${date}`,
    almostThere: "Opening any moment now.",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    minutesLabel: (minutes: number) => `${minutes} minutes`,
    was: (price: number) => `AED ${price}`,
    save: (amount: number) => `save ${amount}`,
  },
  contactForm: {
    formLabel: "Contact us",
    requiredNote: "* indicates a required field",
    name: "First and last name",
    email: "Email",
    reason: "Contact reason",
    topic: "Topic",
    details: "Tell us the details",
    honeypot: "Website",
    submit: "Submit",
    sending: "Sending…",
    agreement: "By submitting this form, you agree to our",
    privacyPolicy: "Privacy Policy",
  },
  attachments: {
    hint: (maxFiles: number, maxMegabytes: number) =>
      `(Optional) Up to ${maxFiles} images (JPG, PNG or WebP), ${maxMegabytes} MB in total.`,
    dropzone: "Drag or paste images here.",
    upload: "Upload",
    uploadHidden: " images",
    listLabel: "Attached images",
    remove: (fileName: string) => `Remove ${fileName}`,
  },
  newsletter: {
    emailLabel: "Email address",
    subscribe: "Subscribe",
    subscribing: "Subscribing…",
    agreement: "By signing up, you agree to our",
    privacyPolicy: "Privacy Policy",
  },
  whatsapp: {
    /** Over the phone number, which can be called or messaged. */
    callOrMessage: "Call or WhatsApp",
    chat: "Chat on WhatsApp",
    hours: "Hours",
  },
  formMessages: {
    tooManyAttempts: "Too many attempts from your connection. Please try again in a few minutes.",
    checkFields: "Please check the highlighted fields.",
    contactSent: "Thank you, your message is on its way. We'll be in touch soon.",
    newsletterJoined: "Thank you, you're on the list.",
    invalidEmail: "Please enter a valid email address.",
    nameRequired: "Please enter your name.",
    nameTooLong: "Please shorten your name.",
    reasonRequired: "Please choose a contact reason.",
    topicRequired: "Please add a topic.",
    topicTooLong: "Please shorten the topic.",
    detailsTooShort: "Please tell us a little more.",
    detailsTooLong: (max: number) => `Please keep your message under ${max} characters.`,
    tooManyFiles: (max: number) => `You can attach up to ${max} images.`,
    wrongFileType: "Attachments must be JPG, PNG or WebP images.",
    filesTooLarge: (megabytes: number) => `Attachments must total under ${megabytes} MB.`,
    notAnImage: "One of the attachments is not a valid image.",
  },
} as const;

/** The shape every language file must match. */
export type Messages = typeof en;
