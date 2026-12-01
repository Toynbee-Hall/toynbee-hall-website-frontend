# WordPress uploads not found in the backup

The site backup from 10 November 2026 (`wp-content/uploads`) held 742 of the 784 files the pages link to. These 42 were not in it, so their links still point at the live site, which blocks automated requests. Download them from the WordPress media library into `public/wp-content/uploads/` at the same year/month path, change each link to start with `/wp-content/uploads/`, and upload them to the server (see `docs/wordpress-uploads.md`). Or remove the image from the page.

| File | Used on |
| --- | --- |
| `2018/08/IT-Class-1024x966.jpg` | /27/05/2020/is-online-enough/ |
| `2018/09/REDEVELOPMENT@TOYNBEEHALL-September-13-2018-DSC09858-1024x768.jpg` | /19/09/2018/the-fine-details/ |
| `2018/10/4in10-event-Matthew-Ryder-300x225.jpg` | /22/10/2018/picking-up-the-pieces-toynbee-hall-hosts-event-as-part-of-london-challenge-poverty-week/ |
| `2018/11/TBG-Logo-Horizontal-Black-Details@2x1-300x80.png` | /27/11/2018/double-the-impact-of-your-donation-and-help-us-raise-22000-for-young-people-this-christmas/ |
| `2019/01/Front-cover-image.png` | /17/01/2019/the-impact-of-our-work-in-2018/ |
| `2019/06/Housing-Forum-Event-e1559747792262.jpg` | /05/06/2019/volunteers-week-2019-a-thank-you-to-all-our-amazing-volunteers/ |
| `2019/06/IMG_2686.jpg` | /18/06/2019/festival-of-communities-2019/ |
| `2019/07/IMG_3588-1024x683.jpg` | /24/07/2019/new-esol-classes-starting-at-toynbee-hall/ |
| `2019/07/Working-for-a-Debt-Free-London-Report-Cover-206x300.png` | /16/07/2019/our-ambition-a-debt-free-london/ |
| `2019/10/When-We-Speak-image-website-copy.jpg` | /03/10/2019/toynbee-hall-launch-new-youth-activism-project-when-we-speak/ |
| `2019/11/TBG-Logo-Horisonal-Black-Details@2x-1024x272.png` | /26/11/2019/community-change-makers/ |
| `2020/01/cropped-Explore.toynbee-preview-pic-2.png` | /about-us/our-history/ |
| `2020/05/Copy-of-Emergency-Appeal-Banner-2.png` | /22/05/2020/196-childrens-gift-donations-sent-out-to-celebrate-eid/, /27/05/2020/is-online-enough/ |
| `2020/05/IMG_20200416_150044-768x1024.jpg` | /22/05/2020/if-i-had-a-smartphone-and-wifi-a-call-for-digital-inclusion/ |
| `2020/06/IMG-20200430-WA0016.jpg` | /24/06/2020/when-we-speak-activating-the-next-generation-of-activists-part-1/ |
| `2020/06/Lecture-Portrait-Cabaret-Toynbee-TH-1024x621.jpg` | /27/07/2020/how-to-run-an-effective-board-meeting/ |
| `2020/06/Toynbee-Hall-Lecture-Hall-1-1024x683.jpg` | /16/06/2020/what-makes-a-good-conference-venue/ |
| `2020/06/WhatsApp-Image-2020-03-05-at-17.25.33-1-1024x1024.jpeg` | /26/06/2020/when-we-speak-activating-the-next-generation-of-activists-part-2/ |
| `2020/06/WhatsApp-Image-2020-03-06-at-13.05.36-e1593012296651-748x1024.jpeg` | /24/06/2020/when-we-speak-activating-the-next-generation-of-activists-part-1/ |
| `2020/07/image1-1024x1024.png` | /29/07/2020/learning-from-women-volunteering-at-flacs-woman-only-sessions/ |
| `2020/08/Anwar-Miah.png` | /26/08/2020/toynbee-hall-launches-new-community-led-research-pandemic-stories/ |
| `2020/08/Laura-Blair.png` | /26/08/2020/toynbee-hall-launches-new-community-led-research-pandemic-stories/ |
| `2020/08/Primla-Bhambri.png` | /26/08/2020/toynbee-hall-launches-new-community-led-research-pandemic-stories/ |
| `2020/08/Rothna-Begum.png` | /26/08/2020/toynbee-hall-launches-new-community-led-research-pandemic-stories/ |
| `2020/08/tmp_1598026928111.jpg` | /21/08/2020/understanding-relationships-between-landlords-and-their-tenants-during-covid-19/ |
| `2020/10/Agnes-3-rotated.jpg` | /06/10/2020/london-legal-walk-10x-challenge/ |
| `2020/10/Felicity-1-768x1024.jpg` | /06/10/2020/london-legal-walk-10x-challenge/ |
| `2021/02/LM-1.jpg` | /12/02/2021/run-the-virtual-london-marathon-2021-for-team-toynbee-hall/ |
| `2021/02/Our-People-thumbnail-image.png` | /05/02/2021/our-people-a-diversity-report-on-where-we-are-as-an-organisation/ |
| `2021/02/cropped-Our-People-thumbnail-image-1.png` | /09/04/2021/an-open-letter-to-the-prime-minister-and-our-statement-on-the-sewell-race-report/ |
| `2021/05/Play.jpg` | /01/06/2021/be-a-champion-for-children-and-help-kids-and-families-get-active-this-summer/, /28/05/2021/champions-for-children-picnic-8th-15th-june-2021/ |
| `2022/03/Paulette.jpg` | /08/03/2022/who-are-the-women-leading-change-in-our-community/ |
| `2022/05/Transfer-of-Power-in-Practice-Invitation-to-tender.pdf` | /25/05/2022/invitation-to-tender-transfer-of-power-in-practice/ |
| `2023/04/21st-of-March.png` | /17/04/2023/guest-blog-the-role-of-participation-in-the-production-of-knowledge/ |
| `2023/04/4th-of-April-ToC-1024x603.png` | /17/04/2023/guest-blog-the-role-of-participation-in-the-production-of-knowledge/ |
| `2023/04/6th-of-March-1024x616.png` | /17/04/2023/guest-blog-the-role-of-participation-in-the-production-of-knowledge/ |
| `2023/11/Big-Give-Rachel-quote-1024x576.png` | /28/11/2023/the-big-give-christmas-challenge-2023-is-now-live-double-your-donation/ |
| `2023/12/ToynbeeHall_ImpactReport_22-23-DIGITAL.pdf` | /21/12/2023/our-impact-in-2022-23-read-our-new-impact-report-for-a-fairer-future/ |
| `2024/04/cropped-IMG-20231127-WA0046-1.jpg` | /whats-on/play-christchurch-gardens/ |
| `2024/06/cropped-cropped-IMG-20231127-WA0040-e1719500382763.jpg` | /play/ |
| `2026/11/Advanced-Briefing-on-Milburn-Review-MP-Briefing.pdf` | /research/mpbriefings/ |
| `2026/11/Final-Advanced-MP-Briefing-on-Disability-Benefits-Joint-DRUK-Toynbee-Hall.pdf` | /research/mpbriefings/ |

Four pages also show leftover icons from the old document viewer plugin (`wp-content/plugins/embed-any-document/images/…`). These aren't content and can be removed during the page review: /research-library/rent-move-repeat/, /research-library/inclusive-design-in-action/, /25/05/2022/a-peoples-history-of-petticoat-lane/ and /25/05/2022/invitation-to-tender-transfer-of-power-in-practice/.
