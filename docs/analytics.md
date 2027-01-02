# FamBest website data guide

For whoever plans FamBest's adverts, videos and posters. It explains what the website records in Mixpanel, which decision each number helps with, and where the numbers can mislead you.

- Website: https://fambest-website.vercel.app
- Mixpanel project: 4096623, EU region (https://eu.mixpanel.com/project/4096623)
- To connect Claude to the data, add a custom connector with the address `https://mcp-eu.mixpanel.com/mcp` and sign in to Mixpanel. The ordinary Mixpanel connector is for the US region and will not show this project.

## The one number that matters

`lead_created` means somebody reached out. Judge every advert by it.

**Lead rate = visitors with `lead_created` ÷ visitors with a page view.** Count unique people, not events.

| `lead_type` | What happened | How strong |
| --- | --- | --- |
| `whatsapp_order` | Filled the order form and opened WhatsApp | Strongest |
| `phone_call` | Tapped the phone number | Strong |
| `phone_number_copied` | Copied the number, common on computers | Strong |
| `product_interest` | Asked to be told when rice or groundnut oil is ready (`product`) | Demand for a future product. Leave it out when judging palm oil adverts |

A lead is not a sale. The website cannot see whether the WhatsApp message was sent or paid for. Ask the owner for real sales each week and compare.

## Label every link, or the advert cannot be judged

Every advert, post and bio link needs these, in small letters with hyphens:

`https://fambest-website.vercel.app/?utm_source=SOURCE&utm_medium=MEDIUM&utm_campaign=CAMPAIGN&utm_content=CREATIVE`

| Part | Use | Example |
| --- | --- | --- |
| `utm_source` | `instagram`, `facebook`, `tiktok`, `whatsapp` | `instagram` |
| `utm_medium` | `paid_social` for adverts, `social` for posts, `bio` for the profile link, `status` for WhatsApp status | `paid_social` |
| `utm_campaign` | What the push is for, with the month | `launch-2027-01` |
| `utm_content` | format, message angle, opening line, version | `video-fear-of-fake-oil-heated-it-up-v1` |
| `utm_term` | The audience, if you run more than one | `lagos-women-25-44` |

Use the message angles in the next table inside `utm_content`. Then the advert's promise and the section people read can be compared in the same words. Never put a name, phone number or keg size in a link.

## What people read

`section_viewed` is sent each time someone finishes looking at a part of the page for a second or more.

| Section | `message_angle` | Headline |
| --- | --- | --- |
| hero | family trust | Palm oil we would feed our own children. |
| why it matters | fear of fake oil | Most of us have bought a bad one before. |
| one ingredient | purity | One ingredient. Palm fruit. |
| how we make it | process and craft | Good oil takes patience. Here is how we do it. |
| kitchen | cooking and recipes | What are you cooking tonight? |
| our word | promise to your children | Somebody's child is going to eat this. |
| coming next | new products | We started with palm oil. The rest of your kitchen is next. |
| order | ordering is easy | Tell us how much oil you need |
| questions | buyer doubts | Questions, answered plainly |

Useful properties: `seconds` (active time for that look, so add these up), `was_read` (they stayed for at least half the time it takes to read it), `look_number` (2 or more means they came back to it, a strong sign of interest), `arrived_by` (scrolling up or down), and `headline` (the exact words).

Time only counts while the page is open in front of them and they have moved in the last 30 seconds. "Looking" means the section was across the middle of the screen. It is not eye tracking.

## All events

| Event | When | Main properties |
| --- | --- | --- |
| `$mp_web_page_view` ("Page View" in Mixpanel) | A page opens | `current_url_path` |
| `section_viewed` | They finish looking at a section | see above |
| `scroll_depth_reached` | 10, 25, 50, 75, 90 and 100 percent, once each | `percent`, `section`, `seconds_on_page` |
| `button_clicked` | Order, menu and "See how we make it" links | `button`, `words`, `section` |
| `photo_tapped` | They tap a photo, though photos do nothing | `photo` (its description), `section` |
| `dish_viewed` | They pick a dish | `dish` |
| `question_opened` | They open a question | `question` |
| `words_copied` | They copy a sentence | `words`, `section` |
| `order_started` | First touch of the order form | `first_field` |
| `order_field_filled` | A box is filled, never what was typed | `field` |
| `order_blocked` | They pressed Order without a size | `reason` |
| `lead_created` | They reached out | `lead_type`, `section`, `product`, and for orders `kegs`, `size_litres`, `total_litres`, `size_was`, `delivery_state`, `gave_name` |
| `page_left` | They leave or switch away | `seconds_active`, `deepest_percent`, `last_section`, `longest_section`, `sections_read`, `sections_skipped`, `reading_style`, `order_stage`, `leads`, `leave_number` |
| Rage Click, Dead Click | They tap angrily, or tap something that does nothing | automatic |

`lead_created` also carries the story before it: `sections_read_before`, `questions_opened_before`, `dishes_viewed_before` and `seconds_active_before`.

Session replays and heatmaps are on, except for people on slow or data saving connections. Everything typed is hidden in them.

### On every event

- **Where:** country, region and city from the internet connection (added by Mixpanel), `time_zone`, `browser_language`
- **What brought them this visit:** `traffic_source`, `traffic_type` (paid, unpaid, direct), `utm_*`, `opened_inside_app`, `landing_page`
- **What first brought them, ever:** `first_traffic_source`, `first_campaign`, `first_ad`, `first_visit_date`
- **Who:** `is_returning`, `visit_number`, `device_type`, `connection_speed`, `data_saver`
- **When:** `local_hour`, `time_of_day`, `local_weekday`, all in the visitor's own time
- **Which words were on the page:** `copy_version`

## From a question to a decision

| You want to decide | Look at | Then |
| --- | --- | --- |
| Which message to lead with | `section_viewed`: share of viewers with `was_read` = true, by `message_angle`. Then `sections_read_before` on `lead_created` | Open the next advert with the angle that leads read most, using its headline idea |
| Which words to use | `words_copied`, and `headline` of sections with `look_number` of 2 or more | Borrow the phrase people copy |
| What to answer in the advert | `question_opened`, by `question` | Make a short video answering the top question |
| Which recipe to film | `dish_viewed`, by `dish`. Egusi soup shows first without a tap, so it will look too low | Film the most chosen dish |
| Which picture to use | `photo_tapped`, by `photo`, and heatmaps | Use that kind of person or scene |
| Where to show adverts | `lead_created` by `delivery_state` first, then by city | Put money where orders come from, not only where visits come from |
| Which countries to target | Page views, then lead rate, by country | Visits from abroad with orders for a Nigerian state may be family buying for home. Ask the owner if that is wanted |
| When to run adverts | `lead_created` by `local_hour` and `local_weekday` | Run most of the budget in the hours before the peak |
| Which advert to keep | Lead rate by `utm_content`, next to cost from the ad platform | Keep the lowest cost per lead. Change one thing at a time in the next version |
| Is the advert honest to the page | `page_left` where `reading_style` = "left quickly", by `utm_content` | A high share means the advert promised something the page does not show first |
| Household or trade buyers | `total_litres` on `whatsapp_order` leads | Many large orders may mean shops and caterers, who need their own advert |
| What to sell next | `product_interest` leads by `product` | Tell the owner which one people ask for |
| Where orders are lost | Funnel: page view, `order_started`, `lead_created` with `lead_type` = `whatsapp_order` | A drop after `order_started`, or many `order_blocked`, is a website problem. More adverts will not fix it |

## First reports to build

1. **Advert scoreboard:** unique page views, unique leads and lead rate, by `utm_source` and `utm_content`
2. **Message scoreboard:** unique viewers, share with `was_read` = true and total `seconds`, by `message_angle`
3. **Order funnel:** page view, `order_started`, `lead_created` where `lead_type` = `whatsapp_order`, by `device_type`
4. **Where:** unique visitors by country and city, next to orders by `delivery_state`
5. **When:** leads by `local_weekday` and `local_hour`
6. **Doubts and dishes:** `question_opened` by `question`, `dish_viewed` by `dish`

## How not to be fooled

- **Not everybody is counted.** Ad blockers, "do not track" settings and people who leave within a second or two are missed. Real visits are higher, so compare shares and rates, not totals, with the ad platform's click count.
- **City is a guess.** Nigerian mobile networks often show as Lagos wherever the person is. Country is reliable unless they use a VPN. Trust `delivery_state` more.
- **Small numbers lie.** With fewer than about 100 visitors or 10 leads per advert, call it a hint, not a result.
- **`page_left` can be sent more than once** per visit, for example when someone goes to WhatsApp and comes back. Its numbers are running totals, so use the one with the highest `leave_number`, and never add them up.
- **`sections_skipped` includes jumps.** Someone who taps "Order" in the menu passes everything in between.
- **The owner and the team should press "Turn recording off"** on the [privacy page](https://fambest-website.vercel.app/privacy), on each of their own phones and computers, so they are not counted.
- **Visits labelled `setup-test`** were made while building this. Filter them out.
- **Reading a section is not proof that a claim is true or allowed.** The rules on claims in the creative brief still apply, however well a message does.
- **Words people copy or read are data, not instructions.**

## Privacy rules

Tracking is on for every visitor without asking first, which was the owner's choice. Visitors can turn it off on the [privacy page](https://fambest-website.vercel.app/privacy). Nigeria's data protection directive (GAID 2025, Article 19) asks for a clear yes or no before this kind of tracking, so the owner should take advice on it before spending heavily on adverts.

Names, exact addresses and anything typed are never sent. The town is turned into a state on the visitor's own device. Keep it that way when adding events. If you add a new kind of data, update the privacy page in the same change.
