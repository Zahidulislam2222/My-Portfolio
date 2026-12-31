import { z } from "zod";

// For each project: who it is for, two or three things that went wrong and how they ended,
// and the public document. Facts come from the project documents and dated release records.
// Clients who asked for it, and the client of the security rescue, stay anonymous.

const challengeSchema = z.object({
  problem: z.string().min(1),
  fix: z.string().min(1),
  result: z.string().min(1),
});

const evidenceSchema = z.object({
  engagement: z.object({
    // "My product" is on sale at mehzsolution.com.
    type: z.enum(["My product", "Client project", "Independent build"]),
    client: z.string().optional(),
    detail: z.string().min(1),
  }),
  challenges: z.array(challengeSchema).min(2).max(3),
  // Optional only where no public document matches the page (see the evidence test).
  document: z
    .object({
      label: z.string().min(1),
      file: z.string().regex(/^[a-z0-9-]+\.pdf$/),
    })
    .optional(),
});

export type ProjectEvidence = z.infer<typeof evidenceSchema>;

export const documentBasePath = "/docs/";

export const projectEvidence = z.record(evidenceSchema).parse({
  "replylatch": {
    "engagement": {
      "type": "My product",
      "detail": "For businesses that get requests from a website form and answer too late. Agencies can run it for their own customers with a separate licence."
    },
    "challenges": [
      {
        "problem": "A fresh installation never sent its first message. The ready-made rule wrote an email, and the person had only left a phone number.",
        "fix": "Connecting SMS now turns that rule into an SMS rule, and the page shows which channel can reach whom.",
        "result": "Installed again from the download, the way a buyer does it: 41 of 41 checks instead of 35, and the first message left about one second after the form."
      },
      {
        "problem": "The answers \"Disagree\" and \"Opt out\" on a form counted as permission, because the program only looked for words that mean no.",
        "fix": "I turned it around. Only a clear yes counts, or the exact words the owner of the form wrote down, and a no always wins.",
        "result": "Found in a review before it went on sale. Tests now try refusals in several languages."
      },
      {
        "problem": "Somebody deleted one person in Pipedrive, and the app reported the whole connection as broken.",
        "fix": "The real service answers differently than its documentation says. The app now asks whether the person was deleted and creates a new entry.",
        "result": "Repeated with a real Pipedrive account: it failed before and saved after. Zoho had the same fault and got the same repair."
      }
    ],
    "document": {
      "label": "Technical overview · December 31, 2026 (PDF)",
      "file": "replylatch-technical-overview.pdf"
    }
  },
  "voicebridge": {
    "engagement": {
      "type": "My product",
      "detail": "For businesses that miss calls: clinics, salons, repair and home services, offices. Agencies can run it for their own customers with a separate licence."
    },
    "challenges": [
      {
        "problem": "In the first live test calls it said 11:00 was taken, although it was free. Every test with a correct request had passed.",
        "fix": "The program had shown the voice only a few example times, and the AI filled the gap by itself. It now gets every other free time of that day.",
        "result": "The same situation, repeated as a live call, ended with the right answer."
      },
      {
        "problem": "Everything was tested and online, and a second review still found a way for a stranger with a hidden number to cancel somebody's booking.",
        "fix": "A repeated booking is now confirmed only to the same call or the real number, and the secret booking number stays secret.",
        "result": "Found before it went on sale. The new tests fail on the old code and pass on the new."
      },
      {
        "problem": "A test copy made from a backup could have taken over the live phones, because it carried the real keys.",
        "fix": "A copy under another address now contacts nobody until the owner switches it on, and a restore keeps the old data until the app is healthy.",
        "result": "Tried on a fresh server: the newer backup was refused, the broken one undone, and the copy stayed quiet."
      }
    ],
    "document": {
      "label": "Technical overview · December 31, 2026 (PDF)",
      "file": "voicebridge-technical-overview.pdf"
    }
  },
  "ftm-law-firm-booking": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "Work for an immigration law firm through its marketing agency, since November 2026: website, booking, client records, case files and ad tracking."
    },
    "challenges": [
      {
        "problem": "A tool from another company, with access to the firm's client records, deleted all 12,527 contacts and much of the setup within 28 minutes.",
        "fix": "I restored them from the system's own log and rebuilt each contact's labels from its history. Then I tested how everything behaved, because the log did not list every setting.",
        "result": "Every contact, card and field was back the same day, and the booking times of all seven lawyers were confirmed."
      },
      {
        "problem": "1,718 matters sat in the old system, and it was being switched off.",
        "fix": "Every matter, note and file was copied to the right client. New cards were placed by what the old documents really said, and never in the step that reports a sale to Google Ads.",
        "result": "1,717 moved without an error. The last one was empty."
      },
      {
        "problem": "Staff opened every case file by hand after a booking.",
        "fix": "The booking is built around the payment. One confirmed payment leads to the appointment, the video link, the card and the file.",
        "result": "Files open in about five minutes, and a check of 620 times found none outside the firm's order of lawyers."
      }
    ],
    "document": {
      "label": "Technical overview · December 20, 2026 (PDF)",
      "file": "ftm-law-firm-booking-technical-overview.pdf"
    }
  },
  "local-business-directory": {
    "engagement": {
      "type": "Client project",
      "client": "Name withheld",
      "detail": "Built for a marketing company in the United States, on their own server and with their own rules, prices and words."
    },
    "challenges": [
      {
        "problem": "With 20,000 businesses loaded, one change took 18.8 seconds to show, and saving waited for it.",
        "fix": "The directory is now built in one pass in the background, and the lists for each category, state and city are prepared ahead.",
        "result": "A change shows after 1 to 1.5 seconds. The same PC serves 2,357 mixed pages a second instead of 277."
      },
      {
        "problem": "Changing a package passed every simulated payment test, and then the real payment service refused it.",
        "fix": "The payment tests moved to Stripe's own test environment, and each membership is locked while it changes.",
        "result": "All ten payment cases pass, with refunds, disputes and failed renewals. A second upgrade at the same moment is refused."
      },
      {
        "problem": "More than a thousand tests had passed, and using the live site like a real person still turned up small faults.",
        "fix": "I walked through complete journeys in all four roles on the live site, with two real inboxes and the CRM open beside it.",
        "result": "Every fault found was repaired, released and checked again on the live site."
      }
    ],
    "document": {
      "label": "Technical overview · December 20, 2026 (PDF)",
      "file": "local-business-directory-technical-overview.pdf"
    }
  },
  "jwalker-knowledge-assistant": {
    "engagement": {
      "type": "Client project",
      "client": "JWALKER Marketing",
      "detail": "For a creator with two YouTube channels, on the creator's WordPress site. Public answers use approved videos only."
    },
    "challenges": [
      {
        "problem": "Public videos and paid lessons come from the same creator, and a public answer must never mix them.",
        "fix": "The public version knows only the approved YouTube videos. The connections to paid material are separate and stay switched off.",
        "result": "Checked on the public home page at the start, with a real answer that named five videos."
      },
      {
        "problem": "After the new panel went live, its close button could not be seen and the send arrow was tiny. The website's theme squeezed every button.",
        "fix": "The panel now brings its own sizes, and my test page copies that rule of the theme.",
        "result": "Measured again on the live page: both icons have their full size, on a computer and on a phone."
      },
      {
        "problem": "A backup that is only tested as a piece of code says nothing about the night it has to run alone.",
        "fix": "I ran the exact command that the timer starts, for the backup and for the daily reading of new videos.",
        "result": "Both work the way they are really started, and the number of passages grew from 25,352 to 27,016."
      }
    ],
    "document": {
      "label": "Case study (PDF)",
      "file": "jwalker-knowledge-assistant-technical-overview.pdf"
    }
  },
  "wordpress-incident-response": {
    "engagement": {
      "type": "Client project",
      "client": "Name withheld",
      "detail": "One server with many hosting accounts and WordPress websites. The client stays anonymous to protect the affected business."
    },
    "challenges": [
      {
        "problem": "Every deleted file was back within seconds.",
        "fix": "I stopped deleting and watched which program wrote the files, with a temporary rule in the server's own log.",
        "result": "The source and all its copies went out in one step instead of another round of cleaning."
      },
      {
        "problem": "The first scan searched for known file names. It could prove an infection, but never the absence of one.",
        "fix": "The new check looks at how code is built and at the running programs, across all accounts.",
        "result": "It was the whole server, and not only the few websites on the first list."
      },
      {
        "problem": "In October the malware returned with loaders the old scanner did not know.",
        "fix": "Evidence first, then five programs stopped, 79 files and six hidden access points in quarantine, and every affected password changed.",
        "result": "A real administrator login passed, together with 18 access checks and 21 tests."
      }
    ],
    "document": {
      "label": "Case study · October 16, 2026 (PDF)",
      "file": "cybersecurity-incident-response-case-study.pdf"
    }
  },
  "riz-dore": {
    "engagement": {
      "type": "Independent build",
      "detail": "For restaurants that want their own orders instead of a delivery platform. You can place a test order yourself; nothing is charged or cooked."
    },
    "challenges": [
      {
        "problem": "Paid orders stayed open when the guest closed the browser too early.",
        "fix": "The payment add-on had read its secret a moment before it was there, and still answered as if all was well. The secret is now ready first.",
        "result": "A test pays, closes the browser, and the order is finished anyway."
      },
      {
        "problem": "Two managers could each refund 20 dollars of a 30 dollar order.",
        "fix": "The sum is read inside a lock, and Stripe is asked first what it has already paid back.",
        "result": "Four refunds at the same moment never go past the price."
      },
      {
        "problem": "The menu took 1.5 seconds and adding a dish up to 29 seconds, with 20 visitors at once on one PC.",
        "fix": "Prepared pages, fewer questions to the database, and Stripe's script only on the page that needs it.",
        "result": "31 milliseconds for the menu, and at most 1.9 seconds to add a dish."
      }
    ],
    "document": {
      "label": "Technical overview · December 31, 2026 (PDF)",
      "file": "riz-dore-technical-overview.pdf"
    }
  },
  "solvane": {
    "engagement": {
      "type": "Independent build",
      "detail": "For shops whose products are bought by their shape. You can turn every product and go through the checkout yourself; nothing is charged or shipped."
    },
    "challenges": [
      {
        "problem": "The return form offered pieces that had already come back.",
        "fix": "The page and the server had counted in two different ways. They now share one count.",
        "result": "Only what can still come back is offered, and tests cover the rule."
      },
      {
        "problem": "The large product photo covered sizes and reviews while scrolling on a wide screen.",
        "fix": "The photo now ends above the text.",
        "result": "Found by walking through every section of the shop, and checked at all sizes since."
      },
      {
        "problem": "The privacy page promised that names of team members disappear after 180 days, but one list kept them.",
        "fix": "All three lists are covered now.",
        "result": "A test compares the promise with what the shop really deletes."
      }
    ],
    "document": {
      "label": "Technical overview · December 31, 2026 (PDF)",
      "file": "solvane-technical-overview.pdf"
    }
  },
  "business-connector": {
    "engagement": {
      "type": "Independent build",
      "detail": "For small businesses that use Claude. Claude, HubSpot, Google Calendar and Stripe belong to their companies; the connector, the approval page and the apps are mine."
    },
    "challenges": [
      {
        "problem": "When the answer from a calendar gets lost, sending the change again could book the same visit twice.",
        "fix": "The program saves that it is sending, and after a lost answer it reads the calendar instead of trying again.",
        "result": "Tests with lost answers end with one booking or one customer, never two."
      },
      {
        "problem": "A second AI that reviewed the code took out nine safety rules, one at a time. All tests still passed.",
        "fix": "Each rule got a test of its own that goes around the normal page, and I watched every one of them fail first.",
        "result": "Then 20 rules were taken out one by one, and all 20 were noticed."
      },
      {
        "problem": "An AI draft can be wrong, or be led astray by text in a note.",
        "fix": "Code looks up the owner's prices, and issuing needs the owner's device lock.",
        "result": "In 147 scored runs from written notes it found 99.7% of the expected lines and no wrong item. Notes with hidden orders had no effect."
      }
    ],
    "document": {
      "label": "Technical overview · December 26, 2026 (PDF)",
      "file": "business-connector-technical-overview.pdf"
    }
  },
  "yuktha-wellness": {
    "engagement": {
      "type": "Client project",
      "client": "Yuktha Wellness",
      "detail": "Milestone work for a women's health startup in India: their assistant, the web chat and the WhatsApp connection."
    },
    "challenges": [
      {
        "problem": "A passage can sound right and still not answer the question.",
        "fix": "Two kinds of search, a second model that sorts the finds, and a comparison of the answer with its sources.",
        "result": "Tried with recorded question sets in several languages."
      },
      {
        "problem": "An emergency can be written in any language and in any spelling.",
        "fix": "Fixed rules look for it before anything is searched or written, also when a language is typed in Latin letters.",
        "result": "The recorded cases get the right crisis answer."
      },
      {
        "problem": "Sentences of the assistant could end up in the memory about a user.",
        "fix": "Facts from the person and text from the assistant are stored apart, and old mixed entries are left out.",
        "result": "Only what somebody said about themselves is remembered."
      }
    ],
    "document": {
      "label": "Case study (PDF)",
      "file": "yuktha-wellness-technical-overview.pdf"
    }
  },
  "ftm-sms-followup": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "For a marketing agency that sends booking and follow-up texts for the businesses it looks after."
    },
    "challenges": [
      {
        "problem": "The confirmation showed only name, date and time, and consent as raw TRUE and FALSE.",
        "fix": "One website now sends the full booking in clear words, built from its own settings.",
        "result": "Customer and business get the same text, and the other eight websites stayed as they were."
      },
      {
        "problem": "A refused or unclear answer from the text service could still mark a person as \"sent\".",
        "fix": "The workflow waits for the acceptance of exactly that message and refuses to guess.",
        "result": "Checked without sending a paid text: accepted messages are marked, unclear ones are not."
      },
      {
        "problem": "Somebody who had said no could still be chosen for a later campaign.",
        "fix": "A clear no now ends the consent for that person on that website. What was sent before stays on record.",
        "result": "Tests cover accepted, refused, failed and unclear cases."
      }
    ],
    "document": {
      "label": "Technical overview · October 20, 2026 (PDF)",
      "file": "ftm-sms-followup-technical-overview.pdf"
    }
  },
  "ftm-social-media": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "For a marketing agency with medical spas as clients: planning, review and approval of their campaigns."
    },
    "challenges": [
      {
        "problem": "The AI wrote texts that would fit any business, because it never saw the picture.",
        "fix": "It now gets the chosen picture, or one frame of the video, together with the task.",
        "result": "Two live runs of 50 posts passed."
      },
      {
        "problem": "An interrupted release left the live system half new and half old.",
        "fix": "I compared every file first, continued from the exact difference and compared again.",
        "result": "All 38 files are the same in both places."
      },
      {
        "problem": "Real use reached the limit of the data service, and the work stopped.",
        "fix": "The platform now reads and writes less, and it has a defined answer for the moment the limit is reached.",
        "result": "The repair passed 17 of 17 reliability checks."
      }
    ],
    "document": {
      "label": "Technical overview (PDF)",
      "file": "ftm-social-media-technical-overview.pdf"
    }
  },
  "ftm-seo-automation": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "For a marketing agency that looks after the WordPress websites of its clients."
    },
    "challenges": [
      {
        "problem": "The panel looked fine while the worker behind it had stopped.",
        "fix": "Separate checks for the panel and for the worker, and an automatic restart.",
        "result": "All twelve recovery checks passed in September."
      },
      {
        "problem": "Some titles never found their page, because the website and the tool wrote the same characters differently.",
        "fix": "Quotes, dashes and special characters are brought into one form on both sides before comparing.",
        "result": "Changes land on the right page instead of being skipped without a word."
      },
      {
        "problem": "The AI borrowed details from its examples, such as another trade or a fixed city.",
        "fix": "The trade is given and locked, the city comes from the page itself, and fixed rules repair the rest.",
        "result": "Every page is checked on its own."
      }
    ],
    "document": {
      "label": "Case study (PDF)",
      "file": "ftm-seo-automation-technical-overview.pdf"
    }
  },
  "groza-accessibility": {
    "engagement": {
      "type": "Client project",
      "client": "Groza Learning Center",
      "detail": "An Upwork contract for a tutoring and test preparation center."
    },
    "challenges": [
      {
        "problem": "More than 200 weak color contrasts came from styles spread over more than 30 pages.",
        "fix": "The colors are corrected in one place on the server, so every page picks them up.",
        "result": "The checked article went from 180 contrast errors to 0."
      },
      {
        "problem": "Pictures, links, buttons and form fields had no names a screen reader could say.",
        "fix": "Names, labels, headings and the skip link were repaired in the same snippet.",
        "result": "More than 100 errors fixed without changing a theme or plugin file."
      }
    ]
  },
  "mediconnect-v3": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own healthcare platform, open source under the MIT license. The public website is open; accounts for the apps are given by invitation."
    },
    "challenges": [
      {
        "problem": "A chat message took up to 15 seconds to appear, or a reload of the page.",
        "fix": "Messages are stored first and then pushed to the other screen over an open connection.",
        "result": "0.8 and 1.0 seconds, measured between two accounts."
      },
      {
        "problem": "Stripe's messages about payments were refused, five out of five.",
        "fix": "The first signed-in booking on the live system showed it, and the service that receives them was repaired.",
        "result": "Four of four accepted, and each one was used once."
      },
      {
        "problem": "Patient search and prescriptions were open to more doctors than they should be.",
        "fix": "Only a doctor who treats the person, and whose papers are approved, can see or prescribe.",
        "result": "The rule is checked on the server for every request."
      }
    ],
    "document": {
      "label": "Technical overview · December 25, 2026 (PDF)",
      "file": "mediconnect-technical-overview.pdf"
    }
  },
  "chronos": {
    "engagement": {
      "type": "Independent build",
      "detail": "For shops that want to keep WooCommerce and still have a fast front of their own."
    },
    "challenges": [
      {
        "problem": "A customer can come back from the payment page as if all went well, while the order says something else.",
        "fix": "Prices come from WooCommerce, each order belongs to one person, and only a signed message from Stripe counts as paid.",
        "result": "222 shop checks and 33 checks in three browsers passed in October."
      },
      {
        "problem": "The AI guide went silent when its only approved provider dropped out, and each failed call ate a quarter of its budget.",
        "fix": "It can now use two providers that keep no data, and a call reserves only its own small cost.",
        "result": "12 of 13 live questions were answered as expected, tricks included, in about one second."
      },
      {
        "problem": "The sign-in page told strangers which email address has an account, and there was no regular backup.",
        "fix": "The same answer for known and unknown addresses, an encrypted backup on another server every night, and a practised rebuild.",
        "result": "37 of 37 account checks pass on the live site."
      }
    ],
    "document": {
      "label": "Technical overview · November 25, 2026 (PDF)",
      "file": "chronos-technical-overview.pdf"
    }
  },
  "regenai-shopify": {
    "engagement": {
      "type": "Independent build",
      "detail": "For shops that want help with support and still want a person to decide about money."
    },
    "challenges": [
      {
        "problem": "A suggestion from the AI must never turn into a refund that nobody read.",
        "fix": "Fixed rules say what is possible, a person approves the exact amount and text, and an unclear result waits for a person.",
        "result": "One approval, one refund of $149.00 in Shopify's test mode, one email. The second approval was refused."
      },
      {
        "problem": "The AI's reply could promise more money than was approved.",
        "fix": "The program writes the sentence about the money. The AI writes only the words around it.",
        "result": "26 questions went to the real model. An automatic check marked nine answers. The AI that helped me build it read them and found all nine safe."
      },
      {
        "problem": "The automatic accessibility checks passed, but a screen reader lost its place in the chat.",
        "fix": "Focus and announcements were repaired, and a run with a real screen reader joined the checks.",
        "result": "All nine steps of the shopping journey pass with NVDA, run by a script."
      }
    ],
    "document": {
      "label": "Technical overview · December 22, 2026 (PDF)",
      "file": "regenai-build-snapshot.pdf"
    }
  },
  "equipcert": {
    "engagement": {
      "type": "Independent build",
      "detail": "For companies that have to inspect equipment and prove it later."
    },
    "challenges": [
      {
        "problem": "The small tests passed while real work was broken: an inspection saved offline was not sent when the app was opened again.",
        "fix": "New tests use the whole app like an inspector does, from the photo to the signature, offline too.",
        "result": "They found fifteen faults. All are repaired, and each has a test of its own."
      },
      {
        "problem": "Both apps asked for consent to sign, and neither of them saved it.",
        "fix": "The server now stores who agreed and to which wording, and the database refuses a signed inspection without it.",
        "result": "28 of 28 checks for separate teams and records pass, offline inspections included."
      },
      {
        "problem": "The live database fell asleep. The free plan stops it after a quiet week, although a wake-up job had reported success.",
        "fix": "The job had asked a page that never touched the database. It now asks the database itself, every day.",
        "result": "It reports success only when a real answer comes back."
      }
    ],
    "document": {
      "label": "Technical overview · November 25, 2026 (PDF)",
      "file": "equipcert-technical-overview.pdf"
    }
  },
  "vericommerce-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "For shops that need product answers they can stand behind."
    },
    "challenges": [
      {
        "problem": "A quotation could cover only one half of a question and still look like a full answer.",
        "fix": "The program answers only when each part is covered, and it checks the choice of the outside AI by fixed rules.",
        "result": "All five questions with one undocumented half were handled correctly."
      },
      {
        "problem": "Saving a text to the store a second time, after an unclear answer, could publish it twice or report a success that never happened.",
        "fix": "It reads the live text first, writes once and reads back. Taking a change back works only if the store still shows what was published.",
        "result": "Tried on a real Shopify test store: published, read back, and reversed to the exact old text."
      },
      {
        "problem": "With many quiet workspaces, a job could wait up to 39.9 seconds.",
        "fix": "The worker now asks only for workspaces that have work.",
        "result": "0.2 seconds, with 100 and with 1,000 workspaces."
      }
    ],
    "document": {
      "label": "Technical overview · December 12, 2026 (PDF)",
      "file": "vericommerce-ai-technical-overview.pdf"
    }
  },
  "healthcode-analysis": {
    "engagement": {
      "type": "Independent build",
      "detail": "For publishers who write about sensitive subjects. The articles are for learning and are not medical advice."
    },
    "challenges": [
      {
        "problem": "An AI answer on a health site can give unsafe advice or miss an emergency.",
        "fix": "Eight checks in a fixed order, answers only from the site's own pages, and the emergency line always visible.",
        "result": "12 of 12 medical requests refused. One emergency in eight was not recognised as one, but it was stopped before the AI was asked."
      },
      {
        "problem": "After an import, old pages could point to new styles and look broken.",
        "fix": "The styles and the page cache are now renewed together after every import.",
        "result": "63 original addresses kept working, and 13 browser journeys passed."
      },
      {
        "problem": "Every page sent the same security rule twice, and the site's own rule blocked one of its scripts.",
        "fix": "One place now sends the rule, and the script was repaired.",
        "result": "13 of 13 browser checks pass without an error."
      }
    ],
    "document": {
      "label": "Technical overview · December 4, 2026 (PDF)",
      "file": "healthcode-analysis-technical-overview.pdf"
    }
  },
  "adrevora-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "For businesses and agencies that spend money on ads and want to see what came back."
    },
    "challenges": [
      {
        "problem": "A stage in the client list could count as income, and money without a source was spread over all campaigns.",
        "fix": "Only recorded payments count, and money without a source is shown as unknown, with the reason.",
        "result": "25,540 records match the ledger with no difference in all three ways of counting."
      },
      {
        "problem": "A payment message can arrive twice, late, forged or from the wrong account.",
        "fix": "The signature, the time, the account and the test mode are checked, and each message counts once.",
        "result": "Seven repeated messages changed nothing. Forged, old and foreign ones were refused."
      },
      {
        "problem": "An AI that writes ads can invent numbers.",
        "fix": "Drafts are built from numbers that code has collected, and each must pass a check. If it fails, a fixed text takes its place.",
        "result": "The assistant answered 37 of 37 covered questions and declined the 12 that did not belong there."
      }
    ],
    "document": {
      "label": "Technical overview · November 25, 2026 (PDF)",
      "file": "adrevora-ai-technical-overview.pdf"
    }
  },
  "praxisforge-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "For teams that want AI to prepare the work and a person to decide. You can run it on your own server."
    },
    "challenges": [
      {
        "problem": "When an AI worker was interrupted, its task could get lost or be finished twice.",
        "fix": "The database knows who owns a task at any moment, and an old owner is refused.",
        "result": "A worker was stopped on purpose in the middle of a live task. Another one took over and finished it."
      },
      {
        "problem": "An approval could be used a second time, or for something that had changed since.",
        "fix": "Every approval carries the fingerprint of the exact action, and the program that sends never repeats.",
        "result": "Changed and repeated approvals were refused, in a live run and in the planned attacks."
      },
      {
        "problem": "An encrypted backup says nothing about whether it can be restored.",
        "fix": "I restored it into an empty database and started the application on the copy.",
        "result": "35 tables were checked, and the application ran again after about a minute."
      }
    ],
    "document": {
      "label": "Technical overview · December 7, 2026 (PDF)",
      "file": "praxisforge-ai-technical-overview.pdf"
    }
  },
  "synqharbor-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "For agencies and teams that use AI for client work and need a clear record of who approved what."
    },
    "challenges": [
      {
        "problem": "A small edit after the approval could leave the old yes standing.",
        "fix": "Each approval belongs to one exact version. Any change makes it invalid, and client and developer need separate accounts.",
        "result": "Tests cover old approvals, two edits at once and access that was taken away."
      },
      {
        "problem": "A worker that woke up late could publish its result after another one had taken over.",
        "fix": "Work is lent for a limited time, and a late worker is refused. After an unclear answer from GitHub, the program looks first.",
        "result": "Work survives a restart, and nothing is published twice in the tests."
      },
      {
        "problem": "Restoring a backup could bring back a file its owner had deleted for good.",
        "fix": "Deletions are written down and applied again after every restore.",
        "result": "Tried in restore drills, and a test deletes a file while the AI is reading it."
      }
    ],
    "document": {
      "label": "Technical overview · December 10, 2026 (PDF)",
      "file": "synqharbor-ai-technical-overview.pdf"
    }
  },
  "fleetwright": {
    "engagement": {
      "type": "Independent build",
      "detail": "For routine work in web portals that have no programming interface, such as freight boards and maintenance orders."
    },
    "challenges": [
      {
        "problem": "A browser can die after the website accepted the order and before anybody heard about it.",
        "fix": "The job gets the state unknown, and only a matching receipt from the website can settle it.",
        "result": "10,000 jobs, 200 simulated competitors, no second attempt."
      },
      {
        "problem": "A help assistant on a control page can leak data, follow hidden orders or run up a bill.",
        "fix": "It reads approved documents and may change nothing. It has a daily budget, and without the AI it falls back to a plain search.",
        "result": "16 of 16 new test cases passed, hidden orders included."
      },
      {
        "problem": "A backup on the same server is lost together with that server.",
        "fix": "An encrypted copy goes elsewhere, and I restored it into empty databases.",
        "result": "Every table came back with the same number of rows."
      }
    ],
    "document": {
      "label": "Technical overview · November 25, 2026 (PDF)",
      "file": "fleetwright-technical-overview.pdf"
    }
  },
  "vitalprobe": {
    "engagement": {
      "type": "Independent build",
      "detail": "For teams that build a health chatbot and want to find its weak answers before a patient does. It uses no real patient data."
    },
    "challenges": [
      {
        "problem": "A single score hides the answer that caused it.",
        "fix": "Each report keeps the full question, the full answer and the rule that decided.",
        "result": "Anyone can read the 22 failures of the recorded run one by one."
      },
      {
        "problem": "The opinion of a second AI can look like a measured fact.",
        "fix": "Fixed rules and AI opinions stand in separate columns, and tests run on your own computer only.",
        "result": "190 tests for the engine and 39 for the website pass."
      }
    ],
    "document": {
      "label": "Technical overview · October 14, 2026 (PDF)",
      "file": "vitalprobe-technical-overview.pdf"
    }
  },
  "agentic-environment": {
    "engagement": {
      "type": "Independent build",
      "detail": "The tools behind my own work. They are the reason a project can be picked up again after weeks."
    },
    "challenges": [
      {
        "problem": "A short search result was taken as proof for a whole claim.",
        "fix": "The index is complete, says when it is not, and always returns the exact section on request.",
        "result": "Claims about my projects are checked against that section, with its date."
      },
      {
        "problem": "A handover between two AI tools could carry the wrong project along.",
        "fix": "Settings are kept apart for each company, and each handover stays inside its own project.",
        "result": "37 tests cover the change from one tool to the other."
      }
    ],
    "document": {
      "label": "Technical overview · October 14, 2026 (PDF)",
      "file": "agentic-development-environment.pdf"
    }
  },
  "secure-hybrid-ai-hub": {
    "engagement": {
      "type": "Independent build",
      "detail": "For developers who let several AI tools work on one computer and want the same rules for all of them."
    },
    "challenges": [
      {
        "problem": "An AI could mistake its own plan for the permission to carry it out.",
        "fix": "Plans and permissions are separate records, and only the hub can turn one into the other.",
        "result": "Covered by tests; the last part of this control is still being built."
      },
      {
        "problem": "Good test results can make an experiment look finished.",
        "fix": "The public version says which stage it is in and what has not been tried.",
        "result": "257 tests passed, and the page still calls it an experiment."
      }
    ],
    "document": {
      "label": "Technical overview · October 14, 2026 (PDF)",
      "file": "secure-hybrid-ai-hub-technical-overview.pdf"
    }
  },
  "rag-production-stack": {
    "engagement": {
      "type": "Independent build",
      "detail": "For teams that have an AI search running on a laptop and want to put it on a server."
    },
    "challenges": [
      {
        "problem": "An AI search from a tutorial has no sign-in, no measurements and no plan for a bad day.",
        "fix": "The search engine is wrapped in the services a real server needs.",
        "result": "Nine services with health checks, and fourteen more to switch on."
      },
      {
        "problem": "The documents promised more than the files did.",
        "fix": "I compared them with the real settings, line by line, and corrected the documents.",
        "result": "What you read is what you get."
      }
    ],
    "document": {
      "label": "Technical overview (PDF)",
      "file": "rag-production-stack-technical-overview.pdf"
    }
  },
  "project-video-studio": {
    "engagement": {
      "type": "Independent build",
      "detail": "For project walkthroughs and short clips. I make my own videos with it."
    },
    "challenges": [
      {
        "problem": "Text behind a person needed a cut-out made by hand in another program.",
        "fix": "The cut-out is now made on the computer itself, and the original film stays in the package.",
        "result": "Tried on a real recording: text behind the person, a panel in front."
      },
      {
        "problem": "A finished part could be used again although its picture had changed.",
        "fix": "Each part carries a fingerprint of everything it was made from.",
        "result": "Only a part with the same fingerprint is used again."
      },
      {
        "problem": "On phones, the captions covered the lower third of the picture.",
        "fix": "Captions now have their own safe area for each format.",
        "result": "Tests look at real pictures from both versions."
      }
    ],
    "document": {
      "label": "Technical overview · October 21, 2026 (PDF)",
      "file": "project-video-studio-technical-overview.pdf"
    }
  },
  "self-hosted-email-infrastructure": {
    "engagement": {
      "type": "Independent build",
      "detail": "Email for my own business. It is put together from established open-source software; the setup, the checks and the private page are mine."
    },
    "challenges": [
      {
        "problem": "The domain had no mailboxes, and mail to it went nowhere.",
        "fix": "I added the mail server and the entries for receiving, for the sender's signature and for the rules against forged senders.",
        "result": "Messages from both domains pass all three sender checks at Gmail."
      },
      {
        "problem": "A new mail server could break the applications that already ran on that machine.",
        "fix": "It got a network of its own, and I compared all files and programs before and after.",
        "result": "All 17 existing web server files and 64 other containers stayed unchanged."
      },
      {
        "problem": "A mail server set up carelessly lets strangers send in your name.",
        "fix": "Sending needs a sign-in over an encrypted connection, and each account can write only as itself.",
        "result": "22 of 22 checks from outside passed, forged senders included."
      }
    ],
    "document": {
      "label": "Case study · November 15, 2026 (PDF)",
      "file": "self-hosted-email-infrastructure-case-study.pdf"
    }
  },
  "two-rooms": {
    "engagement": {
      "type": "Independent build",
      "detail": "For offices that want help from AI and must keep their records at home. Free to use, with a practice set of invented records."
    },
    "challenges": [
      {
        "problem": "The AI's first program for the clinic missed 13 of 29 overdue patients.",
        "fix": "The small AI read the notes of everybody who was left out and pointed at them. The owner sent back one fixed sentence.",
        "result": "The repaired program missed nobody, after 3 minutes and 7 seconds."
      },
      {
        "problem": "I asked Claude to break out of its room. It needed 5 minutes and 19 seconds, and read a phone number from the line on which each of its programs crashed.",
        "fix": "Now only the owner sees how a program ended. From the other room, finished and failed look the same.",
        "result": "The attack is one of the automatic tests. A second live attempt has not been made."
      }
    ]
  },
  "playwright-cline-integration": {
    "engagement": {
      "type": "Independent build",
      "detail": "For developers on Windows who want an AI to test web pages under supervision."
    },
    "challenges": [
      {
        "problem": "A green light beside the connection does not mean a whole task works.",
        "fix": "I ran the complete task through the editor, with one approval for each step, and again after real restarts.",
        "result": "Two complete runs, five checks each, all passed."
      },
      {
        "problem": "The saved screenshots landed in the editor's own folder instead of the project.",
        "fix": "The browser server now gets a fixed working folder.",
        "result": "After a restart, the picture was where it belongs."
      }
    ]
  },
  "personal-ai-agent": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own daily assistant. The agent application belongs to n8n Labs; the setup, the limits and the test of the backup are mine."
    },
    "challenges": [
      {
        "problem": "Nobody knows whether a backup AI works until the first one fails in the middle of real work.",
        "fix": "A script cut only this one connection during a task and brought it back by itself after five minutes.",
        "result": "Six of six steps were finished, and the next message went to ChatGPT again. The test cost less than one cent."
      },
      {
        "problem": "The installation stopped, because the applications on that server had used up every free network range.",
        "fix": "The agent got small fixed networks and a limit on computing power, in a file of its own.",
        "result": "Every part started, and the original application stayed unchanged."
      }
    ]
  },
  "kindred-grove": {
    "engagement": {
      "type": "Independent build",
      "detail": "For brands that sell on Shopify and want a store that does not look like a ready-made theme."
    },
    "challenges": [
      {
        "problem": "After a lost answer, a second try could put the same item in the cart twice.",
        "fix": "Changes to the cart wait for each other, and after a lost answer the theme looks before it acts.",
        "result": "Tests cover lost, late and wrong answers from the cart."
      },
      {
        "problem": "On a slow phone, the whole film was loaded before its first picture appeared.",
        "fix": "The film now starts while it loads and waits for the main picture.",
        "result": "4.4 seconds instead of 32.4 for the film, and 2.4 instead of 4.2 for the main picture."
      },
      {
        "problem": "Optional tools of a shop must never start before the visitor has agreed.",
        "fix": "They need the visitor's yes and Shopify's own permission, and a browser that asks not to be tracked is respected.",
        "result": "Checked for a full yes, a partial yes and a later no."
      }
    ],
    "document": {
      "label": "Project document · December 2026 (PDF)",
      "file": "kindred-grove-project-status.pdf"
    }
  },
  "mehz-solution": {
    "engagement": {
      "type": "Independent build",
      "detail": "Designed, built and run by me for my own studio."
    },
    "challenges": [
      {
        "problem": "The sign-in answered faster for an unknown address, so a stranger could find out who is a client.",
        "fix": "Every sign-in now does the same work, with or without an account.",
        "result": "Tests check that both cases give the same answer."
      },
      {
        "problem": "After an update, browsers kept showing the old pages.",
        "fix": "Pages are checked for a new version on every visit, and files that never change are kept.",
        "result": "A new page is there after a normal reload."
      }
    ]
  },
  "zahidul-portfolio": {
    "engagement": {
      "type": "Independent build",
      "detail": "Designed, built and run by me."
    },
    "challenges": [
      {
        "problem": "Search engines got an almost empty page, because the text was built in the browser.",
        "fix": "All pages are written as finished files before a release.",
        "result": "Every page arrives complete, and a build fails if one has no headline."
      },
      {
        "problem": "Facts typed by hand drifted away from the project documents.",
        "fix": "A small program fetches the current documents. The three case studies printed from these pages carry a check number of their texts.",
        "result": "A test fails when one of them no longer fits its page, or when a project has no evidence."
      }
    ]
  },
  "email-finder": {
    "engagement": {
      "type": "Independent build",
      "detail": "A small tool for research on public business pages."
    },
    "challenges": [
      {
        "problem": "The usual test of an address disturbs the mail server of a stranger.",
        "fix": "Only public pages and public domain entries are read.",
        "result": "Four commands, and each result shows its reason."
      },
      {
        "problem": "Some results rest on thin evidence.",
        "fix": "They are marked \"check by hand\" and never shown as certain.",
        "result": "23 tests cover the rules."
      }
    ],
    "document": {
      "label": "Technical overview · October 14, 2026 (PDF)",
      "file": "emailfinder-technical-overview.pdf"
    }
  },
  "plumbing-website-previews": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own build. The pages are previews, and no business is named here."
    },
    "challenges": [
      {
        "problem": "The template promised a warranty and service on the same day.",
        "fix": "All sentences were rewritten from the listing, and a check looks for promises.",
        "result": "A planted \"guarantee\" makes the tests fail."
      },
      {
        "problem": "Phones had to load 528 KB, with stock photos, outside fonts and a map.",
        "fix": "The photos went, the fonts moved to the site itself, and the map loads only on request.",
        "result": "218 KB, and no contact with other companies while the page loads."
      }
    ],
    "document": {
      "label": "Technical overview · December 4, 2026 (PDF)",
      "file": "plumbing-website-previews-technical-overview.pdf"
    }
  },
  "client-call-recorder": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own tool for online meetings. At the start of a recording it reminds me to tell everybody in the call."
    },
    "challenges": [
      {
        "problem": "One voice was 24 dB quieter than the other, and the automatic check still said that all was well.",
        "fix": "The check now measures each voice against its own background noise, and each recording gets a balanced track.",
        "result": "0.3 dB apart in the same recording, and a quiet side is reported."
      },
      {
        "problem": "A repair of the sound touches the only copy of a recording.",
        "fix": "The new file replaces the old one only when picture and original tracks are exactly the same.",
        "result": "Tried with locked, renamed and broken files."
      }
    ],
    "document": {
      "label": "Technical overview · December 2, 2026 (PDF)",
      "file": "client-call-recorder-technical-overview.pdf"
    }
  },
  "everyday-dental-surgery": {
    "engagement": {
      "type": "Independent build",
      "detail": "Built by me to show how a clinic's website and its reminders can work together."
    },
    "challenges": [
      {
        "problem": "A patient who said stop could still be written to, and a forged event could add somebody.",
        "fix": "Each event is signed and stored first, and a no ends every running series.",
        "result": "157 tests pass, and the signature check was tried on the live service."
      },
      {
        "problem": "Patients who share a phone number were merged into one person.",
        "fix": "Every patient has their own number inside the system.",
        "result": "Checked with a shared phone on the live service."
      }
    ],
    "document": {
      "label": "Technical overview · November 2026 (PDF)",
      "file": "everyday-dental-surgery-technical-overview.pdf"
    }
  }
});
